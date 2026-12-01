import Image from "next/image";
import Link from "next/link";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { contenido, t } from "@/lib/contenido";
import { Contenedor } from "./Contenedor";
import { MenuMovil } from "./MenuMovil";
import { NavPrincipal } from "./NavPrincipal";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-bruma bg-white/95 backdrop-blur-md">
      <Contenedor className="flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg" aria-label="Quimicatys, ir al inicio">
          <Image
            src="/brand/logo-tys.png"
            alt=""
            width={44}
            height={44}
            loading="eager"
            fetchPriority="high"
            className="size-10 lg:size-11"
          />
          <span className="flex flex-col leading-none">
            <span className="font-sans text-[1.3rem] font-bold tracking-tight text-azul lg:text-[1.45rem]">
              Quimicatys
            </span>
            <span className="mt-1 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-tinta-suave">
              {t(contenido.general.lemaLogo)}
            </span>
          </span>
        </Link>

        <NavPrincipal className="hidden lg:block" />

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/catalogo/buscar"
            className="inline-flex size-11 items-center justify-center gap-2 rounded-lg text-azul transition-colors hover:bg-bruma-suave xl:w-auto xl:px-3"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4.2-4.2" />
            </svg>
            <span className="sr-only xl:not-sr-only xl:text-[0.95rem] xl:font-bold">Buscar</span>
          </Link>
          {/* Entre lg y xl no entra junto al menú: queda el botón flotante. */}
          <span className="hidden sm:block lg:hidden xl:block">
            <WhatsAppButton ubicacion="header" variante="compacto" />
          </span>
          <MenuMovil />
        </div>
      </Contenedor>
    </header>
  );
}
