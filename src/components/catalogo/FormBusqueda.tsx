/** Buscador simple (GET a /catalogo/buscar): funciona también sin JavaScript. */
export function FormBusqueda({ className = "" }: { className?: string }) {
  return (
    <form action="/catalogo/buscar/" method="get" role="search" className={`flex max-w-xl gap-2 ${className}`}>
      <label htmlFor="buscar-catalogo" className="sr-only">
        Buscar productos
      </label>
      <div className="relative flex-1">
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-tinta-suave" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-4.2-4.2" />
        </svg>
        <input
          id="buscar-catalogo"
          name="q"
          type="search"
          autoComplete="off"
          placeholder="Escobillón, suavizante, balde…"
          className="h-12 w-full rounded-(--radio-boton) border-2 border-linea bg-white pl-11 pr-3 text-tinta placeholder:text-tinta-suave/75 focus:border-celeste focus:outline-none"
        />
      </div>
      <button type="submit" className="h-12 shrink-0 rounded-(--radio-boton) bg-azul px-5 font-bold text-white transition-colors hover:bg-azul-hondo">
        Buscar
      </button>
    </form>
  );
}
