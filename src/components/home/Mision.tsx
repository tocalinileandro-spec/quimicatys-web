import Image from "next/image";
import { Contenedor } from "@/components/layout/Contenedor";
import { EncabezadoSeccion } from "@/components/layout/EncabezadoSeccion";
import { contenido, t } from "@/lib/contenido";

export function Mision() {
  const c = contenido.inicio.mision;

  return (
    <section aria-labelledby="titulo-mision" className="relative overflow-hidden bg-azul py-16 text-white sm:py-24">
      <Image
        src="/brand/logo-tys.png"
        alt=""
        width={520}
        height={520}
        className="pointer-events-none absolute -right-24 -top-24 size-80 opacity-[0.08] sm:size-[30rem]"
      />
      <Contenedor className="relative">
        <EncabezadoSeccion id="titulo-mision" claro antetitulo={t(c.rotulo)} titulo={t(c.titulo)} className="max-w-4xl" />
        <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed text-white/85 sm:text-xl">{t(c.texto)}</p>
      </Contenedor>
    </section>
  );
}
