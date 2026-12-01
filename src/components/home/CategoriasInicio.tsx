import Link from "next/link";
import { ImagenProducto } from "@/components/catalogo/ImagenProducto";
import { Contenedor } from "@/components/layout/Contenedor";
import { EncabezadoSeccion } from "@/components/layout/EncabezadoSeccion";
import { getCategorias, getPortadasDeCategorias } from "@/lib/catalogo";
import { contenido, t } from "@/lib/contenido";

export async function CategoriasInicio() {
  const c = contenido.inicio.categorias;
  const [categorias, portadas] = await Promise.all([getCategorias(), getPortadasDeCategorias()]);

  return (
    <section aria-labelledby="titulo-categorias" className="bg-bruma py-(--espacio-seccion)">
      <Contenedor>
        <EncabezadoSeccion
          id="titulo-categorias"
          antetitulo={t(c.rotulo)}
          titulo={t(c.titulo)}
          descripcion={t(c.descripcion)}
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categorias.map((cat) => {
            const portada = portadas[cat.slug];
            return (
              <li key={cat.slug}>
                <Link
                  href={`/catalogo/${cat.slug}`}
                  className="group flex h-full flex-col items-center rounded-(--radio-tarjeta) bg-white p-4 text-center ring-1 ring-linea transition hover:-translate-y-0.5 hover:shadow-(--sombra-tarjeta) hover:ring-celeste-claro sm:p-5"
                >
                  <span className="relative block aspect-square w-full max-w-40">
                    {portada && (
                      <span className="absolute inset-2">
                        <ImagenProducto producto={portada} sizes="(min-width: 1024px) 160px, 40vw" />
                      </span>
                    )}
                  </span>
                  <span className="mt-3 flex flex-1 items-center font-titulos text-[1.02rem] font-bold leading-tight tracking-tight text-azul sm:text-lg">
                    {cat.nombre}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 text-center">
          <Link
            href="/catalogo"
            className="inline-flex min-h-14 items-center gap-2 rounded-(--radio-boton) bg-azul px-7 text-[1.1875rem] font-bold text-white transition-colors hover:bg-azul-hondo"
          >
            {t(c.boton)}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Contenedor>
    </section>
  );
}
