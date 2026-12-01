import { Icono } from "@/components/Icono";
import { Contenedor } from "@/components/layout/Contenedor";
import { contenido, t } from "@/lib/contenido";

export function VentajasCatalogo() {
  const ventajas = contenido.catalogo.ventajas;

  return (
    <section aria-label="Cómo trabajamos" className="border-b border-bruma bg-white">
      <Contenedor>
        <ul className="grid divide-y divide-bruma sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {ventajas.map((v) => (
            <li key={v.titulo} className="flex items-center gap-3.5 py-4 sm:px-6 sm:py-6 sm:first:pl-0 sm:last:pr-0">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-bruma-suave text-celeste">
                <Icono nombre={v.icono} className="size-6" />
              </span>
              <div>
                <p className="font-bold leading-tight text-azul">{t(v.titulo)}</p>
                <p className="mt-0.5 text-[0.9rem] leading-snug text-tinta-suave">{t(v.detalle)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}
