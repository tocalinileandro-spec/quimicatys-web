"use client";

import { trackWhatsAppClick } from "@/lib/tracking";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFlotante() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick("flotante")}
      aria-label="WhatsApp: hacer un pedido mayorista (se abre en una ventana nueva)"
      className="fixed bottom-4 right-4 z-50 inline-flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-celeste px-3.5 text-white shadow-[0_14px_30px_-10px_rgba(2,60,88,0.65)] ring-4 ring-white transition-colors hover:bg-azul sm:bottom-6 sm:right-6 sm:px-5"
    >
      <WhatsAppIcon className="size-7 shrink-0" />
      <span className="hidden text-[1.1875rem] font-bold sm:inline">WhatsApp</span>
    </a>
  );
}
