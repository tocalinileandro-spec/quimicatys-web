import { Contenedor } from "@/components/layout/Contenedor";
import { getCategorias, getConteos } from "@/lib/catalogo";
import { ArbolCategorias, type Seleccion } from "./ArbolCategorias";

/**
 * Estructura común de todas las vistas del catálogo: árbol de categorías fijo
 * al costado en escritorio y selector desplegable fijo arriba en celular.
 */
export async function CatalogoLayout({ activa, children }: { activa: Seleccion; children: React.ReactNode }) {
  const [categorias, conteos] = await Promise.all([getCategorias(), getConteos()]);
  const categoria = categorias.find((c) => c.slug === activa.categoria);
  const subcategoria = categoria?.subcategorias.find((s) => s.slug === activa.subcategoria);
  const etiqueta = subcategoria?.nombre ?? categoria?.nombre ?? "Todo el catálogo";

  return (
    <>
      <div className="sticky top-16 z-30 border-b border-bruma bg-white/95 backdrop-blur-md lg:hidden">
        <Contenedor className="relative py-2.5">
          {/* La key cambia con la página: el desplegable se cierra al navegar. */}
          <details key={`${activa.categoria ?? "todo"}/${activa.subcategoria ?? ""}`} className="group">
            <summary className="flex h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-(--radio-boton) border-2 border-linea bg-white px-4 [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 truncate">
                <span className="text-tinta-suave">Categoría: </span>
                <span className="font-bold text-azul">{etiqueta}</span>
              </span>
              <svg viewBox="0 0 12 12" className="size-3.5 shrink-0 text-azul transition-transform group-open:rotate-180" aria-hidden="true">
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <nav
              aria-label="Categorías del catálogo"
              className="absolute inset-x-5 top-full mt-1 max-h-[70vh] overflow-y-auto rounded-(--radio-tarjeta) border border-linea bg-white p-2 shadow-[0_24px_48px_-20px_rgba(2,60,88,0.45)] sm:inset-x-8"
            >
              <ArbolCategorias categorias={categorias} conteos={conteos} activa={activa} expandirTodas />
            </nav>
          </details>
        </Contenedor>
      </div>

      <Contenedor className="grid gap-10 pb-14 pt-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 lg:pt-10">
        <aside className="hidden lg:block">
          <nav aria-label="Categorías del catálogo" className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto pb-4 pr-1">
            <p className="mb-2 px-3 text-[0.8rem] font-bold uppercase tracking-[0.14em] text-tinta-suave">Categorías</p>
            <ArbolCategorias categorias={categorias} conteos={conteos} activa={activa} />
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </Contenedor>
    </>
  );
}
