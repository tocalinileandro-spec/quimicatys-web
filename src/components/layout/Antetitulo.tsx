/** Rótulo corto sobre un título de sección. */
export function Antetitulo({
  children,
  claro = false,
  className = "",
}: {
  children: React.ReactNode;
  claro?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[0.8rem] font-bold uppercase tracking-[0.14em] ${
        claro ? "text-celeste-claro" : "text-azul"
      } ${className}`}
    >
      <span aria-hidden="true" className="h-[3px] w-6 rounded-full bg-celeste" />
      {children}
    </p>
  );
}
