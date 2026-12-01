import type { Metadata } from "next";
import { Suspense } from "react";
import { Buscador } from "@/components/catalogo/Buscador";
import { CatalogoCierre } from "@/components/catalogo/CatalogoCierre";
import { CatalogoLayout } from "@/components/catalogo/CatalogoLayout";
import { CabeceraPagina } from "@/components/layout/CabeceraPagina";
import { getCategorias, getProductos } from "@/lib/catalogo";
import { contenido, t } from "@/lib/contenido";
import { metadataPagina } from "@/lib/seo";

const c = contenido.catalogo.buscador;

export const metadata: Metadata = {
  ...metadataPagina({
    titulo: t(c.titulo),
    descripcion: t(c.descripcion),
    ruta: "/catalogo/buscar",
  }),
  robots: { index: false, follow: true },
};

export default async function Buscar() {
  const [categorias, productos] = await Promise.all([getCategorias(), getProductos()]);

  return (
    <>
      <CabeceraPagina
        migas={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Catálogo", href: "/catalogo" },
          { nombre: "Buscar", href: "/catalogo/buscar" },
        ]}
        titulo={t(c.titulo)}
        descripcion={t(c.descripcion)}
      />
      <CatalogoLayout activa={{}}>
        <Suspense>
          <Buscador productos={productos} categorias={categorias} />
        </Suspense>
      </CatalogoLayout>
      <CatalogoCierre categorias={categorias} />
    </>
  );
}
