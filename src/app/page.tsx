import { AccesosDestacados } from "@/components/home/AccesosDestacados";
import { CategoriasInicio } from "@/components/home/CategoriasInicio";
import { CierreWhatsApp } from "@/components/home/CierreWhatsApp";
import { ComoComprarInicio } from "@/components/home/ComoComprarInicio";
import { FranjaDatos } from "@/components/home/FranjaDatos";
import { Hero } from "@/components/home/Hero";
import { LocalesInicio } from "@/components/home/LocalesInicio";
import { Mision } from "@/components/home/Mision";
import { PorQueElegirnos } from "@/components/home/PorQueElegirnos";
import { QuienesSomos } from "@/components/home/QuienesSomos";
import { contenido, t } from "@/lib/contenido";
import { metadataPagina } from "@/lib/seo";

export const metadata = metadataPagina({
  titulo: t(contenido.inicio.seo.titulo),
  descripcion: t(contenido.inicio.seo.descripcion),
  ruta: "/",
  tituloAbsoluto: true,
});

export default function Inicio() {
  return (
    <>
      <Hero />
      <AccesosDestacados />
      <FranjaDatos />
      <QuienesSomos />
      <CategoriasInicio />
      <ComoComprarInicio />
      <PorQueElegirnos />
      <Mision />
      <LocalesInicio />
      <CierreWhatsApp />
    </>
  );
}
