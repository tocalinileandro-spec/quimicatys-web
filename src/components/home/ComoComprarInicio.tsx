import Link from "next/link";
import { Contenedor } from "@/components/layout/Contenedor";
import { EncabezadoSeccion } from "@/components/layout/EncabezadoSeccion";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { contenido, t } from "@/lib/contenido";

export function ComoComprarInicio() {
  const c = contenido.inicio.comoComprar;

  return (
    <section aria-labelledby="titulo-como-comprar" className="bg-white py-(--espacio-seccion)">
      <Contenedor>
        <EncabezadoSeccion id="titulo-como-comprar" antetitulo={t(c.rotulo)} titulo={t(c.titulo)} />
        <ol className={`mt-10 grid gap-4 md:gap-5 ${c.pasos.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
          {c.pasos.map((p, i) => (
            <li key={p.titulo + i} className="relative min-h-52 overflow-hidden rounded-(--radio-tarjeta) bg-bruma-suave p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 right-3 font-titulos text-[9rem] font-extrabold leading-none text-celeste/20"
              >
                {i + 1}
              </span>
              <h3 className="relative font-titulos text-2xl font-bold tracking-tight text-azul">
                <span className="sr-only">Paso {i + 1}: </span>
                {t(p.titulo)}
              </h3>
              <p className="relative mt-3 max-w-[18rem] leading-relaxed text-tinta-suave">{t(p.texto)}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
          <WhatsAppButton ubicacion="inicio_como_comprar" />
          <Link
            href="/como-comprar"
            className="font-bold text-azul underline decoration-celeste decoration-2 underline-offset-[6px] hover:decoration-azul"
          >
            {t(c.enlace)}
          </Link>
        </div>
      </Contenedor>
    </section>
  );
}
