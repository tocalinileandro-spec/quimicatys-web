"use client";

import contenido from "@/data/contenido.json";
import { trackWhatsAppClick } from "@/lib/tracking";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const estilos = {
  primario:
    "inline-flex min-h-14 items-center justify-center gap-3 rounded-(--radio-boton) bg-celeste px-6 text-[1.1875rem] font-bold text-white shadow-[0_12px_24px_-14px_rgba(2,60,88,0.7)] transition-colors hover:bg-azul",
  sobreOscuro:
    "inline-flex min-h-14 items-center justify-center gap-3 rounded-(--radio-boton) bg-celeste px-7 text-[1.1875rem] font-bold text-white transition-colors hover:bg-white hover:text-azul",
  compacto:
    "inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-azul px-4 text-[0.92rem] font-bold text-white transition-colors hover:bg-azul-hondo",
  enlace: "inline-flex items-center gap-2 font-bold underline-offset-4 hover:underline",
} as const;

const iconos = {
  primario: "size-6",
  sobreOscuro: "size-6",
  compacto: "size-[1.15rem]",
  enlace: "size-5",
} as const;

/**
 * Botón de WhatsApp reutilizado en todo el sitio. Siempre abre el mismo enlace
 * (mismo número y mensaje) y registra la conversión con la ubicación del clic.
 */
export function WhatsAppButton({
  ubicacion,
  variante = "primario",
  children = contenido.general.botonWhatsApp,
  className = "",
}: {
  ubicacion: string;
  variante?: keyof typeof estilos;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(ubicacion)}
      className={`${estilos[variante]} ${className}`}
    >
      <WhatsAppIcon className={`shrink-0 ${iconos[variante]}`} />
      <span>{children}</span>
      <span className="sr-only"> (se abre WhatsApp en una ventana nueva)</span>
    </a>
  );
}
