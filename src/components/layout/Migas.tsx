import Link from "next/link";
import { SITE_URL } from "@/lib/seo";

export type Miga = { nombre: string; href: string };

/** Ruta de navegación visible + datos estructurados BreadcrumbList. */
export function Migas({ items }: { items: Miga[] }) {
  const datos = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.nombre,
      item: `${SITE_URL}${it.href === "/" ? "/" : it.href}`,
    })),
  };

  return (
    <nav aria-label="Ruta de navegación">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.92rem]">
        {items.map((it, i) => {
          const ultimo = i === items.length - 1;
          return (
            <li key={it.href} className="flex items-center gap-2">
              {ultimo ? (
                <span aria-current="page" className="font-bold text-azul">
                  {it.nombre}
                </span>
              ) : (
                <>
                  <Link href={it.href} className="text-tinta-suave underline-offset-4 hover:text-azul hover:underline">
                    {it.nombre}
                  </Link>
                  <span aria-hidden="true" className="text-tinta-suave/60">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
      />
    </nav>
  );
}
