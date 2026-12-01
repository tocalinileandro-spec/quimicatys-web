import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { contenido, t } from "@/lib/contenido";
import { Contenedor } from "./Contenedor";

export function BarraAviso() {
  const g = contenido.general;

  return (
    <div className="bg-azul-hondo text-[0.85rem] text-white">
      <Contenedor className="flex h-9 items-center justify-center gap-6 sm:justify-between">
        <p className="truncate">
          <span className="font-bold text-celeste-claro">{t(g.barraAviso)}</span>
          {g.barraAvisoDetalle && <span className="hidden md:inline"> · {t(g.barraAvisoDetalle)}</span>}
        </p>
        <span className="hidden shrink-0 sm:block">
          <WhatsAppButton ubicacion="barra_aviso" variante="enlace" className="text-white">
            {t(g.barraAvisoWhatsApp)}
          </WhatsAppButton>
        </span>
      </Contenedor>
    </div>
  );
}
