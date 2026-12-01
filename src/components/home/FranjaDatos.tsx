import { Icono } from "@/components/Icono";
import { contenido, t } from "@/lib/contenido";

export function FranjaDatos() {
  const items = contenido.inicio.datos.items;

  return (
    <section aria-label="Quimicatys en datos" className="bg-azul-hondo text-white">
      <ul className={`mx-auto grid max-w-(--ancho-maximo) grid-cols-2 gap-px bg-white/10 ${items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {items.map((d) => (
          <li key={d.valor + d.detalle} className="flex flex-col items-center bg-azul-hondo px-4 py-8 text-center sm:py-10">
            <Icono nombre={d.icono} className="size-8 text-celeste-claro" />
            <p className="mt-3 font-titulos text-xl font-bold leading-tight tracking-tight sm:text-2xl">{t(d.valor)}</p>
            <p className="mt-1 text-[0.92rem] text-white/70">{t(d.detalle)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
