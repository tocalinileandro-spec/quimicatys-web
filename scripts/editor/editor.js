// Editor de contenido de Quimicatys (uso local).
const VISTA = "http://localhost:3000";
const PAGINAS = [
  ["/", "Inicio"],
  ["/catalogo", "Catálogo"],
  ["/como-comprar", "Cómo comprar"],
  ["/nosotros", "Nosotros"],
  ["/contacto", "Contacto"],
];

const ICONOS = {
  fabrica: "Fábrica",
  productos: "Productos (capas)",
  stock: "Stock (capas)",
  ubicacion: "Ubicación",
  mayorista: "Local",
  calidad: "Calidad (escudo)",
  precio: "Precio (etiqueta)",
  rotacion: "Rotación (flecha)",
  volumen: "Volumen (barras)",
  envio: "Envío (camión)",
  chat: "Chat",
  caja: "Caja",
  efectivo: "Efectivo",
  envase: "Envase",
};

const DIAS = {
  "Lunes a viernes": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "Lunes a sábados": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  "Sábados": ["Saturday"],
  "Sábados y feriados": ["Saturday", "PublicHolidays"],
  "Domingos": ["Sunday"],
  "Domingos y feriados": ["Sunday", "PublicHolidays"],
  "Feriados": ["PublicHolidays"],
};

const ESTILO_ORIGINAL = {
  colores: {
    celeste: "#0B9ADE",
    azul: "#023C58",
    azulHondo: "#01324A",
    celesteClaro: "#8ED3F4",
    bruma: "#D0E5EF",
    brumaSuave: "#EAF3F7",
    tinta: "#16232C",
    tintaSuave: "#475C69",
    linea: "#C5DCE7",
  },
  tipografia: { tituloPortadaMax: 4.3, tituloPortadaMin: 2.55, tituloSeccionMax: 3.1, tituloSeccionMin: 1.95, textoBase: 17 },
  espacios: { seccionEscritorio: 80, seccionCelular: 64, anchoMaximo: 1152, radioTarjetas: 16, radioBotones: 12 },
  efectos: { sombraTarjetas: true, fotosZoomAlPasar: true },
};

const AYUDA_PRODUCTOS = "Escribí {productos} para mostrar la cantidad de productos (se cambia en Empresa y locales).";

/* ---------------- Estado ---------------- */

let datos = null;
const sucios = new Set();

/* ---------------- Utilidades ---------------- */

function h(etiqueta, propiedades = {}, ...hijos) {
  const el = document.createElement(etiqueta);
  for (const [clave, valor] of Object.entries(propiedades ?? {})) {
    if (valor == null || valor === false) continue;
    if (clave === "class") el.className = valor;
    else if (clave.startsWith("on") && typeof valor === "function") el.addEventListener(clave.slice(2), valor);
    else el.setAttribute(clave, valor === true ? "" : valor);
  }
  for (const hijo of hijos.flat(Infinity)) {
    if (hijo == null || hijo === false) continue;
    el.append(hijo instanceof Node ? hijo : document.createTextNode(String(hijo)));
  }
  return el;
}

function obtener(objeto, ruta) {
  if (!ruta) return objeto;
  return ruta.split(".").reduce((o, k) => (o == null ? undefined : o[k]), objeto);
}

function asignar(objeto, ruta, valor) {
  const partes = ruta.split(".");
  const ultima = partes.pop();
  const destino = partes.reduce((o, k) => o[k], objeto);
  destino[ultima] = valor;
}

const unir = (prefijo, ruta) => (prefijo && ruta ? `${prefijo}.${ruta}` : prefijo || ruta);

const slugify = (texto) =>
  String(texto)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const normalizar = (texto) => String(texto ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

let temporizadorAviso;
function avisar(mensaje, error = false) {
  const aviso = document.getElementById("aviso");
  aviso.textContent = mensaje;
  aviso.classList.toggle("error", error);
  aviso.hidden = false;
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => (aviso.hidden = true), error ? 7000 : 3500);
}

function marcar(archivo) {
  sucios.add(archivo);
  actualizarEstado();
}

function actualizarEstado(texto) {
  const estado = document.getElementById("estado");
  const boton = document.getElementById("guardar");
  if (texto) {
    estado.textContent = texto;
    estado.dataset.estado = "guardando";
    boton.disabled = true;
    return;
  }
  estado.textContent = sucios.size ? "Hay cambios sin guardar" : "Todo guardado";
  estado.dataset.estado = sucios.size ? "sucio" : "guardado";
  boton.disabled = sucios.size === 0;
}

async function subirImagen(archivo, tipo, nombre) {
  const respuesta = await fetch(`/api/imagen?tipo=${tipo}&nombre=${encodeURIComponent(nombre)}`, { method: "POST", body: archivo });
  const cuerpo = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) throw new Error(cuerpo.error ?? "No se pudo subir la imagen");
  return cuerpo.ruta;
}

/* ---------------- Definición de campos ---------------- */

const texto = (etiqueta, ruta, extra = {}) => ({ tipo: "texto", etiqueta, ruta, ...extra });
const parrafo = (etiqueta, ruta, extra = {}) => ({ tipo: "parrafo", etiqueta, ruta, ...extra });
const lineas = (etiqueta, ruta, extra = {}) => ({ tipo: "lineas", etiqueta, ruta, ...extra });
const imagen = (etiqueta, ruta, extra = {}) => ({ tipo: "imagen", etiqueta, ruta, ...extra });
const numero = (etiqueta, ruta, extra = {}) => ({ tipo: "numero", etiqueta, ruta, ...extra });
const hora = (etiqueta, ruta) => ({ tipo: "hora", etiqueta, ruta });
const opciones = (etiqueta, ruta, lista, extra = {}) => ({ tipo: "select", etiqueta, ruta, opciones: lista, ...extra });
const icono = (ruta = "icono") => opciones("Ícono", ruta, () => Object.entries(ICONOS));
const lista = (etiqueta, ruta, campos, nuevo, extra = {}) => ({ tipo: "lista", etiqueta, ruta, campos, nuevo, ...extra });
const interruptor = (etiqueta, ruta) => ({ tipo: "interruptor", etiqueta, ruta });
const color = (etiqueta, ruta) => ({ tipo: "color", etiqueta, ruta });
const rango = (etiqueta, ruta, min, max, paso, unidad) => ({ tipo: "rango", etiqueta, ruta, min, max, paso, unidad });

const destinosEnlace = () => [
  ...PAGINAS.map(([ruta, nombre]) => [ruta, nombre]),
  ["/#sucursales", "Inicio › Sucursales"],
  ["/catalogo/buscar", "Buscador"],
  ...datos.categorias.map((c) => [`/catalogo/${c.slug}`, `Catálogo › ${c.nombre}`]),
];

const seo = (base) => ({
  titulo: "Cómo aparece en Google",
  campos: [texto("Título en Google", `${base}.seo.titulo`), parrafo("Descripción en Google", `${base}.seo.descripcion`, { filas: 3 })],
});

function seccionesTextos() {
  return [
    {
      pagina: "Todo el sitio",
      titulo: "Barra superior, logo y pie",
      vista: "/",
      campos: [
        texto("Barra superior", "general.barraAviso"),
        texto("Barra superior: detalle (solo computadora)", "general.barraAvisoDetalle"),
        texto("Barra superior: WhatsApp", "general.barraAvisoWhatsApp", { ayuda: "{whatsapp} muestra el número." }),
        texto("Frase debajo del logo", "general.lemaLogo"),
        texto("Texto de los botones de WhatsApp", "general.botonWhatsApp"),
        texto("Pie: etiqueta", "general.pieEtiqueta"),
        texto("Pie: ubicación", "general.pieUbicacion"),
        texto("Pie: aviso final", "general.pieLegal"),
      ],
    },
    {
      pagina: "Inicio",
      titulo: "Portada",
      vista: "/",
      campos: [
        texto("Rótulo", "inicio.portada.rotulo"),
        texto("Título", "inicio.portada.titulo"),
        texto("Final del título (en celeste)", "inicio.portada.tituloDestacado"),
        parrafo("Texto", "inicio.portada.texto"),
        texto("Botón del catálogo", "inicio.portada.botonCatalogo"),
      ],
      ayuda: "La foto de fondo se cambia en la pestaña Fotos.",
    },
    {
      pagina: "Inicio",
      titulo: "Qué ofrecemos (accesos con foto)",
      vista: "/",
      campos: [
        texto("Rótulo", "inicio.accesos.rotulo"),
        texto("Título", "inicio.accesos.titulo"),
        lista(
          "Accesos",
          "inicio.accesos.items",
          [
            texto("Título", "titulo"),
            parrafo("Texto", "texto", { filas: 2 }),
            texto("Texto del enlace", "accion"),
            opciones("Lleva a", "href", destinosEnlace),
            imagen("Foto", "imagen"),
            texto("Descripción de la foto", "alt", { ayuda: "Para Google y lectores de pantalla." }),
          ],
          { titulo: "Nuevo acceso", texto: "", accion: "Ver más", href: "/catalogo", imagen: "/locales/merlo.jpg", alt: "" },
          { tituloItem: "titulo" },
        ),
      ],
    },
    {
      pagina: "Inicio",
      titulo: "Franja de datos",
      vista: "/",
      campos: [
        lista(
          "Datos",
          "inicio.datos.items",
          [texto("Dato destacado", "valor", { ayuda: AYUDA_PRODUCTOS }), texto("Detalle", "detalle"), icono()],
          { valor: "Nuevo dato", detalle: "", icono: "caja" },
          { tituloItem: "valor" },
        ),
      ],
    },
    {
      pagina: "Inicio",
      titulo: "Quiénes somos",
      vista: "/",
      campos: [
        texto("Rótulo", "inicio.quienesSomos.rotulo"),
        texto("Título", "inicio.quienesSomos.titulo"),
        lineas("Párrafos", "inicio.quienesSomos.parrafos", { filas: 7, ayuda: "Cada línea es un párrafo." }),
        lineas("Puntos destacados", "inicio.quienesSomos.puntos", { filas: 4, ayuda: "Uno por línea." }),
      ],
    },
    {
      pagina: "Inicio",
      titulo: "Categorías",
      vista: "/",
      campos: [
        texto("Rótulo", "inicio.categorias.rotulo"),
        texto("Título", "inicio.categorias.titulo"),
        texto("Descripción", "inicio.categorias.descripcion", { ayuda: AYUDA_PRODUCTOS }),
        texto("Botón", "inicio.categorias.boton"),
      ],
    },
    {
      pagina: "Inicio",
      titulo: "Cómo comprar (resumen)",
      vista: "/",
      campos: [
        texto("Rótulo", "inicio.comoComprar.rotulo"),
        texto("Título", "inicio.comoComprar.titulo"),
        lista("Pasos", "inicio.comoComprar.pasos", [texto("Título", "titulo"), parrafo("Texto", "texto", { filas: 2 })], { titulo: "Nuevo paso", texto: "" }, { tituloItem: "titulo" }),
        texto("Enlace a la página Cómo comprar", "inicio.comoComprar.enlace"),
      ],
    },
    {
      pagina: "Inicio",
      titulo: "Por qué elegirnos",
      vista: "/",
      ayuda: "También aparece en Nosotros.",
      campos: [
        texto("Rótulo", "inicio.porQue.rotulo"),
        texto("Título", "inicio.porQue.titulo"),
        lista("Motivos", "inicio.porQue.items", [texto("Título", "titulo"), parrafo("Texto", "texto", { filas: 2 }), icono()], { titulo: "Nuevo motivo", texto: "", icono: "calidad" }, { tituloItem: "titulo" }),
      ],
    },
    {
      pagina: "Inicio",
      titulo: "Misión",
      vista: "/",
      ayuda: "También aparece en Nosotros.",
      campos: [texto("Rótulo", "inicio.mision.rotulo"), texto("Título", "inicio.mision.titulo"), parrafo("Texto", "inicio.mision.texto", { filas: 6 })],
    },
    {
      pagina: "Inicio",
      titulo: "Sucursales",
      vista: "/",
      campos: [texto("Rótulo", "inicio.sucursales.rotulo"), texto("Título", "inicio.sucursales.titulo"), parrafo("Descripción", "inicio.sucursales.descripcion")],
    },
    {
      pagina: "Inicio",
      titulo: "Cierre con WhatsApp",
      vista: "/",
      ayuda: "También aparece al final de Cómo comprar y Nosotros.",
      campos: [texto("Título", "inicio.cierre.titulo"), parrafo("Texto", "inicio.cierre.texto")],
    },
    { pagina: "Inicio", vista: "/", ...seo("inicio") },

    {
      pagina: "Catálogo",
      titulo: "Encabezado y ventajas",
      vista: "/catalogo",
      campos: [
        texto("Título", "catalogo.cabecera.titulo"),
        parrafo("Descripción", "catalogo.cabecera.descripcion", { ayuda: AYUDA_PRODUCTOS }),
        lista("Ventajas", "catalogo.ventajas", [texto("Título", "titulo"), texto("Detalle", "detalle"), icono()], { titulo: "Nueva ventaja", detalle: "", icono: "caja" }, { tituloItem: "titulo" }),
      ],
    },
    {
      pagina: "Catálogo",
      titulo: "Cierre del catálogo",
      vista: "/catalogo",
      campos: [texto("Título", "catalogo.cierre.titulo"), parrafo("Texto", "catalogo.cierre.texto")],
    },
    {
      pagina: "Catálogo",
      titulo: "Buscador",
      vista: "/catalogo/buscar",
      campos: [texto("Título", "catalogo.buscador.titulo"), parrafo("Descripción", "catalogo.buscador.descripcion")],
    },
    { pagina: "Catálogo", vista: "/catalogo", ...seo("catalogo") },

    {
      pagina: "Cómo comprar",
      titulo: "Encabezado",
      vista: "/como-comprar",
      campos: [texto("Título", "comoComprar.cabecera.titulo"), parrafo("Descripción", "comoComprar.cabecera.descripcion")],
    },
    {
      pagina: "Cómo comprar",
      titulo: "Pasos",
      vista: "/como-comprar",
      ayuda: "El paso 1 muestra el enlace al catálogo y el paso 2 el botón de WhatsApp.",
      campos: [
        texto("Rótulo", "comoComprar.pasos.rotulo"),
        texto("Título", "comoComprar.pasos.titulo"),
        texto("Texto del enlace al catálogo", "comoComprar.pasos.enlaceCatalogo"),
        lista(
          "Pasos",
          "comoComprar.pasos.items",
          [texto("Título", "titulo"), parrafo("Texto", "texto", { filas: 3 }), lineas("Puntos", "puntos", { filas: 3, ayuda: "Uno por línea." })],
          { titulo: "Nuevo paso", texto: "", puntos: [] },
          { tituloItem: "titulo" },
        ),
      ],
    },
    {
      pagina: "Cómo comprar",
      titulo: "Condiciones",
      vista: "/como-comprar",
      campos: [
        texto("Rótulo", "comoComprar.condiciones.rotulo"),
        texto("Título", "comoComprar.condiciones.titulo"),
        lista("Condiciones", "comoComprar.condiciones.items", [texto("Título", "titulo"), parrafo("Texto", "texto", { filas: 2 }), icono()], { titulo: "Nueva condición", texto: "", icono: "caja" }, { tituloItem: "titulo" }),
      ],
    },
    {
      pagina: "Cómo comprar",
      titulo: "Preguntas frecuentes",
      vista: "/como-comprar",
      campos: [
        texto("Rótulo", "comoComprar.preguntas.rotulo"),
        texto("Título", "comoComprar.preguntas.titulo"),
        texto("Descripción", "comoComprar.preguntas.descripcion"),
        lista("Preguntas", "comoComprar.preguntas.items", [texto("Pregunta", "pregunta"), parrafo("Respuesta", "respuesta", { filas: 3 })], { pregunta: "¿Nueva pregunta?", respuesta: "" }, { tituloItem: "pregunta" }),
      ],
    },
    { pagina: "Cómo comprar", vista: "/como-comprar", ...seo("comoComprar") },

    {
      pagina: "Nosotros",
      titulo: "Encabezado y presentación",
      vista: "/nosotros",
      campos: [
        texto("Título de la página", "nosotros.cabecera.titulo"),
        parrafo("Descripción de la página", "nosotros.cabecera.descripcion"),
        texto("Rótulo", "nosotros.intro.rotulo"),
        texto("Título", "nosotros.intro.titulo"),
        lineas("Párrafos", "nosotros.intro.parrafos", { filas: 7, ayuda: "Cada línea es un párrafo." }),
      ],
    },
    {
      pagina: "Nosotros",
      titulo: "Fotos con leyenda",
      vista: "/nosotros",
      campos: [
        lista(
          "Fotos",
          "nosotros.fotos",
          [imagen("Foto", "imagen"), texto("Descripción de la foto", "alt"), texto("Leyenda", "titulo"), texto("Detalle", "detalle")],
          { imagen: "/locales/merlo.jpg", alt: "", titulo: "Nueva foto", detalle: "" },
          { tituloItem: "titulo" },
        ),
      ],
    },
    {
      pagina: "Nosotros",
      titulo: "Hacia dónde vamos",
      vista: "/nosotros",
      campos: [
        texto("Rótulo", "nosotros.rumbo.rotulo"),
        texto("Título", "nosotros.rumbo.titulo"),
        lista("Puntos", "nosotros.rumbo.items", [texto("Título", "titulo"), parrafo("Texto", "texto", { filas: 2 })], { titulo: "Nuevo punto", texto: "" }, { tituloItem: "titulo" }),
        texto("Sucursales: rótulo", "nosotros.sucursales.rotulo"),
        texto("Sucursales: título", "nosotros.sucursales.titulo"),
      ],
    },
    { pagina: "Nosotros", vista: "/nosotros", ...seo("nosotros") },

    {
      pagina: "Contacto",
      titulo: "Textos de contacto",
      vista: "/contacto",
      campos: [
        texto("Título de la página", "contacto.cabecera.titulo"),
        parrafo("Descripción de la página", "contacto.cabecera.descripcion"),
        texto("Bloque WhatsApp: rótulo", "contacto.whatsapp.rotulo"),
        texto("Bloque WhatsApp: título", "contacto.whatsapp.titulo"),
        parrafo("Bloque WhatsApp: texto", "contacto.whatsapp.texto"),
        texto("Título de otros canales", "contacto.otrosCanales"),
        texto("Locales: título", "contacto.locales.titulo"),
        parrafo("Locales: descripción", "contacto.locales.descripcion"),
      ],
    },
    { pagina: "Contacto", vista: "/contacto", ...seo("contacto") },
  ];
}

/* ---------------- Render de campos ---------------- */

function envoltorio(def, ...controles) {
  return h(
    "div",
    { class: "campo" },
    h("span", { class: "campo-etiqueta" }, def.etiqueta),
    ...controles,
    def.ayuda && h("p", { class: "campo-ayuda" }, def.ayuda),
  );
}

function renderCampo(archivo, base, def, prefijo = "") {
  const ruta = unir(prefijo, def.ruta);
  switch (def.tipo) {
    case "texto":
    case "parrafo": {
      const control = def.tipo === "parrafo" ? h("textarea", { rows: def.filas ?? 3 }) : h("input", { type: "text" });
      control.value = obtener(base, ruta) ?? "";
      control.addEventListener("input", () => {
        asignar(base, ruta, def.vacioEsNulo && control.value.trim() === "" ? null : control.value);
        marcar(archivo);
        def.alCambiar?.(control.value);
      });
      return envoltorio(def, control);
    }
    case "lineas": {
      const control = h("textarea", { rows: def.filas ?? 4 });
      control.value = (obtener(base, ruta) ?? []).join("\n");
      control.addEventListener("input", () => {
        asignar(base, ruta, control.value.split("\n").map((l) => l.trim()).filter(Boolean));
        marcar(archivo);
      });
      return envoltorio(def, control);
    }
    case "numero": {
      const control = h("input", { type: "number", step: def.paso ?? "any" });
      control.value = obtener(base, ruta) ?? "";
      control.addEventListener("input", () => {
        if (control.value === "" || Number.isNaN(Number(control.value))) return;
        asignar(base, ruta, Number(control.value));
        marcar(archivo);
      });
      return envoltorio(def, control);
    }
    case "hora": {
      const control = h("input", { type: "time" });
      control.value = obtener(base, ruta) ?? "";
      control.addEventListener("input", () => {
        asignar(base, ruta, control.value);
        marcar(archivo);
      });
      return envoltorio(def, control);
    }
    case "select": {
      const control = h("select");
      const lista = typeof def.opciones === "function" ? def.opciones() : def.opciones;
      const actual = obtener(base, ruta) ?? "";
      if (!lista.some(([v]) => v === actual)) control.append(h("option", { value: actual }, actual || "—"));
      for (const [valor, nombre] of lista) control.append(h("option", { value: valor }, nombre));
      control.value = actual;
      control.addEventListener("change", () => {
        asignar(base, ruta, control.value);
        marcar(archivo);
        def.alCambiar?.(control.value);
      });
      return envoltorio(def, control);
    }
    case "dias": {
      const control = h("select");
      const actual = obtener(base, ruta) ?? "";
      if (!DIAS[actual]) control.append(h("option", { value: actual }, actual));
      for (const nombre of Object.keys(DIAS)) control.append(h("option", { value: nombre }, nombre));
      control.value = actual;
      control.addEventListener("change", () => {
        asignar(base, ruta, control.value);
        asignar(base, unir(prefijo, "diasSchema"), DIAS[control.value]);
        marcar(archivo);
      });
      return envoltorio(def, control);
    }
    case "interruptor": {
      const control = h("input", { type: "checkbox" });
      control.checked = Boolean(obtener(base, ruta));
      control.addEventListener("change", () => {
        asignar(base, ruta, control.checked);
        marcar(archivo);
      });
      return h("label", { class: "interruptor" }, control, def.etiqueta);
    }
    case "color": {
      const selector = h("input", { type: "color" });
      const hex = h("input", { type: "text", maxlength: 7, "aria-label": `${def.etiqueta} (código)` });
      const valor = obtener(base, ruta) ?? "#000000";
      selector.value = valor.length === 7 ? valor : "#000000";
      hex.value = valor;
      selector.addEventListener("input", () => {
        hex.value = selector.value.toUpperCase();
        asignar(base, ruta, hex.value);
        marcar(archivo);
      });
      hex.addEventListener("input", () => {
        if (!/^#[0-9a-fA-F]{6}$/.test(hex.value)) return;
        selector.value = hex.value;
        asignar(base, ruta, hex.value.toUpperCase());
        marcar(archivo);
      });
      return envoltorio(def, h("div", { class: "color-campo" }, selector, hex));
    }
    case "rango": {
      const deslizador = h("input", { type: "range", min: def.min, max: def.max, step: def.paso, "aria-label": def.etiqueta });
      const exacto = h("input", { type: "number", min: def.min, max: def.max, step: def.paso, class: "control", "aria-label": `${def.etiqueta} (valor)` });
      deslizador.value = exacto.value = obtener(base, ruta);
      const aplicar = (valor) => {
        if (valor === "" || Number.isNaN(Number(valor))) return;
        asignar(base, ruta, Number(valor));
        marcar(archivo);
      };
      deslizador.addEventListener("input", () => {
        exacto.value = deslizador.value;
        aplicar(deslizador.value);
      });
      exacto.addEventListener("input", () => {
        deslizador.value = exacto.value;
        aplicar(exacto.value);
      });
      return envoltorio(def, h("div", { class: "rango-campo" }, deslizador, h("span", { class: "rango-valor" }, exacto, def.unidad)));
    }
    case "imagen":
      return campoImagen(archivo, base, def, ruta);
    case "lista":
      return campoLista(archivo, base, def, ruta);
    default:
      return h("p", {}, `Campo desconocido: ${def.tipo}`);
  }
}

function campoImagen(archivo, base, def, ruta) {
  const miniatura = h("img", { alt: "", class: `miniatura${def.tipoImagen === "producto" ? " producto" : ""}` });
  const entrada = h("input", { type: "file", accept: "image/*", hidden: true });
  const boton = h("button", { type: "button", class: "boton secundario chico" }, "Cambiar foto");
  const quitar = def.permitirQuitar && h("button", { type: "button", class: "boton texto chico" }, "Quitar foto");

  const pintar = () => {
    const valor = obtener(base, ruta);
    miniatura.hidden = !valor;
    if (valor) miniatura.src = `/public${valor}`;
    if (quitar) quitar.hidden = !valor;
  };

  boton.addEventListener("click", () => entrada.click());
  quitar?.addEventListener("click", () => {
    asignar(base, ruta, null);
    marcar(archivo);
    pintar();
    def.alCambiar?.();
  });
  entrada.addEventListener("change", async () => {
    const elegido = entrada.files?.[0];
    if (!elegido) return;
    boton.disabled = true;
    boton.textContent = "Subiendo y optimizando…";
    try {
      const nombre = typeof def.nombreImagen === "function" ? def.nombreImagen() : ruta;
      const nueva = await subirImagen(elegido, def.tipoImagen ?? "foto", nombre);
      asignar(base, ruta, nueva);
      marcar(archivo);
      pintar();
      def.alCambiar?.();
      avisar("Foto lista. Guardá los cambios para verla en el sitio.");
    } catch (error) {
      avisar(error.message, true);
    } finally {
      boton.disabled = false;
      boton.textContent = "Cambiar foto";
      entrada.value = "";
    }
  });

  pintar();
  return h(
    "div",
    { class: "campo" },
    h("span", { class: "campo-etiqueta" }, def.etiqueta),
    h(
      "div",
      { class: "imagen-campo" },
      miniatura,
      h("div", {}, h("div", { class: "acciones" }, boton, quitar), h("p", { class: "campo-ayuda" }, def.ayuda ?? "JPG, PNG o WEBP. Se optimiza sola al subirla.")),
    ),
    entrada,
  );
}

function campoLista(archivo, base, def, ruta) {
  const contenedor = h("div", { class: "lista" });

  const pintar = () => {
    const items = obtener(base, ruta) ?? [];
    contenedor.replaceChildren(
      ...items.map((item, i) => {
        const nombre = (def.tituloItem && item?.[def.tituloItem]) || `${def.etiqueta} ${i + 1}`;
        const mover = (destino) => {
          const [sacado] = items.splice(i, 1);
          items.splice(destino, 0, sacado);
          marcar(archivo);
          pintar();
        };
        return h(
          "div",
          { class: "lista-item" },
          h(
            "div",
            { class: "lista-item-cabecera" },
            h("strong", {}, `${i + 1}. ${nombre}`),
            !def.fijo &&
              h(
                "span",
                {},
                h("button", { type: "button", class: "icono-boton", title: "Subir", "aria-label": "Subir", disabled: i === 0, onclick: () => mover(i - 1) }, "↑"),
                h("button", { type: "button", class: "icono-boton", title: "Bajar", "aria-label": "Bajar", disabled: i === items.length - 1, onclick: () => mover(i + 1) }, "↓"),
                h(
                  "button",
                  {
                    type: "button",
                    class: "icono-boton peligro",
                    title: "Eliminar",
                    "aria-label": `Eliminar ${nombre}`,
                    onclick: () => {
                      if (!confirm(`¿Eliminar "${nombre}"?`)) return;
                      items.splice(i, 1);
                      marcar(archivo);
                      pintar();
                    },
                  },
                  "✕",
                ),
              ),
          ),
          h("div", { class: "lista-item-cuerpo" }, def.campos.map((campo) => renderCampo(archivo, base, campo, unir(ruta, String(i))))),
        );
      }),
      !def.fijo &&
        h(
          "button",
          {
            type: "button",
            class: "boton secundario chico boton-agregar",
            onclick: () => {
              items.push(structuredClone(def.nuevo));
              asignar(base, ruta, items);
              marcar(archivo);
              pintar();
            },
          },
          `+ Agregar`,
        ),
    );
  };

  pintar();
  return h("div", { class: "campo" }, h("span", { class: "campo-etiqueta" }, def.etiqueta), contenedor, def.ayuda && h("p", { class: "campo-ayuda" }, def.ayuda));
}

function grupo({ titulo, subtitulo, vista, ayuda, abierto = false }, contenido) {
  const detalles = h(
    "details",
    { class: "grupo", open: abierto },
    h("summary", {}, h("span", {}, titulo, subtitulo && h("small", {}, ` · ${subtitulo}`))),
    h("div", { class: "grupo-cuerpo" }, ayuda && h("p", { class: "grupo-ayuda" }, ayuda), contenido),
  );
  detalles.addEventListener("toggle", () => {
    if (detalles.open && vista) mostrarPagina(vista);
  });
  return detalles;
}

/* ---------------- Pestañas ---------------- */

function pestanaTextos(panel) {
  panel.append(h("h2", {}, "Textos"), h("p", { class: "intro" }, "Abrí una sección, cambiá lo que quieras y tocá Guardar cambios."));
  let paginaAnterior = "";
  for (const seccion of seccionesTextos()) {
    if (seccion.pagina !== paginaAnterior) {
      panel.append(h("p", { class: "pagina-titulo" }, seccion.pagina));
      paginaAnterior = seccion.pagina;
    }
    panel.append(grupo(seccion, seccion.campos.map((campo) => renderCampo("contenido", datos.contenido, campo))));
  }
}

function pestanaFotos(panel) {
  const c = datos.contenido;
  panel.append(
    h("h2", {}, "Fotos"),
    h("p", { class: "intro" }, "Las fotos se recortan y optimizan solas al subirlas. Las fotos de productos se cambian en la pestaña Productos."),
    grupo(
      { titulo: "Portada del Inicio", vista: "/", abierto: true },
      renderCampo("contenido", c, imagen("Foto de fondo", "inicio.portada.imagen", { ayuda: "Se ve oscurecida detrás del título. Ideal horizontal, de 1600 px o más." })),
    ),
    grupo(
      { titulo: "Qué ofrecemos", vista: "/" },
      c.inicio.accesos.items.flatMap((item, i) => [
        renderCampo("contenido", c, imagen(`Acceso ${i + 1}: ${item.titulo}`, `inicio.accesos.items.${i}.imagen`, { ayuda: "Se muestra vertical en computadora: mejor si lo importante está en el centro." })),
        renderCampo("contenido", c, texto("Descripción de la foto", `inicio.accesos.items.${i}.alt`)),
      ]),
    ),
    grupo(
      { titulo: "Nosotros", vista: "/nosotros" },
      c.nosotros.fotos.flatMap((foto, i) => [
        renderCampo("contenido", c, imagen(`Foto ${i + 1}: ${foto.titulo}`, `nosotros.fotos.${i}.imagen`)),
        renderCampo("contenido", c, texto("Descripción de la foto", `nosotros.fotos.${i}.alt`)),
      ]),
    ),
    grupo(
      { titulo: "Locales", vista: "/contacto" },
      datos.locales.map((local, i) =>
        renderCampo("locales", datos.locales, imagen(`Local de ${local.nombre}`, `${i}.foto`, { permitirQuitar: true, ayuda: "Sin foto se muestra un bloque azul con el nombre." })),
      ),
    ),
  );
}

function nombreSubcategoria(producto) {
  const categoria = datos.categorias.find((c) => c.slug === producto.categoria);
  const sub = categoria?.subcategorias.find((s) => s.slug === producto.subcategoria);
  return `${categoria?.nombre ?? producto.categoria} › ${sub?.nombre ?? producto.subcategoria}`;
}

let filtroProductos = { texto: "", categoria: "" };

function pestanaProductos(panel) {
  const lista = h("ul", { class: "productos-lista" });
  const contador = h("p", { class: "contador" });

  const buscador = h("input", { type: "search", placeholder: "Buscar producto…", "aria-label": "Buscar producto", class: "control" });
  buscador.value = filtroProductos.texto;
  const categorias = h("select", { "aria-label": "Filtrar por categoría", class: "control" }, h("option", { value: "" }, "Todas las categorías"), datos.categorias.map((c) => h("option", { value: c.slug }, c.nombre)));
  categorias.value = filtroProductos.categoria;

  const pintarLista = () => {
    const q = normalizar(filtroProductos.texto);
    const visibles = datos.productos.filter(
      (p) => (!filtroProductos.categoria || p.categoria === filtroProductos.categoria) && (!q || normalizar(`${p.nombre} ${p.descripcion}`).includes(q)),
    );
    contador.textContent = `${visibles.length} de ${datos.productos.length} productos`;
    lista.replaceChildren(
      ...visibles.map((p) =>
        h(
          "li",
          {},
          h(
            "button",
            { type: "button", class: "producto-fila", onclick: () => editarProducto(panel, p) },
            p.imagen ? h("img", { src: `/public${p.imagen}`, alt: "", loading: "lazy" }) : h("span", { class: "sin-foto" }, "Sin foto"),
            h("span", {}, h("span", { class: "producto-nombre" }, p.nombre), h("span", { class: "producto-cat" }, nombreSubcategoria(p))),
            !p.disponible && h("span", { class: "etiqueta" }, "Sin stock"),
          ),
        ),
      ),
    );
  };

  buscador.addEventListener("input", () => {
    filtroProductos.texto = buscador.value;
    pintarLista();
  });
  categorias.addEventListener("change", () => {
    filtroProductos.categoria = categorias.value;
    pintarLista();
  });

  const agregar = h(
    "button",
    {
      type: "button",
      class: "boton primario",
      onclick: () => {
        const categoria = datos.categorias.find((c) => c.slug === filtroProductos.categoria) ?? datos.categorias[0];
        let slug = "producto-nuevo";
        for (let n = 2; datos.productos.some((p) => p.slug === slug); n++) slug = `producto-nuevo-${n}`;
        const nuevo = {
          id: slug,
          slug,
          nombre: "Producto nuevo",
          categoria: categoria.slug,
          subcategoria: categoria.subcategorias[0]?.slug ?? "",
          descripcion: "",
          presentacion: ["Unidad"],
          variantes: null,
          imagen: null,
          color: "#8ED3F4",
          envase: "bidon",
          disponible: true,
          nota: null,
          destacado: null,
          orden: Math.max(0, ...datos.productos.map((p) => p.orden)) + 1,
        };
        datos.productos.push(nuevo);
        marcar("productos");
        editarProducto(panel, nuevo);
      },
    },
    "+ Agregar producto",
  );

  panel.append(
    h("h2", {}, "Productos"),
    h("p", { class: "intro" }, "Tocá un producto para editarlo o cambiarle la foto."),
    h("div", { class: "herramientas" }, buscador, categorias, agregar),
    contador,
    lista,
  );
  pintarLista();
  mostrarPagina(filtroProductos.categoria ? `/catalogo/${filtroProductos.categoria}` : "/catalogo");
}

function editarProducto(panel, producto) {
  panel.replaceChildren();
  panel.scrollTop = 0;
  mostrarPagina(`/catalogo/${producto.categoria}/${producto.subcategoria}`);

  const volver = h("button", { type: "button", class: "boton texto volver", onclick: () => cambiarPestana("productos") }, "← Volver a la lista");
  const subcategorias = h("div");

  const pintarSubcategorias = () => {
    const categoria = datos.categorias.find((c) => c.slug === producto.categoria);
    if (categoria && !categoria.subcategorias.some((s) => s.slug === producto.subcategoria)) {
      producto.subcategoria = categoria.subcategorias[0]?.slug ?? "";
    }
    subcategorias.replaceChildren(
      renderCampo("productos", producto, opciones("Subcategoría", "subcategoria", () => (categoria?.subcategorias ?? []).map((s) => [s.slug, s.nombre]))),
    );
  };

  const variantes = h("div", { class: "grupo-cuerpo", style: "padding:0" });
  const pintarVariantes = () => {
    const etiqueta = h("input", { type: "text", placeholder: "Ej: Fragancias, Colores, Medidas" });
    const valores = h("textarea", { rows: 3, placeholder: "Uno por línea" });
    etiqueta.value = producto.variantes?.etiqueta ?? "";
    valores.value = (producto.variantes?.valores ?? []).join("\n");
    const actualizar = () => {
      const lista = valores.value.split("\n").map((v) => v.trim()).filter(Boolean);
      producto.variantes = etiqueta.value.trim() && lista.length ? { etiqueta: etiqueta.value.trim(), valores: lista } : null;
      marcar("productos");
    };
    etiqueta.addEventListener("input", actualizar);
    valores.addEventListener("input", actualizar);
    variantes.replaceChildren(
      envoltorio({ etiqueta: "Variantes: nombre", ayuda: "Dejalo vacío si el producto no tiene variantes." }, etiqueta),
      envoltorio({ etiqueta: "Variantes: opciones" }, valores),
    );
  };

  const eliminar = h(
    "button",
    {
      type: "button",
      class: "boton peligro",
      onclick: () => {
        if (!confirm(`¿Eliminar "${producto.nombre}" del catálogo?`)) return;
        datos.productos.splice(datos.productos.indexOf(producto), 1);
        marcar("productos");
        cambiarPestana("productos");
        avisar("Producto eliminado. Guardá los cambios para aplicarlo.");
      },
    },
    "Eliminar producto",
  );

  pintarSubcategorias();
  pintarVariantes();

  panel.append(
    volver,
    h("h2", {}, "Editar producto"),
    h("p", { class: "slug" }, `Código interno: ${producto.slug}`),
    h(
      "div",
      { class: "grupo-cuerpo", style: "padding:0" },
      renderCampo("productos", producto, texto("Nombre", "nombre")),
      renderCampo(
        "productos",
        producto,
        opciones("Categoría", "categoria", () => datos.categorias.map((c) => [c.slug, c.nombre]), { alCambiar: pintarSubcategorias }),
      ),
      subcategorias,
      renderCampo("productos", producto, parrafo("Descripción corta", "descripcion", { filas: 3 })),
      renderCampo("productos", producto, lineas("Forma de venta", "presentacion", { filas: 3, ayuda: "Una por línea. Ej: Unidad / Bulto x 12 / A granel por litro." })),
      variantes,
      renderCampo("productos", producto, texto("Nota destacada", "nota", { vacioEsNulo: true, ayuda: "Opcional. Ej: Disponible solo en General Rodríguez." })),
      renderCampo("productos", producto, interruptor("Disponible (si lo destildás, muestra “Sin stock”)", "disponible")),
      renderCampo(
        "productos",
        producto,
        imagen("Foto del producto", "imagen", {
          tipoImagen: "producto",
          permitirQuitar: true,
          nombreImagen: () => producto.nombre,
          ayuda: "Mejor con fondo blanco. Se recorta, se centra y se deja cuadrada sola.",
        }),
      ),
      renderCampo("productos", producto, color("Color del envase dibujado (cuando no hay foto)", "color")),
      renderCampo(
        "productos",
        producto,
        opciones("Tipo de envase dibujado", "envase", [
          ["bidon", "Bidón"],
          ["botella", "Botella"],
          ["pote", "Pote"],
          ["frasco", "Frasco"],
        ]),
      ),
      h("div", {}, eliminar),
    ),
  );
}

function pestanaCategorias(panel) {
  panel.append(
    h("h2", {}, "Categorías"),
    h("p", { class: "intro" }, "Cambiá nombres y descripciones. Las direcciones de las páginas no cambian, así que no se rompen los enlaces."),
  );

  datos.categorias.forEach((categoria, i) => {
    const productosDe = datos.productos.filter((p) => p.categoria === categoria.slug);
    const subLista = h("div", { class: "lista" });

    const pintarSubs = () => {
      subLista.replaceChildren(
        ...categoria.subcategorias.map((sub, j) => {
          const cantidad = productosDe.filter((p) => p.subcategoria === sub.slug).length;
          const entrada = h("input", { type: "text", class: "control", "aria-label": "Nombre de la subcategoría" });
          entrada.value = sub.nombre;
          entrada.addEventListener("input", () => {
            sub.nombre = entrada.value;
            marcar("categorias");
          });
          return h(
            "div",
            { class: "fila" },
            entrada,
            h("span", { class: "campo-ayuda", style: "flex:0 0 auto" }, `${cantidad} prod.`),
            h(
              "button",
              {
                type: "button",
                class: "icono-boton peligro",
                style: "flex:0 0 auto",
                title: cantidad ? "Tiene productos: movelos antes de eliminarla" : "Eliminar subcategoría",
                "aria-label": `Eliminar ${sub.nombre}`,
                disabled: cantidad > 0,
                onclick: () => {
                  if (!confirm(`¿Eliminar la subcategoría "${sub.nombre}"?`)) return;
                  categoria.subcategorias.splice(j, 1);
                  marcar("categorias");
                  pintarSubs();
                },
              },
              "✕",
            ),
          );
        }),
      );
    };

    const nuevaSub = h("input", { type: "text", class: "control", placeholder: "Nombre de la nueva subcategoría" });
    const agregarSub = h(
      "button",
      {
        type: "button",
        class: "boton secundario chico",
        style: "flex:0 0 auto",
        onclick: () => {
          const nombre = nuevaSub.value.trim();
          if (!nombre) return;
          let slug = slugify(nombre) || "subcategoria";
          for (let n = 2; categoria.subcategorias.some((s) => s.slug === slug); n++) slug = `${slugify(nombre)}-${n}`;
          categoria.subcategorias.push({ slug, nombre });
          nuevaSub.value = "";
          marcar("categorias");
          pintarSubs();
        },
      },
      "+ Agregar",
    );

    pintarSubs();
    panel.append(
      grupo(
        { titulo: categoria.nombre, subtitulo: `${productosDe.length} productos`, vista: `/catalogo/${categoria.slug}` },
        [
          renderCampo("categorias", datos.categorias, texto("Nombre", `${i}.nombre`)),
          renderCampo("categorias", datos.categorias, texto("Resumen corto", `${i}.resumen`)),
          renderCampo("categorias", datos.categorias, parrafo("Descripción", `${i}.descripcion`, { filas: 3 })),
          renderCampo(
            "categorias",
            datos.categorias,
            opciones("Producto de portada (foto en el Inicio)", `${i}.portada`, () => productosDe.map((p) => [p.slug, `${p.nombre}${p.imagen ? "" : " (sin foto)"}`])),
          ),
          h("div", { class: "campo" }, h("span", { class: "campo-etiqueta" }, "Subcategorías"), subLista, h("div", { class: "fila" }, nuevaSub, agregarSub)),
        ],
      ),
    );
  });
}

function pestanaEmpresa(panel) {
  panel.append(
    h("h2", {}, "Empresa y locales"),
    h("p", { class: "intro" }, "Datos de contacto, cantidad de productos y locales."),
    grupo(
      { titulo: "Datos de la empresa", vista: "/contacto", abierto: true },
      [
        texto("Cantidad de productos", "cantidadProductos", { ayuda: "Se muestra donde los textos dicen {productos}. Ej: +250" }),
        texto("WhatsApp: número completo", "whatsapp.numero", { ayuda: "Con 549 adelante, sin espacios ni guiones. Ej: 5491168331833" }),
        texto("WhatsApp: cómo se muestra", "whatsapp.mostrar"),
        parrafo("WhatsApp: mensaje precargado", "whatsapp.mensaje", { filas: 2 }),
        texto("Teléfono: número internacional", "telefono.e164", { ayuda: "Ej: +5491168331833" }),
        texto("Teléfono: cómo se muestra", "telefono.mostrar"),
        texto("Email", "email"),
        texto("Instagram (enlace completo)", "redes.instagram", { vacioEsNulo: true }),
        texto("Facebook (enlace completo)", "redes.facebook", { vacioEsNulo: true }),
        parrafo("Descripción corta (pie de página y Google)", "descripcionCorta", { filas: 3 }),
      ].map((campo) => renderCampo("empresa", datos.empresa, campo)),
    ),
    grupo(
      { titulo: "Locales", vista: "/contacto" },
      renderCampo(
        "locales",
        datos.locales,
        lista(
          "Locales",
          "",
          [
            texto("Nombre", "nombre"),
            texto("Rol", "rol", { ayuda: "Ej: Casa central o Sucursal" }),
            texto("Dirección", "direccion"),
            texto("Localidad", "localidad"),
            texto("Código postal", "codigoPostal"),
            texto("Enlace de Google Maps", "mapsUrl"),
            h("div"),
            numero("Latitud (para el mapa)", "lat", { paso: "0.0000001" }),
            numero("Longitud (para el mapa)", "lng", { paso: "0.0000001" }),
            lista(
              "Horarios",
              "horarios",
              [{ tipo: "dias", etiqueta: "Días", ruta: "dias" }, hora("Abre", "abre"), hora("Cierra", "cierra")],
              { dias: "Lunes a viernes", diasSchema: DIAS["Lunes a viernes"], abre: "09:00", cierra: "18:00" },
              { tituloItem: "dias" },
            ),
          ].filter((campo) => !(campo instanceof Node)),
          null,
          { fijo: true, tituloItem: "nombre" },
        ),
      ),
    ),
  );
}

function pestanaEstilo(panel) {
  const colores = [
    ["celeste", "Celeste principal (botones y acentos)"],
    ["azul", "Azul oscuro (títulos y franjas)"],
    ["azulHondo", "Azul muy oscuro (barra superior y franja de datos)"],
    ["celesteClaro", "Celeste claro (detalles sobre fondo oscuro)"],
    ["bruma", "Fondo celeste de secciones"],
    ["brumaSuave", "Fondo celeste muy suave"],
    ["tinta", "Texto principal"],
    ["tintaSuave", "Texto secundario"],
    ["linea", "Bordes y líneas"],
  ];

  const restaurar = h(
    "button",
    {
      type: "button",
      class: "boton peligro",
      onclick: () => {
        if (!confirm("¿Volver a los colores y tamaños originales?")) return;
        datos.estilo = structuredClone(ESTILO_ORIGINAL);
        marcar("estilo");
        cambiarPestana("estilo");
      },
    },
    "Restaurar valores originales",
  );

  const e = datos.estilo;
  panel.append(
    h("h2", {}, "Colores y tamaños"),
    h("p", { class: "intro" }, "Estos cambios se aplican a todo el sitio. Guardá para verlos en la vista previa."),
    grupo({ titulo: "Colores", vista: "/", abierto: true }, colores.map(([clave, etiqueta]) => renderCampo("estilo", e, color(etiqueta, `colores.${clave}`)))),
    grupo(
      { titulo: "Tamaños de letra", vista: "/" },
      [
        rango("Título de la portada en computadora", "tipografia.tituloPortadaMax", 2.5, 6, 0.05, "rem"),
        rango("Título de la portada en celular", "tipografia.tituloPortadaMin", 1.8, 4, 0.05, "rem"),
        rango("Títulos de sección en computadora", "tipografia.tituloSeccionMax", 1.8, 4.5, 0.05, "rem"),
        rango("Títulos de sección en celular", "tipografia.tituloSeccionMin", 1.4, 3, 0.05, "rem"),
        rango("Texto general", "tipografia.textoBase", 14, 20, 0.5, "px"),
      ].map((campo) => renderCampo("estilo", e, campo)),
    ),
    grupo(
      { titulo: "Espacios y bordes", vista: "/" },
      [
        rango("Espacio arriba y abajo de cada sección (computadora)", "espacios.seccionEscritorio", 32, 160, 4, "px"),
        rango("Espacio arriba y abajo de cada sección (celular)", "espacios.seccionCelular", 24, 120, 4, "px"),
        rango("Ancho máximo del contenido", "espacios.anchoMaximo", 960, 1440, 8, "px"),
        rango("Redondeo de tarjetas y fotos", "espacios.radioTarjetas", 0, 32, 1, "px"),
        rango("Redondeo de botones y campos", "espacios.radioBotones", 0, 28, 1, "px"),
      ].map((campo) => renderCampo("estilo", e, campo)),
    ),
    grupo(
      { titulo: "Efectos", vista: "/" },
      [interruptor("Sombra al pasar el mouse por las tarjetas", "efectos.sombraTarjetas"), interruptor("Zoom de las fotos al pasar el mouse", "efectos.fotosZoomAlPasar")].map((campo) =>
        renderCampo("estilo", e, campo),
      ),
    ),
    restaurar,
  );
}

function pestanaPublicar(panel) {
  const resultado = h("div");
  const boton = h("button", { type: "button", class: "boton primario grande" }, "Generar web para Hostinger");

  boton.addEventListener("click", async () => {
    try {
      if (sucios.size) await guardar();
      boton.disabled = true;
      boton.textContent = "Generando… (puede tardar 1 o 2 minutos)";
      resultado.replaceChildren();
      const respuesta = await fetch("/api/generar", { method: "POST" });
      const cuerpo = await respuesta.json().catch(() => ({}));
      if (!respuesta.ok || !cuerpo.ok) {
        resultado.replaceChildren(
          h("div", { class: "resultado error" }, h("strong", {}, cuerpo.error ?? "No se pudo generar la web."), cuerpo.detalle && h("pre", {}, cuerpo.detalle)),
        );
        return;
      }
      resultado.replaceChildren(
        h(
          "div",
          { class: "resultado" },
          h("strong", {}, "¡Listo! La web está generada."),
          h("p", {}, "Archivo para subir: ", h("code", {}, cuerpo.zip)),
          h("p", {}, "Carpeta con los mismos archivos: ", h("code", {}, cuerpo.carpeta)),
        ),
      );
    } catch (error) {
      resultado.replaceChildren(h("div", { class: "resultado error" }, error.message));
    } finally {
      boton.disabled = false;
      boton.textContent = "Generar web para Hostinger";
    }
  });

  panel.append(
    h("h2", {}, "Publicar"),
    h("p", { class: "intro" }, "Genera la versión final del sitio, lista para subir a Hostinger. Si hay cambios sin guardar, se guardan primero."),
    boton,
    resultado,
    h("h2", { style: "margin-top:24px;font-size:17px" }, "Cómo subirla a Hostinger"),
    h(
      "ol",
      { class: "pasos" },
      h("li", {}, "Entrá a hPanel › Sitios web › Administrador de archivos."),
      h("li", {}, "Abrí la carpeta public_html. La primera vez, descargá una copia de lo que haya y borralo."),
      h("li", {}, "Subí el archivo quimicatys-hostinger.zip y usá “Extraer” dentro de public_html."),
      h("li", {}, "Confirmá que el archivo .htaccess quedó dentro de public_html (activá “mostrar archivos ocultos”)."),
      h("li", {}, "Abrí tu dominio para ver la web publicada."),
    ),
  );
}

const PESTANAS = {
  textos: pestanaTextos,
  fotos: pestanaFotos,
  productos: pestanaProductos,
  categorias: pestanaCategorias,
  empresa: pestanaEmpresa,
  estilo: pestanaEstilo,
  publicar: pestanaPublicar,
};

function cambiarPestana(nombre) {
  for (const boton of document.querySelectorAll("[data-pestana]")) {
    if (boton.dataset.pestana === nombre) boton.setAttribute("aria-current", "page");
    else boton.removeAttribute("aria-current");
  }
  const panel = document.getElementById("panel");
  panel.replaceChildren();
  panel.scrollTop = 0;
  PESTANAS[nombre](panel);
}

/* ---------------- Guardado ---------------- */

function renumerarProductos() {
  const posicion = new Map();
  datos.categorias.forEach((c, ci) => c.subcategorias.forEach((s, si) => posicion.set(`${c.slug}/${s.slug}`, ci * 1000 + si)));
  datos.productos.sort(
    (a, b) =>
      (posicion.get(`${a.categoria}/${a.subcategoria}`) ?? 1e9) - (posicion.get(`${b.categoria}/${b.subcategoria}`) ?? 1e9) || a.orden - b.orden,
  );
  datos.productos.forEach((p, i) => (p.orden = i + 1));
}

async function guardar() {
  if (!sucios.size) return;
  actualizarEstado("Guardando…");
  try {
    if (sucios.has("productos") || sucios.has("categorias")) {
      renumerarProductos();
      sucios.add("productos");
    }
    for (const archivo of [...sucios]) {
      const respuesta = await fetch(`/api/datos/${archivo}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos[archivo]),
      });
      if (!respuesta.ok) {
        const cuerpo = await respuesta.json().catch(() => ({}));
        throw new Error(cuerpo.error ?? `No se pudo guardar (${archivo})`);
      }
      sucios.delete(archivo);
    }
    avisar("Cambios guardados. La vista previa se actualiza en unos segundos.");
    setTimeout(recargarVista, 1800);
  } catch (error) {
    avisar(error.message, true);
    throw error;
  } finally {
    actualizarEstado();
  }
}

/* ---------------- Vista previa ---------------- */

let paginaVista = "/";

function mostrarPagina(ruta) {
  if (ruta === paginaVista) return;
  paginaVista = ruta;
  const selector = document.getElementById("vista-pagina");
  if ([...selector.options].some((o) => o.value === ruta)) selector.value = ruta;
  cargarVista();
}

// Si el marco no termina de cargar en un rato, se avisa que la vista previa no está corriendo.
let esperaVista;
function vigilarCarga() {
  clearTimeout(esperaVista);
  esperaVista = setTimeout(() => (document.getElementById("vista-error").hidden = false), 25000);
}

function cargarVista() {
  const url = `${VISTA}${paginaVista}`;
  document.getElementById("vista").src = url;
  document.getElementById("vista-abrir").href = url;
  vigilarCarga();
}

function recargarVista() {
  const marco = document.getElementById("vista");
  marco.src = `${VISTA}${paginaVista}${paginaVista.includes("?") ? "&" : "?"}v=${Date.now()}`;
  vigilarCarga();
}

/* ---------------- Inicio ---------------- */

async function iniciar() {
  const selector = document.getElementById("vista-pagina");
  for (const [ruta, nombre] of PAGINAS) selector.append(h("option", { value: ruta }, nombre));
  selector.addEventListener("change", () => {
    paginaVista = selector.value;
    cargarVista();
  });

  for (const boton of document.querySelectorAll("[data-dispositivo]")) {
    boton.addEventListener("click", () => {
      for (const otro of document.querySelectorAll("[data-dispositivo]")) otro.setAttribute("aria-pressed", String(otro === boton));
      document.querySelector(".vista-marco").dataset.dispositivo = boton.dataset.dispositivo;
    });
  }
  document.getElementById("vista-recargar").addEventListener("click", recargarVista);
  document.getElementById("guardar").addEventListener("click", () => guardar().catch(() => {}));
  for (const boton of document.querySelectorAll("[data-pestana]")) boton.addEventListener("click", () => cambiarPestana(boton.dataset.pestana));

  document.addEventListener("keydown", (evento) => {
    if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === "s") {
      evento.preventDefault();
      guardar().catch(() => {});
    }
  });
  window.addEventListener("beforeunload", (evento) => {
    if (sucios.size) evento.preventDefault();
  });

  document.getElementById("vista").addEventListener("load", () => {
    clearTimeout(esperaVista);
    document.getElementById("vista-error").hidden = true;
  });
  cargarVista();

  try {
    const respuesta = await fetch("/api/datos");
    if (!respuesta.ok) throw new Error("No se pudo leer el contenido del sitio.");
    datos = await respuesta.json();
    cambiarPestana("textos");
    actualizarEstado();
  } catch (error) {
    document.getElementById("panel").replaceChildren(h("p", { class: "resultado error" }, error.message));
  }
}

iniciar();
