import Link from "next/link";
import { Contenedor } from "@/components/layout/Contenedor";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { contenido, t } from "@/lib/contenido";
import { empresa } from "@/lib/empresa";
import type { Categoria } from "@/types/catalogo";

/** Final del recorrido del catálogo: el paso a WhatsApp y las categorías que siguen. */
export function CatalogoCierre({ categorias, actual }: { categorias: Categoria[]; actual?: string }) {
  const c = contenido.catalogo.cierre;
  const indice = categorias.findIndex((cat) => cat.slug === actual);
  const siguientes =
    indice === -1 ? [] : [1, 2, 3].map((n) => categorias[(indice + n) % categorias.length]).filter((cat) => cat.slug !== actual);

  return (
    <section aria-labelledby="titulo-cierre-catalogo" className="bg-azul text-white">
      <Contenedor
        className={`grid gap-10 py-(--espacio-seccion) lg:items-center lg:gap-16 ${siguientes.length ? "lg:grid-cols-[1.4fr_1fr]" : ""}`}
      >
        <div>
          <h2 id="titulo-cierre-catalogo" className="font-titulos text-titulo font-extrabold">
            {t(c.titulo)}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">{t(c.texto)}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <WhatsAppButton ubicacion="catalogo_cierre" variante="sobreOscuro" className="w-full sm:w-auto" />
            <p className="text-[0.95rem] text-white/70">{empresa.whatsapp.mostrar}</p>
          </div>
        </div>

        {siguientes.length > 0 && (
          <nav aria-label="Seguir recorriendo el catálogo" className="rounded-(--radio-tarjeta) bg-white/[0.06] p-6 ring-1 ring-white/15">
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.14em] text-celeste-claro">Seguí recorriendo</p>
            <ul className="mt-3 divide-y divide-white/15">
              {siguientes.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/catalogo/${cat.slug}`} className="group flex items-center justify-between gap-4 py-3.5">
                    <span>
                      <span className="block font-titulos text-xl font-bold tracking-tight">{cat.nombre}</span>
                      <span className="block text-[0.92rem] text-white/70">{cat.resumen}</span>
                    </span>
                    <span aria-hidden="true" className="text-celeste-claro transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Contenedor>
    </section>
  );
}
