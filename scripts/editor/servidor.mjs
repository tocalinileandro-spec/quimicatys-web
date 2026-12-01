// Servidor local del editor de Quimicatys.
// Lee y guarda los archivos de src/data, optimiza las fotos que se suben
// y genera la versión estática para Hostinger. Solo escucha en esta PC.
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import http from "node:http";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const EDITOR = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(EDITOR, "../..");
const DATA = path.join(RAIZ, "src", "data");
const PUBLICO = path.join(RAIZ, "public");
const PUERTO = Number(process.env.PUERTO_EDITOR) || 4000;
const ARCHIVOS = ["contenido", "estilo", "empresa", "locales", "categorias", "productos"];

const require = createRequire(path.join(RAIZ, "package.json"));
const sharp = require("sharp");

const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

function responder(res, estado, cuerpo, tipo = "application/json; charset=utf-8") {
  res.writeHead(estado, { "Content-Type": tipo, "Cache-Control": "no-store" });
  res.end(Buffer.isBuffer(cuerpo) || typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo));
}

async function leerCuerpo(req, limite) {
  const partes = [];
  let total = 0;
  for await (const parte of req) {
    total += parte.length;
    if (total > limite) throw new Error(`El archivo supera el máximo de ${Math.round(limite / 1024 / 1024)} MB`);
    partes.push(parte);
  }
  return Buffer.concat(partes);
}

const slug = (texto) =>
  String(texto)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "imagen";

async function servirArchivo(res, base, relativo) {
  const destino = path.normalize(path.join(base, relativo));
  if (!destino.startsWith(base)) return responder(res, 403, { error: "Ruta no permitida" });
  try {
    const datos = await fs.readFile(destino);
    responder(res, 200, datos, TIPOS[path.extname(destino).toLowerCase()] ?? "application/octet-stream");
  } catch {
    responder(res, 404, { error: "No encontrado" });
  }
}

function ejecutar(comando, argumentos, opciones = {}) {
  return new Promise((resolver) => {
    const proceso = spawn(comando, argumentos, { cwd: RAIZ, windowsHide: true, ...opciones });
    let salida = "";
    proceso.stdout?.on("data", (d) => (salida += d));
    proceso.stderr?.on("data", (d) => (salida += d));
    proceso.on("close", (codigo) => resolver({ codigo, salida }));
    proceso.on("error", (error) => resolver({ codigo: -1, salida: String(error) }));
  });
}

async function guardarImagenProducto(entrada, nombre) {
  const recorte = await sharp(entrada)
    .rotate()
    .flatten({ background: "#ffffff" })
    .trim({ threshold: 14 })
    .toBuffer({ resolveWithObject: true });
  const lado = Math.min(900, Math.max(480, Math.round(Math.max(recorte.info.width, recorte.info.height) * 1.18)));
  const interior = Math.round(lado / 1.18);
  const margen = lado - interior;
  const relativo = `productos/${slug(nombre)}-${Date.now().toString(36)}.webp`;
  await sharp(recorte.data)
    .resize(interior, interior, { fit: "contain", background: "#ffffff" })
    .extend({
      top: Math.floor(margen / 2),
      bottom: Math.ceil(margen / 2),
      left: Math.floor(margen / 2),
      right: Math.ceil(margen / 2),
      background: "#ffffff",
    })
    .webp({ quality: 84 })
    .toFile(path.join(PUBLICO, relativo));
  return `/${relativo}`;
}

async function guardarFoto(entrada, nombre) {
  await fs.mkdir(path.join(PUBLICO, "subidas"), { recursive: true });
  const relativo = `subidas/${slug(nombre)}-${Date.now().toString(36)}.jpg`;
  await sharp(entrada)
    .rotate()
    .resize({ width: 1800, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(PUBLICO, relativo));
  return `/${relativo}`;
}

let generando = false;

async function generarWeb() {
  const next = path.join(RAIZ, "node_modules", "next", "dist", "bin", "next");
  const build = await ejecutar(process.execPath, [next, "build"], { env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } });
  if (build.codigo !== 0) return { ok: false, error: "La compilación falló. Revisá el detalle.", detalle: build.salida.slice(-5000) };

  const carpeta = path.join(RAIZ, "out");
  const zip = path.join(RAIZ, "quimicatys-hostinger.zip");
  await fs.rm(zip, { force: true });
  const comprimir = await ejecutar("powershell.exe", [
    "-NoProfile",
    "-Command",
    `Compress-Archive -Path '${path.join(carpeta, "*")}' -DestinationPath '${zip}' -Force`,
  ]);
  // Compress-Archive no incluye archivos ocultos como .htaccess en algunos sistemas: se copia aparte también.
  if (comprimir.codigo !== 0) return { ok: false, error: "Se generó la carpeta, pero no el .zip.", detalle: comprimir.salida.slice(-3000), carpeta };
  return { ok: true, carpeta, zip };
}

const servidor = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", `http://${req.headers.host}`);
    const ruta = decodeURIComponent(url.pathname);

    if (req.method === "GET" && (ruta === "/" || ruta === "/index.html")) return servirArchivo(res, EDITOR, "editor.html");
    if (req.method === "GET" && (ruta === "/editor.js" || ruta === "/editor.css")) return servirArchivo(res, EDITOR, ruta.slice(1));
    if (req.method === "GET" && ruta.startsWith("/public/")) return servirArchivo(res, PUBLICO, ruta.slice("/public/".length));

    if (req.method === "GET" && ruta === "/api/datos") {
      const datos = {};
      for (const archivo of ARCHIVOS) datos[archivo] = JSON.parse(await fs.readFile(path.join(DATA, `${archivo}.json`), "utf8"));
      return responder(res, 200, datos);
    }

    const guardado = ruta.match(/^\/api\/datos\/([a-z]+)$/);
    if (req.method === "PUT" && guardado) {
      const archivo = guardado[1];
      if (!ARCHIVOS.includes(archivo)) return responder(res, 404, { error: "Archivo desconocido" });
      const valor = JSON.parse((await leerCuerpo(req, 5 * 1024 * 1024)).toString("utf8"));
      const destino = path.join(DATA, `${archivo}.json`);
      const respaldos = path.join(DATA, ".respaldos");
      await fs.mkdir(respaldos, { recursive: true });
      const sello = new Date().toISOString().replace(/[:.]/g, "-");
      await fs.copyFile(destino, path.join(respaldos, `${archivo}-${sello}.json`)).catch(() => {});
      await fs.writeFile(destino, `${JSON.stringify(valor, null, 2)}\n`, "utf8");
      return responder(res, 200, { ok: true });
    }

    if (req.method === "POST" && ruta === "/api/imagen") {
      const entrada = await leerCuerpo(req, 30 * 1024 * 1024);
      if (!entrada.length) return responder(res, 400, { error: "No llegó ninguna imagen" });
      const nombre = url.searchParams.get("nombre") ?? "imagen";
      const destino =
        url.searchParams.get("tipo") === "producto" ? await guardarImagenProducto(entrada, nombre) : await guardarFoto(entrada, nombre);
      return responder(res, 200, { ruta: destino });
    }

    if (req.method === "POST" && ruta === "/api/generar") {
      if (generando) return responder(res, 409, { error: "Ya se está generando la web. Esperá a que termine." });
      generando = true;
      try {
        const resultado = await generarWeb();
        return responder(res, resultado.ok ? 200 : 500, resultado);
      } finally {
        generando = false;
      }
    }

    responder(res, 404, { error: "No encontrado" });
  } catch (error) {
    responder(res, 500, { error: error instanceof Error ? error.message : String(error) });
  }
});

servidor.listen(PUERTO, "127.0.0.1", () => {
  console.log(`\n  Editor de Quimicatys listo: http://localhost:${PUERTO}\n  (dejá esta ventana abierta mientras editás)\n`);
});
