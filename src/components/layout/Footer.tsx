import Image from "next/image";
import Link from "next/link";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { getCategorias } from "@/lib/catalogo";
import { contenido, t } from "@/lib/contenido";
import { empresa, formatearHora, locales } from "@/lib/empresa";
import { NAVEGACION } from "@/lib/navegacion";
import { Contenedor } from "./Contenedor";

function Columna({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[0.8rem] font-bold uppercase tracking-[0.14em] text-celeste-claro">{titulo}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

const enlace = "text-white/85 underline-offset-4 hover:text-white hover:underline";

export async function Footer() {
  const categorias = await getCategorias();

  return (
    <footer className="bg-azul text-white">
      <Contenedor className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/brand/logo-tys.png" alt="" width={48} height={48} className="size-12" />
            <span className="font-sans text-2xl font-bold tracking-tight">Quimicatys</span>
          </div>
          <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-white/80">{empresa.descripcionCorta}</p>
          <p className="mt-5 inline-block rounded-md border border-white/25 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-celeste-claro">
            {t(contenido.general.pieEtiqueta)}
          </p>
        </div>

        <Columna titulo="Catálogo">
          <ul className="space-y-2.5">
            {categorias.map((c) => (
              <li key={c.slug}>
                <Link href={`/catalogo/${c.slug}`} className={enlace}>
                  {c.nombre}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/catalogo" className={enlace}>
                Todo el catálogo
              </Link>
            </li>
          </ul>
        </Columna>

        <Columna titulo="Empresa">
          <ul className="space-y-2.5">
            {NAVEGACION.filter((n) => n.href !== "/catalogo").map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={enlace}>
                  {n.label}
                </Link>
              </li>
            ))}
            {empresa.redes.instagram && (
              <li>
                <a href={empresa.redes.instagram} target="_blank" rel="noopener noreferrer" className={enlace}>
                  Instagram @quimicatys
                </a>
              </li>
            )}
            {empresa.redes.facebook && (
              <li>
                <a href={empresa.redes.facebook} target="_blank" rel="noopener noreferrer" className={enlace}>
                  Facebook
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${empresa.email}`} className={`${enlace} break-all`}>
                {empresa.email}
              </a>
            </li>
          </ul>
        </Columna>

        <Columna titulo="Locales">
          <ul className="space-y-4 text-[0.95rem]">
            {locales.map((l) => (
              <li key={l.slug}>
                <p className="font-bold">
                  {l.nombre} <span className="font-normal text-white/65">· {l.rol}</span>
                </p>
                <p className="text-white/80">{l.direccion}</p>
                <p className="text-white/65 tabular-nums">
                  {l.horarios
                    .map((h) => `${h.dias.startsWith("Lunes") ? "L a V" : "Sáb y fer."} ${formatearHora(h.abre)}–${formatearHora(h.cierra)}`)
                    .join(" · ")}
                </p>
              </li>
            ))}
          </ul>
          <WhatsAppButton ubicacion="footer" variante="enlace" className="mt-5 text-celeste-claro">
            WhatsApp {empresa.whatsapp.mostrar}
          </WhatsAppButton>
        </Columna>
      </Contenedor>

      <div className="border-t border-white/15">
        <Contenedor className="flex flex-col gap-1 pb-24 pt-6 text-sm text-white/65 sm:flex-row sm:justify-between sm:pb-6">
          <p>
            © {new Date().getFullYear()} {empresa.nombre}. {t(contenido.general.pieUbicacion)}
          </p>
          <p>{t(contenido.general.pieLegal)}</p>
        </Contenedor>
      </div>
    </footer>
  );
}
