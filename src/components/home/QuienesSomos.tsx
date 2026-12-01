import { Contenedor } from "@/components/layout/Contenedor";
import { EncabezadoSeccion } from "@/components/layout/EncabezadoSeccion";
import { contenido, t } from "@/lib/contenido";

export function QuienesSomos() {
  const c = contenido.inicio.quienesSomos;

  return (
    <section aria-labelledby="titulo-quienes" className="bg-white py-(--espacio-seccion)">
      <Contenedor>
        <EncabezadoSeccion id="titulo-quienes" antetitulo={t(c.rotulo)} titulo={t(c.titulo)} />
        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-lg leading-relaxed text-tinta-suave sm:text-xl">
          {c.parrafos.map((p) => (
            <p key={p}>{t(p)}</p>
          ))}
        </div>
        {c.puntos.length > 0 && (
          <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.puntos.map((p) => (
              <li
                key={p}
                className="flex items-center justify-center gap-2.5 rounded-(--radio-boton) bg-bruma-suave px-4 py-3.5 text-center font-bold leading-snug text-azul"
              >
                <svg viewBox="0 0 20 20" className="size-5 shrink-0 text-celeste" aria-hidden="true">
                  <circle cx="10" cy="10" r="10" fill="currentColor" />
                  <path d="M5.5 10.5l3 3 6-6.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t(p)}
              </li>
            ))}
          </ul>
        )}
      </Contenedor>
    </section>
  );
}
