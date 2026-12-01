import type { Producto } from "@/types/catalogo";
import { ImagenProducto } from "./ImagenProducto";

/**
 * Ficha de producto del catálogo: foto, nombre, descripción y forma de venta.
 * Sin precio ni botón individual: el pedido se hace por WhatsApp.
 */
export function ProductCard({
  producto,
  etiqueta,
  nivelTitulo = 3,
}: {
  producto: Producto;
  /** Rótulo sobre el nombre (p. ej. la subcategoría en resultados de búsqueda). */
  etiqueta?: string;
  nivelTitulo?: 2 | 3 | 4;
}) {
  const Titulo = (({ 2: "h2", 3: "h3", 4: "h4" }) as const)[nivelTitulo];
  const { variantes } = producto;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-(--radio-tarjeta) bg-white ring-1 ring-linea transition-shadow hover:shadow-(--sombra-tarjeta)">
      <div className="relative aspect-square border-b border-bruma bg-white">
        <div className="absolute inset-3 sm:inset-5">
          <ImagenProducto producto={producto} sizes="(min-width: 1024px) 250px, (min-width: 768px) 30vw, 45vw" />
        </div>
        {!producto.disponible && (
          <span className="absolute left-2.5 top-2.5 rounded-md bg-tinta-suave px-2 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white">
            Sin stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        {etiqueta && (
          <p className="mb-1.5 text-[0.7rem] font-bold uppercase leading-tight tracking-[0.12em] text-tinta-suave">{etiqueta}</p>
        )}
        <Titulo className="font-titulos text-[1rem] font-bold leading-snug tracking-tight text-azul sm:text-[1.15rem]">
          {producto.nombre}
        </Titulo>
        <p className="mt-1.5 text-[0.88rem] leading-snug text-tinta-suave sm:text-[0.94rem]">{producto.descripcion}</p>

        {variantes && variantes.valores.length <= 3 && (
          <p className="mt-2.5 text-[0.88rem] text-tinta sm:text-[0.94rem]">
            <span className="font-bold">{variantes.etiqueta}:</span> {variantes.valores.join(", ")}
          </p>
        )}
        {variantes && variantes.valores.length > 3 && (
          <details className="group mt-2.5 text-[0.88rem] sm:text-[0.94rem]">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 font-bold text-azul [&::-webkit-details-marker]:hidden">
              {variantes.valores.length} {variantes.etiqueta.toLowerCase()}
              <svg viewBox="0 0 12 12" className="size-3 transition-transform group-open:rotate-180" aria-hidden="true">
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <p className="mt-1.5 text-tinta-suave">{variantes.valores.join(" · ")}</p>
          </details>
        )}

        {producto.nota && <p className="mt-2.5 text-[0.85rem] font-bold text-azul">{producto.nota}</p>}

        <p className="mt-auto pt-3.5">
          <span className="block border-t border-bruma pt-2.5 text-[0.78rem] font-bold leading-snug tabular-nums text-azul sm:text-[0.82rem]">
            <span className="sr-only">Forma de venta: </span>
            {producto.presentacion.join(" · ")}
          </span>
        </p>
      </div>
    </article>
  );
}
