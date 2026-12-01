import { Contenedor } from "@/components/layout/Contenedor";
import { Migas, type Miga } from "./Migas";

export function CabeceraPagina({
  migas,
  titulo,
  descripcion,
  total,
  children,
}: {
  migas: Miga[];
  titulo: string;
  descripcion: string;
  total?: number;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-bruma bg-bruma-suave">
      <Contenedor className="pb-7 pt-5 sm:pb-9 sm:pt-7">
        <Migas items={migas} />
        <div className="mt-5 flex flex-col gap-3 sm:mt-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <h1 className="font-titulos text-titulo font-extrabold text-azul">{titulo}</h1>
            <p className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed text-tinta-suave sm:text-lg">{descripcion}</p>
          </div>
          {total !== undefined && (
            <p className="shrink-0 text-[0.95rem] font-bold tabular-nums text-azul">{total} productos</p>
          )}
        </div>
        {children}
      </Contenedor>
    </section>
  );
}
