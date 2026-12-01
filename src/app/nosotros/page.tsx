import Image from "next/image";
import { CierreWhatsApp } from "@/components/home/CierreWhatsApp";
import { Mision } from "@/components/home/Mision";
import { PorQueElegirnos } from "@/components/home/PorQueElegirnos";
import { CabeceraPagina } from "@/components/layout/CabeceraPagina";
import { Contenedor } from "@/components/layout/Contenedor";
import { EncabezadoSeccion } from "@/components/layout/EncabezadoSeccion";
import { SucursalesConMapa } from "@/components/locales/SucursalesConMapa";
import { contenido, t } from "@/lib/contenido";
import { metadataPagina } from "@/lib/seo";

const c = contenido.nosotros;

export const metadata = metadataPagina({
  titulo: t(c.seo.titulo),
  descripcion: t(c.seo.descripcion),
  ruta: "/nosotros",
});

export default function Nosotros() {
  return (
    <>
      <CabeceraPagina
        migas={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Nosotros", href: "/nosotros" },
        ]}
        titulo={t(c.cabecera.titulo)}
        descripcion={t(c.cabecera.descripcion)}
      />

      <section aria-labelledby="titulo-historia" className="bg-white py-(--espacio-seccion)">
        <Contenedor>
          <EncabezadoSeccion id="titulo-historia" antetitulo={t(c.intro.rotulo)} titulo={t(c.intro.titulo)} />
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-lg leading-relaxed text-tinta-suave">
            {c.intro.parrafos.map((p) => (
              <p key={p}>{t(p)}</p>
            ))}
          </div>

          {c.fotos.length > 0 && (
            <ul className={`mt-12 grid gap-4 sm:gap-5 ${c.fotos.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
              {c.fotos.map((f) => (
                <li key={f.imagen + f.titulo}>
                  <figure>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-(--radio-tarjeta) bg-bruma">
                      <Image src={f.imagen} alt={f.alt} fill sizes="(min-width: 768px) 370px, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-3 text-center">
                      <span className="block font-titulos text-lg font-bold text-azul">{t(f.titulo)}</span>
                      <span className="block text-[0.92rem] text-tinta-suave">{t(f.detalle)}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </Contenedor>
      </section>

      <Mision />

      <section aria-labelledby="titulo-rumbo" className="bg-white py-(--espacio-seccion)">
        <Contenedor>
          <EncabezadoSeccion id="titulo-rumbo" antetitulo={t(c.rumbo.rotulo)} titulo={t(c.rumbo.titulo)} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {c.rumbo.items.map((r) => (
              <li key={r.titulo} className="flex flex-col items-center rounded-(--radio-tarjeta) bg-bruma-suave p-7 text-center">
                <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-celeste" />
                <h3 className="mt-5 font-titulos text-xl font-bold leading-tight tracking-tight text-azul">{t(r.titulo)}</h3>
                <p className="mt-2 leading-relaxed text-tinta-suave">{t(r.texto)}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      <PorQueElegirnos />

      <section id="sucursales" aria-labelledby="titulo-sucursales" className="bg-white py-(--espacio-seccion)">
        <Contenedor>
          <EncabezadoSeccion id="titulo-sucursales" antetitulo={t(c.sucursales.rotulo)} titulo={t(c.sucursales.titulo)} />
          <div className="mt-10">
            <SucursalesConMapa />
          </div>
        </Contenedor>
      </section>

      <CierreWhatsApp ubicacion="nosotros_cierre" />
    </>
  );
}
