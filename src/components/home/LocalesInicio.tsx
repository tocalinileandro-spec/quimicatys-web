import { Contenedor } from "@/components/layout/Contenedor";
import { EncabezadoSeccion } from "@/components/layout/EncabezadoSeccion";
import { LocalCard } from "@/components/locales/LocalCard";
import { contenido, t } from "@/lib/contenido";
import { locales } from "@/lib/empresa";

export function LocalesInicio() {
  const c = contenido.inicio.sucursales;

  return (
    <section id="sucursales" aria-labelledby="titulo-locales" className="scroll-mt-20 bg-white py-(--espacio-seccion)">
      <Contenedor>
        <EncabezadoSeccion id="titulo-locales" antetitulo={t(c.rotulo)} titulo={t(c.titulo)} descripcion={t(c.descripcion)} />
        <ul className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
          {locales.map((local) => (
            <li key={local.slug}>
              <LocalCard local={local} />
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}
