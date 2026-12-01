declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Conversión principal del sitio: clic en cualquier botón de WhatsApp.
 * - Meta Pixel: evento estándar "Contact" (optimizable desde Meta Ads).
 * - GA4: evento "whatsapp_click" (marcarlo como evento clave en GA4).
 * `ubicacion` indica qué botón se tocó (hero, flotante, catálogo…).
 */
export function trackWhatsAppClick(ubicacion: string) {
  window.fbq?.("track", "Contact", { content_name: "whatsapp", ubicacion });
  window.gtag?.("event", "whatsapp_click", { ubicacion });
}
