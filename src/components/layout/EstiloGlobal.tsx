import { estilo } from "@/lib/contenido";

const color = (valor: string, respaldo: string) => (/^#[0-9a-fA-F]{3,8}$/.test(valor) ? valor : respaldo);
const numero = (valor: number, respaldo: number, min: number, max: number) =>
  Number.isFinite(valor) ? Math.min(max, Math.max(min, valor)) : respaldo;

/** Vuelca estilo.json en variables CSS que usan los colores, tamaños y espacios del sitio. */
export function EstiloGlobal() {
  const { colores: c, tipografia: tip, espacios: esp, efectos } = estilo;

  const css = `:root{
--color-celeste:${color(c.celeste, "#0B9ADE")};
--color-azul:${color(c.azul, "#023C58")};
--color-azul-hondo:${color(c.azulHondo, "#01324A")};
--color-celeste-claro:${color(c.celesteClaro, "#8ED3F4")};
--color-bruma:${color(c.bruma, "#D0E5EF")};
--color-bruma-suave:${color(c.brumaSuave, "#EAF3F7")};
--color-tinta:${color(c.tinta, "#16232C")};
--color-tinta-suave:${color(c.tintaSuave, "#475C69")};
--color-linea:${color(c.linea, "#C5DCE7")};
--text-display:clamp(${numero(tip.tituloPortadaMin, 2.55, 1, 6)}rem,7.2vw,${numero(tip.tituloPortadaMax, 4.3, 1.5, 8)}rem);
--text-titulo:clamp(${numero(tip.tituloSeccionMin, 1.95, 1, 5)}rem,4.8vw,${numero(tip.tituloSeccionMax, 3.1, 1.2, 6)}rem);
--texto-base:${numero(tip.textoBase, 17, 12, 24)}px;
--espacio-seccion:${numero(esp.seccionCelular, 64, 0, 200)}px;
--ancho-maximo:${numero(esp.anchoMaximo, 1152, 720, 1800)}px;
--radio-tarjeta:${numero(esp.radioTarjetas, 16, 0, 60)}px;
--radio-boton:${numero(esp.radioBotones, 12, 0, 60)}px;
--sombra-tarjeta:${efectos.sombraTarjetas ? "0 18px 36px -24px rgba(2,60,88,.55)" : "none"};
}
@media (min-width:640px){:root{--espacio-seccion:${numero(esp.seccionEscritorio, 80, 0, 240)}px}}
${efectos.fotosZoomAlPasar ? "" : ".zoom-foto{transform:none!important}"}`;

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
