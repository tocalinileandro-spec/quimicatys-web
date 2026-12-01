import { claveSub } from "@/lib/claves";
import type { Producto } from "@/types/catalogo";
import { ProductCard } from "./ProductCard";

export function ProductGrid({
  productos,
  etiquetas,
  nivelTitulo = 3,
}: {
  productos: Producto[];
  /** Rótulo por claveSub(categoria, subcategoria); si se omite, las fichas no muestran rótulo. */
  etiquetas?: Record<string, string>;
  nivelTitulo?: 2 | 3 | 4;
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
      {productos.map((p) => (
        <li key={p.id}>
          <ProductCard producto={p} etiqueta={etiquetas?.[claveSub(p.categoria, p.subcategoria)]} nivelTitulo={nivelTitulo} />
        </li>
      ))}
    </ul>
  );
}
