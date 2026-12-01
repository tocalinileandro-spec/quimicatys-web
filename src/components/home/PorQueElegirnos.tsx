import { Icono } from "@/components/Icono";
import { Contenedor } from "@/components/layout/Contenedor";
import { EncabezadoSeccion } from "@/components/layout/EncabezadoSeccion";
import { contenido, t } from "@/lib/contenido";

export function PorQueElegirnos() {
  const c = contenido.inicio.porQue;

  return (
    <section aria-labelledby="titulo-elegirnos" className="bg-bruma-suave py-(--espacio-seccion)">
      <Contenedor>
        <EncabezadoSeccion id="titulo-elegirnos" antetitulo={t(c.rotulo)} titulo={t(c.titulo)} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {c.items.map((m) => (
            <li key={m.titulo} className="flex flex-col items-center rounded-(--radio-tarjeta) bg-white p-7 text-center ring-1 ring-linea">
              <span className="grid size-14 place-items-center rounded-full bg-bruma-suave text-celeste">
                <Icono nombre={m.icono} className="size-7" />
              </span>
              <h3 className="mt-4 font-titulos text-xl font-bold leading-tight tracking-tight text-azul">{t(m.titulo)}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-tinta-suave">{t(m.texto)}</p>
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}
