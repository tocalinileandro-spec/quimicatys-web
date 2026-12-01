import Image from "next/image";
import Link from "next/link";
import { Contenedor } from "@/components/layout/Contenedor";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { contenido, t } from "@/lib/contenido";

export function Hero() {
  const c = contenido.inicio.portada;

  return (
    <section aria-labelledby="titulo-inicio" className="relative isolate overflow-hidden bg-azul">
      <Image src={c.imagen} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="-z-10 object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-azul/85 lg:bg-transparent lg:bg-linear-to-r lg:from-azul lg:from-35% lg:via-azul/80 lg:to-azul/20"
      />

      <Contenedor className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <p className="text-[0.8rem] font-bold uppercase tracking-[0.16em] text-celeste-claro">{t(c.rotulo)}</p>
          <h1 id="titulo-inicio" className="mt-4 font-titulos text-display font-extrabold text-white">
            {t(c.titulo)} <span className="text-celeste-claro">{t(c.tituloDestacado)}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{t(c.texto)}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton ubicacion="inicio_hero" variante="sobreOscuro" />
            <Link
              href="/catalogo"
              className="inline-flex min-h-14 items-center justify-center rounded-(--radio-boton) border-2 border-white/70 px-6 text-[1.1875rem] font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-azul"
            >
              {t(c.botonCatalogo)}
            </Link>
          </div>
        </div>
      </Contenedor>
    </section>
  );
}
