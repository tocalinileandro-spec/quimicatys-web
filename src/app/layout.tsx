import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { BarraAviso } from "@/components/layout/BarraAviso";
import { EstiloGlobal } from "@/components/layout/EstiloGlobal";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { DatosEstructurados } from "@/components/seo/DatosEstructurados";
import { WhatsAppFlotante } from "@/components/whatsapp/WhatsAppFlotante";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Quimicatys · Distribuidora mayorista de artículos de limpieza en Zona Oeste",
    template: "%s | Quimicatys",
  },
  description:
    "Mayorista de productos de limpieza en Zona Oeste del GBA: líquidos a granel de fabricación propia, artículos de limpieza y bazar. Locales en Merlo y General Rodríguez.",
  applicationName: "Quimicatys",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Quimicatys",
  },
};

export const viewport: Viewport = {
  themeColor: "#023C58",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${bricolage.variable} ${atkinson.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <EstiloGlobal />
        <a
          href="#contenido"
          className="sr-only z-[60] rounded-lg bg-azul px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido
        </a>
        <BarraAviso />
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFlotante />
        <DatosEstructurados />
        <MetaPixel />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
