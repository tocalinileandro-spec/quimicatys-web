import Link from "next/link";
import { CierreWhatsApp } from "@/components/home/CierreWhatsApp";
import { Icono } from "@/components/Icono";
import { Antetitulo } from "@/components/layout/Antetitulo";
import { CabeceraPagina } from "@/components/layout/CabeceraPagina";
import { Contenedor } from "@/components/layout/Contenedor";
import { EncabezadoSeccion } from "@/components/layout/EncabezadoSeccion";
import { PreguntasFrecuentes } from "@/components/layout/PreguntasFrecuentes";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { contenido, t } from "@/lib/contenido";
import { metadataPagina } from "@/lib/seo";

const c = contenido.comoComprar;

export const metadata = metadataPagina({
  titulo: t(c.seo.titulo),
  descripcion: t(c.seo.descripcion),
  ruta: "/como-comprar",
});

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <svg viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 text-celeste" aria-hidden="true">
        <circle cx="10" cy="10" r="10" fill="currentColor" />
        <path d="M5.5 10.5l3 3 6-6.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

export default function ComoComprar() {
  return (
    <>
      <CabeceraPagina
        migas={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Cómo comprar", href: "/como-comprar" },
        ]}
        titulo={t(c.cabecera.titulo)}
        descripcion={t(c.cabecera.descripcion)}
      />

      <section aria-labelledby="titulo-pasos" className="bg-white py-(--espacio-seccion)">
        <Contenedor>
          <EncabezadoSeccion id="titulo-pasos" antetitulo={t(c.pasos.rotulo)} titulo={t(c.pasos.titulo)} />
          <ol className="mx-auto mt-10 max-w-4xl space-y-5">
            {c.pasos.items.map((paso, i) => (
              <li key={paso.titulo + i} className="grid gap-5 rounded-(--radio-tarjeta) bg-bruma-suave p-6 sm:grid-cols-[4.5rem_1fr] sm:p-8">
                <span
                  aria-hidden="true"
                  className="grid size-14 place-items-center rounded-full bg-azul font-titulos text-2xl font-extrabold text-white"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-titulos text-2xl font-bold tracking-tight text-azul">
                    <span className="sr-only">Paso {i + 1}: </span>
                    {t(paso.titulo)}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-tinta-suave">{t(paso.texto)}</p>
                  {paso.puntos.length > 0 && (
                    <ul className="mt-4 space-y-2 text-tinta">
                      {paso.puntos.map((p) => (
                        <Check key={p}>{t(p)}</Check>
                      ))}
                    </ul>
                  )}
                  {i === 0 && (
                    <Link
                      href="/catalogo"
                      className="mt-6 inline-flex items-center gap-2 font-bold text-azul underline decoration-celeste decoration-2 underline-offset-[6px] hover:decoration-azul"
                    >
                      {t(c.pasos.enlaceCatalogo)}
                    </Link>
                  )}
                  {i === 1 && (
                    <div className="mt-6">
                      <WhatsAppButton ubicacion="como_comprar_paso" />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Contenedor>
      </section>

      <section aria-labelledby="titulo-condiciones" className="bg-bruma py-(--espacio-seccion)">
        <Contenedor>
          <EncabezadoSeccion id="titulo-condiciones" antetitulo={t(c.condiciones.rotulo)} titulo={t(c.condiciones.titulo)} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.condiciones.items.map((item) => (
              <li key={item.titulo} className="flex flex-col items-center rounded-(--radio-tarjeta) bg-white p-6 text-center ring-1 ring-linea">
                <span className="grid size-12 place-items-center rounded-(--radio-tarjeta) bg-bruma-suave text-celeste">
                  <Icono nombre={item.icono} className="size-6" />
                </span>
                <h3 className="mt-4 font-titulos text-xl font-bold leading-tight tracking-tight text-azul">{t(item.titulo)}</h3>
                <p className="mt-2 leading-relaxed text-tinta-suave">{t(item.texto)}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      <section aria-labelledby="titulo-preguntas" className="bg-white py-(--espacio-seccion)">
        <Contenedor className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
          <div>
            <Antetitulo>{t(c.preguntas.rotulo)}</Antetitulo>
            <h2 id="titulo-preguntas" className="mt-4 font-titulos text-titulo font-extrabold text-azul">
              {t(c.preguntas.titulo)}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-tinta-suave">{t(c.preguntas.descripcion)}</p>
          </div>
          <PreguntasFrecuentes
            preguntas={c.preguntas.items.map((p) => ({ pregunta: t(p.pregunta), respuesta: t(p.respuesta) }))}
          />
        </Contenedor>
      </section>

      <CierreWhatsApp ubicacion="como_comprar_cierre" mostrarComoComprar={false} />
    </>
  );
}
