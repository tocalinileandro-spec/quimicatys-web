import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CabeceraPagina } from "@/components/layout/CabeceraPagina";
import { CatalogoCierre } from "@/components/catalogo/CatalogoCierre";
import { CatalogoLayout } from "@/components/catalogo/CatalogoLayout";
import { ProductGrid } from "@/components/catalogo/ProductGrid";
import { getCategorias, getProductos, getSubcategoria } from "@/lib/catalogo";
import { metadataPagina } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const categorias = await getCategorias();
  return categorias.flatMap((c) => c.subcategorias.map((s) => ({ categoria: c.slug, subcategoria: s.slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/catalogo/[categoria]/[subcategoria]">): Promise<Metadata> {
  const { categoria: catSlug, subcategoria: subSlug } = await params;
  const datos = await getSubcategoria(catSlug, subSlug);
  if (!datos) return {};
  const productos = await getProductos({ categoria: catSlug, subcategoria: subSlug });
  const muestra = productos.slice(0, 4).map((p) => p.nombre).join(", ");
  return metadataPagina({
    titulo: `${datos.subcategoria.nombre} por mayor · ${datos.categoria.nombre}`,
    descripcion: `${productos.length} productos de ${datos.subcategoria.nombre.toLowerCase()} para comercios: ${muestra} y más. Mayorista en Zona Oeste, precios por WhatsApp.`,
    ruta: `/catalogo/${catSlug}/${subSlug}`,
  });
}

const enlaceVecino = "block rounded-(--radio-tarjeta) p-4 ring-1 ring-linea transition-colors hover:bg-bruma-suave";

export default async function PaginaSubcategoria({ params }: PageProps<"/catalogo/[categoria]/[subcategoria]">) {
  const { categoria: catSlug, subcategoria: subSlug } = await params;
  const datos = await getSubcategoria(catSlug, subSlug);
  if (!datos) notFound();
  const { categoria, subcategoria } = datos;

  const [categorias, productos] = await Promise.all([
    getCategorias(),
    getProductos({ categoria: catSlug, subcategoria: subSlug }),
  ]);

  const posicion = categoria.subcategorias.findIndex((s) => s.slug === subSlug);
  const anterior = categoria.subcategorias[posicion - 1];
  const siguiente = categoria.subcategorias[posicion + 1];

  return (
    <>
      <CabeceraPagina
        migas={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Catálogo", href: "/catalogo" },
          { nombre: categoria.nombre, href: `/catalogo/${categoria.slug}` },
          { nombre: subcategoria.nombre, href: `/catalogo/${categoria.slug}/${subcategoria.slug}` },
        ]}
        titulo={subcategoria.nombre}
        descripcion={`${categoria.nombre}: ${categoria.resumen.charAt(0).toLowerCase()}${categoria.resumen.slice(1)}. Consultá precios y disponibilidad por WhatsApp.`}
        total={productos.length}
      />

      <CatalogoLayout activa={{ categoria: categoria.slug, subcategoria: subcategoria.slug }}>
        <h2 className="sr-only">Productos de {subcategoria.nombre}</h2>
        <ProductGrid productos={productos} />

        <nav aria-label="Otras subcategorías" className="mt-10 grid gap-3 border-t border-bruma pt-8 sm:grid-cols-2">
          {anterior ? (
            <Link href={`/catalogo/${categoria.slug}/${anterior.slug}`} className={enlaceVecino}>
              <span className="block text-[0.8rem] font-bold uppercase tracking-[0.14em] text-tinta-suave">← Anterior</span>
              <span className="mt-1 block font-titulos text-xl font-bold tracking-tight text-azul">{anterior.nombre}</span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          <Link
            href={siguiente ? `/catalogo/${categoria.slug}/${siguiente.slug}` : `/catalogo/${categoria.slug}`}
            className={`${enlaceVecino} text-right`}
          >
            <span className="block text-[0.8rem] font-bold uppercase tracking-[0.14em] text-tinta-suave">
              {siguiente ? "Siguiente →" : "Ver toda la categoría"}
            </span>
            <span className="mt-1 block font-titulos text-xl font-bold tracking-tight text-azul">
              {siguiente ? siguiente.nombre : categoria.nombre}
            </span>
          </Link>
        </nav>
      </CatalogoLayout>

      <CatalogoCierre categorias={categorias} actual={categoria.slug} />
    </>
  );
}
