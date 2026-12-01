/** Encabezado centrado de sección: rótulo, título y bajada opcional. */
export function EncabezadoSeccion({
  id,
  antetitulo,
  titulo,
  descripcion,
  claro = false,
  className = "",
}: {
  id?: string;
  antetitulo: string;
  titulo: string;
  descripcion?: string;
  claro?: boolean;
  className?: string;
}) {
  const barra = <span aria-hidden="true" className="h-[3px] w-6 rounded-full bg-celeste" />;

  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      <p
        className={`inline-flex items-center gap-3 text-[0.8rem] font-bold uppercase tracking-[0.16em] ${
          claro ? "text-celeste-claro" : "text-azul"
        }`}
      >
        {barra}
        {antetitulo}
        {barra}
      </p>
      <h2 id={id} className={`mt-4 font-titulos text-titulo font-extrabold ${claro ? "text-white" : "text-azul"}`}>
        {titulo}
      </h2>
      {descripcion && (
        <p className={`mt-4 text-lg leading-relaxed ${claro ? "text-white/80" : "text-tinta-suave"}`}>{descripcion}</p>
      )}
    </div>
  );
}
