export function Contenedor({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-(--ancho-maximo) px-5 sm:px-8 ${className}`}>{children}</div>;
}
