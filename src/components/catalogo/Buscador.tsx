"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { claveSub } from "@/lib/claves";
import type { Categoria, Producto } from "@/types/catalogo";
import { ProductGrid } from "./ProductGrid";

const SUGERENCIAS = ["Escobillón", "Suavizante", "Trapo de piso", "Balde", "Hermético", "Esponja", "Concentrado de piso"];

const normalizar = (texto: string) =>
  texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function Buscador({ productos, categorias }: { productos: Producto[]; categorias: Categoria[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [consulta, setConsulta] = useState(params.get("q") ?? "");

  const etiquetas = useMemo(() => {
    const mapa: Record<string, string> = {};
    for (const c of categorias) for (const s of c.subcategorias) mapa[claveSub(c.slug, s.slug)] = s.nombre;
    return mapa;
  }, [categorias]);

  const indice = useMemo(() => {
    const nombresCategoria = Object.fromEntries(categorias.map((c) => [c.slug, c.nombre]));
    return productos.map((p) => ({
      producto: p,
      texto: normalizar(
        [
          p.nombre,
          p.descripcion,
          nombresCategoria[p.categoria],
          etiquetas[claveSub(p.categoria, p.subcategoria)],
          p.variantes?.valores.join(" "),
        ].join(" "),
      ),
    }));
  }, [productos, categorias, etiquetas]);

  const terminos = normalizar(consulta).split(/\s+/).filter(Boolean);
  const resultados = terminos.length
    ? indice.filter(({ texto }) => terminos.every((t) => texto.includes(t))).map((r) => r.producto)
    : [];

  function buscar(valor: string) {
    setConsulta(valor);
    const q = valor.trim();
    router.replace(q ? `${pathname}?q=${encodeURIComponent(q)}` : pathname, { scroll: false });
  }

  return (
    <div>
      <div role="search" className="max-w-2xl">
        <label htmlFor="buscador" className="sr-only">
          Buscar productos
        </label>
        <div className="relative">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 size-6 -translate-y-1/2 text-tinta-suave" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4.2-4.2" />
          </svg>
          <input
            id="buscador"
            type="search"
            autoComplete="off"
            autoFocus={!consulta}
            value={consulta}
            onChange={(e) => buscar(e.target.value)}
            placeholder="Escobillón, suavizante, balde…"
            className="h-14 w-full rounded-(--radio-boton) border-2 border-linea bg-white pl-13 pr-4 text-lg text-tinta placeholder:text-tinta-suave/75 focus:border-celeste focus:outline-none"
          />
        </div>
      </div>

      <p aria-live="polite" className="mt-4 text-[0.95rem] font-bold text-azul">
        {terminos.length
          ? `${resultados.length} ${resultados.length === 1 ? "producto" : "productos"} para “${consulta.trim()}”`
          : "Buscá en todo el catálogo"}
      </p>

      {!terminos.length && (
        <div className="mt-5">
          <p className="text-[0.95rem] text-tinta-suave">Búsquedas frecuentes:</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {SUGERENCIAS.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => buscar(s)}
                  className="inline-flex h-10 items-center rounded-full border border-linea px-4 font-bold text-azul transition-colors hover:border-celeste hover:bg-bruma-suave"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {terminos.length > 0 && resultados.length > 0 && (
        <div className="mt-6">
          <ProductGrid productos={resultados} etiquetas={etiquetas} nivelTitulo={2} />
        </div>
      )}

      {terminos.length > 0 && resultados.length === 0 && (
        <div className="mt-6 max-w-xl rounded-(--radio-tarjeta) bg-bruma-suave p-6">
          <p className="font-titulos text-xl font-bold text-azul">No encontramos ese producto en el catálogo</p>
          <p className="mt-2 text-tinta-suave">
            Probá con otra palabra, o escribinos: trabajamos con más artículos de los que están publicados.
          </p>
          <WhatsAppButton ubicacion="buscador_sin_resultados" className="mt-5 w-full sm:w-auto" />
        </div>
      )}
    </div>
  );
}
