import Link from "next/link";
import { Contenedor } from "@/components/layout/Contenedor";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { contenido, t } from "@/lib/contenido";
import { empresa } from "@/lib/empresa";

export function CierreWhatsApp({
  ubicacion = "inicio_cierre",
  mostrarComoComprar = true,
}: {
  ubicacion?: string;
  mostrarComoComprar?: boolean;
}) {
  const c = contenido.inicio.cierre;

  return (
    <section aria-labelledby="titulo-cierre" className="bg-azul text-white">
      <Contenedor className="py-16 text-center sm:py-20">
        <h2 id="titulo-cierre" className="mx-auto max-w-3xl font-titulos text-titulo font-extrabold">
          {t(c.titulo)}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{t(c.texto)}</p>
        <div className="mt-8 flex justify-center">
          <WhatsAppButton ubicacion={ubicacion} variante="sobreOscuro" className="w-full sm:w-auto" />
        </div>
        <p className="mt-5 text-[0.95rem] text-white/70">
          {empresa.whatsapp.mostrar}
          {mostrarComoComprar && (
            <>
              {" · "}
              <Link href="/como-comprar" className="font-bold text-celeste-claro underline-offset-4 hover:underline">
                Cómo comprar
              </Link>
            </>
          )}
        </p>
      </Contenedor>
    </section>
  );
}
