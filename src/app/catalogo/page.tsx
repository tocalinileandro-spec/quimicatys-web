import Link from "next/link";
import { CatalogoCierre } from "@/components/catalogo/CatalogoCierre";
import { CatalogoLayout } from "@/components/catalogo/CatalogoLayout";
import { FormBusqueda } from "@/components/catalogo/FormBusqueda";
import { ProductGrid } from "@/components/catalogo/ProductGrid";
import { VentajasCatalogo } from "@/components/catalogo/VentajasCatalogo";
import { CabeceraPagina } from "@/components/layout/CabeceraPagina";
import { getCategorias, getProductos } from "@/lib/catalogo";
import { contenido, t } from "@/lib/contenido";
import { metadataPagina } from "@/lib/seo";

const c = contenido.catalogo;

export const metadata = metadataPagina({
  titulo: t(c.seo.titulo),
  descripcion: t(c.seo.descripcion),
  ruta: "/catalogo",
});

export default async function Catalogo() {
  const [categorias, productos] = await Promise.all([getCategorias(), getProductos()]);

  return (
    <>
      <CabeceraPagina
        migas={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Catálogo", href: "/catalogo" },
        ]}
        titulo={t(c.cabecera.titulo)}
        descripcion={t(c.cabecera.descripcion)}
      >
        <FormBusqueda className="mt-6" />
      </CabeceraPagina>

      <VentajasCatalogo />

      <CatalogoLayout activa={{}}>
        {categorias.map((cat, i) => (
          <section
            key={cat.slug}
            id={cat.slug}
            aria-labelledby={`titulo-${cat.slug}`}
            className={`scroll-mt-36 lg:scroll-mt-28 ${i > 0 ? "mt-14 border-t-2 border-azul pt-8 sm:mt-16 sm:pt-10" : ""}`}
          >
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <div>
                <h2 id={`titulo-${cat.slug}`} className="font-titulos text-[1.85rem] font-extrabold leading-tight tracking-tight text-azul sm:text-[2.3rem]">
                  {cat.nombre}
                </h2>
                <p className="mt-2 max-w-2xl text-tinta-suave">{cat.descripcion}</p>
              </div>
              <Link
                href={`/catalogo/${cat.slug}`}
                className="text-[0.95rem] font-bold text-azul underline decoration-celeste decoration-2 underline-offset-[6px] hover:decoration-azul"
              >
                Ver categoría
              </Link>
            </div>

            {cat.subcategorias.map((s) => {
              const lista = productos.filter((p) => p.categoria === cat.slug && p.subcategoria === s.slug);
              if (lista.length === 0) return null;
              return (
                <div key={s.slug} className="mt-8">
                  <div className="mb-4 flex items-baseline gap-2.5">
                    <h3 className="font-titulos text-xl font-bold tracking-tight text-azul sm:text-[1.4rem]">{s.nombre}</h3>
                    <span className="text-[0.9rem] font-bold tabular-nums text-tinta-suave">{lista.length}</span>
                  </div>
                  <ProductGrid productos={lista} nivelTitulo={4} />
                </div>
              );
            })}
          </section>
        ))}
      </CatalogoLayout>

      <CatalogoCierre categorias={categorias} />
    </>
  );
}
