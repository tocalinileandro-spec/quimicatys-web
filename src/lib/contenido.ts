/**
 * Textos y estilo editables del sitio. Se modifican desde el editor local
 * (scripts/editor) o directamente en src/data/contenido.json y estilo.json.
 */
import contenidoData from "@/data/contenido.json";
import estiloData from "@/data/estilo.json";
import { empresa } from "@/lib/empresa";

export const contenido = contenidoData;
export const estilo = estiloData;

/** Reemplaza los comodines de los textos editables: {productos} y {whatsapp}. */
export function t(texto: string): string {
  return texto.replaceAll("{productos}", empresa.cantidadProductos).replaceAll("{whatsapp}", empresa.whatsapp.mostrar);
}
