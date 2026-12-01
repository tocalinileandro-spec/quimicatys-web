/**
 * Capa de acceso al catálogo.
 *
 * Hoy lee los JSON de src/data. Cuando exista una API real, solo cambia el
 * interior de estas funciones (por ejemplo, un fetch): las páginas y los
 * componentes ya las consumen de forma asíncrona y no saben de dónde vienen
 * los datos.
 */
import categoriasData from "@/data/categorias.json";
import productosData from "@/data/productos.json";
import { claveSub } from "@/lib/claves";
import type { Categoria, Producto, Subcategoria } from "@/types/catalogo";

const categorias = categoriasData as unknown as Categoria[];
const productos = [...(productosData as unknown as Producto[])].sort((a, b) => a.orden - b.orden);

export interface Conteos {
  total: number;
  categorias: Record<string, number>;
  /** Clave: claveSub(categoria, subcategoria) */
  subcategorias: Record<string, number>;
}

export async function getCategorias(): Promise<Categoria[]> {
  return categorias;
}

export async function getCategoria(slug: string): Promise<Categoria | null> {
  return categorias.find((c) => c.slug === slug) ?? null;
}

export async function getSubcategoria(
  categoriaSlug: string,
  subSlug: string,
): Promise<{ categoria: Categoria; subcategoria: Subcategoria } | null> {
  const categoria = await getCategoria(categoriaSlug);
  const subcategoria = categoria?.subcategorias.find((s) => s.slug === subSlug);
  return categoria && subcategoria ? { categoria, subcategoria } : null;
}

export async function getProductos(filtro: { categoria?: string; subcategoria?: string } = {}): Promise<Producto[]> {
  return productos.filter(
    (p) =>
      (!filtro.categoria || p.categoria === filtro.categoria) &&
      (!filtro.subcategoria || p.subcategoria === filtro.subcategoria),
  );
}

/** Producto que representa a cada categoría: el indicado en categorias.json o el primero con foto. */
export async function getPortadasDeCategorias(): Promise<Record<string, Producto>> {
  const portadas: Record<string, Producto> = {};
  for (const c of categorias) {
    const portada =
      productos.find((p) => p.slug === c.portada && p.categoria === c.slug) ??
      productos.find((p) => p.categoria === c.slug && p.imagen) ??
      productos.find((p) => p.categoria === c.slug);
    if (portada) portadas[c.slug] = portada;
  }
  return portadas;
}

export async function getConteos(): Promise<Conteos> {
  const conteos: Conteos = { total: productos.length, categorias: {}, subcategorias: {} };
  for (const p of productos) {
    conteos.categorias[p.categoria] = (conteos.categorias[p.categoria] ?? 0) + 1;
    const clave = claveSub(p.categoria, p.subcategoria);
    conteos.subcategorias[clave] = (conteos.subcategorias[clave] ?? 0) + 1;
  }
  return conteos;
}
