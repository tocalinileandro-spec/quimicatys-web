import { empresa, locales } from "@/lib/empresa";
import { SITE_URL } from "@/lib/seo";

/** JSON-LD: la organización y sus dos locales como comercios mayoristas. */
export function DatosEstructurados() {
  const organizacionId = `${SITE_URL}/#organizacion`;
  const logo = `${SITE_URL}/brand/logo-tys.png`;
  const sameAs = [empresa.redes.instagram, empresa.redes.facebook].filter(Boolean);

  const datos = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizacionId,
        name: empresa.nombre,
        alternateName: empresa.nombreLegal,
        url: SITE_URL,
        logo,
        description: empresa.descripcionCorta,
        email: empresa.email,
        sameAs,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: empresa.telefono.e164,
          contactType: "sales",
          areaServed: "AR",
          availableLanguage: "es",
        },
      },
      ...locales.map((local) => ({
        "@type": "WholesaleStore",
        "@id": `${SITE_URL}/#local-${local.slug}`,
        name: `${empresa.nombre} ${local.nombre}`,
        description: `Fábrica de productos de limpieza y distribuidora mayorista de artículos de limpieza y bazar en ${local.localidad}, Zona Oeste del Gran Buenos Aires (${local.rol.toLowerCase()}).`,
        email: empresa.email,
        url: SITE_URL,
        image: local.foto ? `${SITE_URL}${local.foto}` : logo,
        telephone: empresa.telefono.e164,
        address: {
          "@type": "PostalAddress",
          streetAddress: local.direccion,
          addressLocality: local.localidad,
          postalCode: local.codigoPostal,
          addressRegion: local.provincia,
          addressCountry: "AR",
        },
        geo: { "@type": "GeoCoordinates", latitude: local.lat, longitude: local.lng },
        hasMap: local.mapsUrl,
        openingHoursSpecification: local.horarios.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.diasSchema,
          opens: h.abre,
          closes: h.cierra,
        })),
        areaServed: { "@type": "AdministrativeArea", name: "Zona Oeste del Gran Buenos Aires" },
        parentOrganization: { "@id": organizacionId },
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
    />
  );
}
