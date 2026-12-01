import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA4_ID;

/**
 * Google Analytics 4. No se carga nada hasta configurar NEXT_PUBLIC_GA4_ID.
 * Las navegaciones internas las mide la "medición mejorada" de GA4
 * (cambios de historial), que viene activada por defecto.
 */
export function GoogleAnalytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
