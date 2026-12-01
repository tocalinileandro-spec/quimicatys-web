import type { Metadata } from "next";
import { empresa } from "@/lib/empresa";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || empresa.sitioUrl).replace(/\/$/, "");

/** Metadatos de una página, con canónica y Open Graph completos. */
export function metadataPagina({
  titulo,
  descripcion,
  ruta,
  tituloAbsoluto = false,
}: {
  titulo: string;
  descripcion: string;
  ruta: string;
  tituloAbsoluto?: boolean;
}): Metadata {
  // El sitio se publica con barra final (trailingSlash) en Hostinger.
  const canonica = ruta === "/" ? "/" : `${ruta.replace(/\/$/, "")}/`;
  return {
    title: tituloAbsoluto ? { absolute: titulo } : titulo,
    description: descripcion,
    alternates: { canonical: canonica },
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: empresa.nombre,
      title: titulo,
      description: descripcion,
      url: canonica,
    },
  };
}
