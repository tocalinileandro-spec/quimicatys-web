import Link from "next/link";
import type { Conteos } from "@/lib/catalogo";
import { claveSub } from "@/lib/claves";
import type { Categoria } from "@/types/catalogo";

export type Seleccion = { categoria?: string; subcategoria?: string };

const item = (actual: boolean) =>
  `flex items-center justify-between gap-3 rounded-lg px-3 transition-colors ${
    actual ? "bg-azul text-white" : "text-azul hover:bg-bruma-suave"
  }`;

const cuenta = (actual: boolean) =>
  `shrink-0 text-[0.84rem] font-bold tabular-nums ${actual ? "text-celeste-claro" : "text-tinta-suave"}`;

/** Árbol de categorías y subcategorías con la cantidad de productos de cada una. */
export function ArbolCategorias({
  categorias,
  conteos,
  activa,
  expandirTodas = false,
}: {
  categorias: Categoria[];
  conteos: Conteos;
  activa: Seleccion;
  /** true: muestra todas las subcategorías; false: solo las de la categoría activa. */
  expandirTodas?: boolean;
}) {
  const enTodo = !activa.categoria;

  return (
    <ul className="space-y-0.5">
      <li>
        <Link href="/catalogo" aria-current={enTodo ? "page" : undefined} className={`${item(enTodo)} py-2 font-bold`}>
          Todo el catálogo
        </Link>
      </li>
      {categorias.map((c) => {
        const enCategoria = c.slug === activa.categoria;
        const actual = enCategoria && !activa.subcategoria;
        return (
          <li key={c.slug}>
            <Link
              href={`/catalogo/${c.slug}`}
              aria-current={actual ? "page" : undefined}
              className={`${item(actual)} py-2 font-bold leading-snug`}
            >
              {c.nombre}
              <span className={cuenta(actual)}>{conteos.categorias[c.slug] ?? 0}</span>
            </Link>
            {(expandirTodas || enCategoria) && (
              <ul className="my-1 ml-4 space-y-0.5 border-l-2 border-bruma pl-2">
                {c.subcategorias.map((s) => {
                  const subActual = enCategoria && s.slug === activa.subcategoria;
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/catalogo/${c.slug}/${s.slug}`}
                        aria-current={subActual ? "page" : undefined}
                        className={`${item(subActual)} py-1.5 text-[0.94rem] ${subActual ? "font-bold" : ""}`}
                      >
                        {s.nombre}
                        <span className={cuenta(subActual)}>{conteos.subcategorias[claveSub(c.slug, s.slug)] ?? 0}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
