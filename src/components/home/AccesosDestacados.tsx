import Image from "next/image";
import Link from "next/link";
import { Contenedor } from "@/components/layout/Contenedor";
import { EncabezadoSeccion } from "@/components/layout/EncabezadoSeccion";
import { contenido, t } from "@/lib/contenido";

export function AccesosDestacados() {
  const c = contenido.inicio.accesos;

  return (
    <section aria-labelledby="titulo-accesos" className="bg-white py-(--espacio-seccion)">
      <Contenedor>
        <EncabezadoSeccion id="titulo-accesos" antetitulo={t(c.rotulo)} titulo={t(c.titulo)} />
        <ul className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-3">
          {c.items.map((a) => (
            <li key={a.titulo + a.href}>
              <Link href={a.href} className="group relative block aspect-[4/3] overflow-hidden rounded-(--radio-tarjeta) bg-azul md:aspect-[4/5]">
                <Image
                  src={a.imagen}
                  alt={a.alt}
                  fill
                  sizes="(min-width: 768px) 370px, 100vw"
                  className="zoom-foto object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-azul from-10% via-azul/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-titulos text-2xl font-bold leading-tight tracking-tight">{t(a.titulo)}</h3>
                  <p className="mt-2 leading-snug text-white/85">{t(a.texto)}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-bold text-celeste-claro">
                    {t(a.accion)}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}
