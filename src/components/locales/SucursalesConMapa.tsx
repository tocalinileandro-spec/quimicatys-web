import { locales } from "@/lib/empresa";
import { LocalCard } from "./LocalCard";

/** Los dos locales con su ficha y el mapa de Google Maps debajo. */
export function SucursalesConMapa({ nivelTitulo = 3 }: { nivelTitulo?: 2 | 3 }) {
  return (
    <ul className="grid gap-8 lg:grid-cols-2 lg:gap-6">
      {locales.map((local) => (
        <li key={local.slug} className="flex flex-col gap-4">
          <LocalCard local={local} nivelTitulo={nivelTitulo} />
          <div className="aspect-[16/10] overflow-hidden rounded-(--radio-tarjeta) bg-bruma ring-1 ring-linea">
            <iframe
              title={`Mapa de ubicación del local de ${local.nombre}, ${local.direccion}`}
              src={`https://maps.google.com/maps?q=${local.lat},${local.lng}&z=16&hl=es&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
