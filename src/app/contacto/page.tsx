import { CabeceraPagina } from "@/components/layout/CabeceraPagina";
import { Contenedor } from "@/components/layout/Contenedor";
import { SucursalesConMapa } from "@/components/locales/SucursalesConMapa";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { WhatsAppIcon } from "@/components/whatsapp/WhatsAppIcon";
import { contenido, t } from "@/lib/contenido";
import { empresa } from "@/lib/empresa";
import { metadataPagina } from "@/lib/seo";

const c = contenido.contacto;

export const metadata = metadataPagina({
  titulo: t(c.seo.titulo),
  descripcion: t(c.seo.descripcion),
  ruta: "/contacto",
});

type Canal = { etiqueta: string; valor: string; href: string; externo: boolean; icono: React.ReactNode };

export default function Contacto() {
  const canales: Canal[] = [
    {
      etiqueta: "Teléfono",
      valor: empresa.telefono.mostrar,
      href: `tel:${empresa.telefono.e164}`,
      externo: false,
      icono: <path d="M5 3.5h3.5l1.5 4.5-2.2 1.4a11 11 0 0 0 6.8 6.8l1.4-2.2 4.5 1.5V19a1.5 1.5 0 0 1-1.5 1.5A16.5 16.5 0 0 1 3.5 5 1.5 1.5 0 0 1 5 3.5Z" />,
    },
    ...(empresa.email
      ? [
          {
            etiqueta: "Email",
            valor: empresa.email,
            href: `mailto:${empresa.email}`,
            externo: false,
            icono: <path d="M3 5.5h18v13H3Z M3 6l9 7 9-7" />,
          },
        ]
      : []),
    ...(empresa.redes.instagram
      ? [
          {
            etiqueta: "Instagram",
            valor: "@quimicatys",
            href: empresa.redes.instagram,
            externo: true,
            icono: <path d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Z M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z M17 7h.01" />,
          },
        ]
      : []),
    ...(empresa.redes.facebook
      ? [
          {
            etiqueta: "Facebook",
            valor: empresa.nombreLegal,
            href: empresa.redes.facebook,
            externo: true,
            icono: <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5Z" />,
          },
        ]
      : []),
  ];

  return (
    <>
      <CabeceraPagina
        migas={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Contacto", href: "/contacto" },
        ]}
        titulo={t(c.cabecera.titulo)}
        descripcion={t(c.cabecera.descripcion)}
      />

      <section aria-labelledby="titulo-canales" className="bg-white py-(--espacio-seccion)">
        <Contenedor className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          <div className="relative overflow-hidden rounded-(--radio-tarjeta) bg-azul p-7 text-white sm:p-10">
            <WhatsAppIcon className="absolute -bottom-10 -right-10 size-56 text-white/[0.06]" />
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.14em] text-celeste-claro">{t(c.whatsapp.rotulo)}</p>
            <h2 id="titulo-canales" className="mt-3 font-titulos text-titulo font-extrabold">
              {t(c.whatsapp.titulo)}
            </h2>
            <p className="mt-2 font-titulos text-3xl font-bold tabular-nums tracking-tight text-celeste-claro sm:text-4xl">
              {empresa.whatsapp.mostrar}
            </p>
            <p className="relative mt-5 max-w-md text-lg leading-relaxed text-white/80">{t(c.whatsapp.texto)}</p>
            <WhatsAppButton ubicacion="contacto" variante="sobreOscuro" className="relative mt-8 w-full sm:w-auto" />
          </div>

          <div className="rounded-(--radio-tarjeta) p-2 ring-1 ring-linea sm:p-4">
            <h2 className="px-4 pt-4 text-[0.8rem] font-bold uppercase tracking-[0.14em] text-tinta-suave">{t(c.otrosCanales)}</h2>
            <ul className="mt-2 divide-y divide-bruma">
              {canales.map((canal) => (
                <li key={canal.etiqueta}>
                  <a
                    href={canal.href}
                    {...(canal.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-(--radio-boton) px-4 py-4 transition-colors hover:bg-bruma-suave"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-(--radio-tarjeta) bg-bruma-suave text-celeste group-hover:bg-white">
                      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {canal.icono}
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.9rem] text-tinta-suave">{canal.etiqueta}</span>
                      <span className="block break-words font-bold text-azul">{canal.valor}</span>
                    </span>
                    {canal.externo && <span className="sr-only"> (se abre en una ventana nueva)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Contenedor>
      </section>

      <section aria-labelledby="titulo-locales-contacto" className="bg-bruma py-(--espacio-seccion)">
        <Contenedor>
          <h2 id="titulo-locales-contacto" className="text-center font-titulos text-titulo font-extrabold text-azul">
            {t(c.locales.titulo)}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-tinta-suave">{t(c.locales.descripcion)}</p>
          <div className="mt-10">
            <SucursalesConMapa />
          </div>
        </Contenedor>
      </section>
    </>
  );
}
