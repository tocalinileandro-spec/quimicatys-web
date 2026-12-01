import { empresa } from "@/lib/empresa";

/**
 * Único enlace de WhatsApp del sitio: mismo número y mismo mensaje en todos
 * los botones. No generar variantes por producto ni por página.
 */
export const WHATSAPP_MENSAJE = empresa.whatsapp.mensaje;
export const WHATSAPP_URL = `https://wa.me/${empresa.whatsapp.numero}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`;
