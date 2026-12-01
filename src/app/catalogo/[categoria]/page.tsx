import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CabeceraPagina } from "@/components/layout/CabeceraPagina";
import { CatalogoCierre } from "@/components/catalogo/CatalogoCierre";
import { CatalogoLayout } from "@/components/catalogo/CatalogoLayout";
import { ProductGrid } from "@/components/catalogo/ProductGrid";
import { getCategoria, getCategorias, getProductos } from "@/lib/catalogo";
import { metadataPagina } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const categorias = await getCategorias();
  return categorias.map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/catalogo/[categoria]">): Promise<Metadata> {
  const { categoria: slug } = await params;
  const categoria = await getCategoria(slug);
  if (!categoria) return {};
  const productos = await getProductos({ categoria: slug });
  return metadataPagina({
    titulo: `${categoria.nombre} por mayor`,
    descripcion: `${categoria.descripcion} ${productos.length} productos para comercios de Zona Oeste. Precios por WhatsApp.`,
    ruta: `/catalogo/${categoria.slug}`,
  });
}

export default async function PaginaCategoria({ params }: PageProps<"/catalogo/[categoria]">) {
  const { categoria: slug } = await params;
  const categoria = await getCategoria(slug);
  if (!categoria) notFound();

  const [categorias, productos] = await Promise.all([getCategorias(), getProductos({ categoria: slug })]);
  const grupos = categoria.subcategorias
    .map((s) => ({ subcategoria: s, productos: productos.filter((p) => p.subcategoria === s.slug) }))
    .filter((g) => g.productos.length > 0);

  return (
    <>
      <CabeceraPagina
        migas={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Catálogo", href: "/catalogo" },
          { nombre: categoria.nombre, href: `/catalogo/${categoria.slug}` },
        ]}
        titulo={categoria.nombre}
        descripcion={categoria.descripcion}
        total={productos.length}
      />

      <CatalogoLayout activa={{ categoria: categoria.slug }}>
        {grupos.map(({ subcategoria, productos: delGrupo }, i) => (
          <section
            key={subcategoria.slug}
            aria-labelledby={`titulo-${subcategoria.slug}`}
            className={i > 0 ? "mt-10 border-t border-bruma pt-8 sm:mt-12 sm:pt-10" : ""}
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <div className="flex items-baseline gap-2.5">
                <h2 id={`titulo-${subcategoria.slug}`} className="font-titulos text-[1.6rem] font-bold leading-tight tracking-tight text-azul sm:text-3xl">
                  {subcategoria.nombre}
                </h2>
                <span className="text-[0.92rem] font-bold tabular-nums text-tinta-suave">{delGrupo.length}</span>
              </div>
              <Link
                href={`/catalogo/${categoria.slug}/${subcategoria.slug}`}
                className="text-[0.95rem] font-bold text-azul underline decoration-celeste decoration-2 underline-offset-[6px] hover:decoration-azul"
              >
                Ver solo esta subcategoría
              </Link>
            </div>
            <ProductGrid productos={delGrupo} />
          </section>
        ))}
      </CatalogoLayout>

      <CatalogoCierre categorias={categorias} actual={categoria.slug} />
    </>
  );
}
