import type { MetadataRoute } from "next";
import { getCategorias } from "@/lib/catalogo";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categorias = await getCategorias();
  const ahora = new Date();
  const url = (ruta: string) => `${SITE_URL}${ruta === "/" ? "/" : `${ruta}/`}`;

  const fijas = [
    { ruta: "/", prioridad: 1 },
    { ruta: "/catalogo", prioridad: 0.9 },
    { ruta: "/como-comprar", prioridad: 0.6 },
    { ruta: "/nosotros", prioridad: 0.6 },
    { ruta: "/contacto", prioridad: 0.7 },
  ];

  return [
    ...fijas.map((f) => ({ url: url(f.ruta), lastModified: ahora, priority: f.prioridad })),
    ...categorias.flatMap((c) => [
      { url: url(`/catalogo/${c.slug}`), lastModified: ahora, priority: 0.8 },
      ...c.subcategorias.map((s) => ({ url: url(`/catalogo/${c.slug}/${s.slug}`), lastModified: ahora, priority: 0.7 })),
    ]),
  ];
}
