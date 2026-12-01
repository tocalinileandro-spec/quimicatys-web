export interface Subcategoria {
  slug: string;
  nombre: string;
}

export interface Categoria {
  slug: string;
  nombre: string;
  resumen: string;
  descripcion: string;
  /** Slug del producto que representa a la categoría en el Inicio. */
  portada: string | null;
  subcategorias: Subcategoria[];
}

/** Forma del envase que se dibuja cuando el producto todavía no tiene foto. */
export type TipoEnvase = "bidon" | "botella" | "pote" | "frasco";

export interface Producto {
  id: string;
  slug: string;
  nombre: string;
  categoria: string;
  subcategoria: string;
  descripcion: string;
  /** Formas de venta, p. ej. ["Unidad", "Bulto x 12"] o ["A granel por litro"]. */
  presentacion: string[];
  variantes: { etiqueta: string; valores: string[] } | null;
  /** Ruta dentro de /public, o null si todavía no hay foto. */
  imagen: string | null;
  /** Color del líquido para la ilustración de reemplazo. */
  color: string | null;
  envase: TipoEnvase | null;
  disponible: boolean;
  nota: string | null;
  /** Posición en la góndola del Inicio; null si no se destaca. */
  destacado: number | null;
  orden: number;
}
