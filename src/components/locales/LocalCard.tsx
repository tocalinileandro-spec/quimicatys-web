import Image from "next/image";
import { formatearHora } from "@/lib/empresa";
import type { Local } from "@/types/empresa";

function FotoLocal({ local }: { local: Local }) {
  if (local.foto) {
    return (
      <div className="relative aspect-[16/9] bg-bruma">
        <Image src={local.foto} alt={`Local de Química TyS en ${local.nombre}`} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
      </div>
    );
  }

  // Hasta tener la foto del frente: bloque de marca con el nombre de la localidad.
  return (
    <div aria-hidden="true" className="relative flex aspect-[16/9] items-end overflow-hidden bg-azul p-6">
      <Image src="/brand/logo-tys.png" alt="" width={260} height={260} className="absolute -right-12 -top-14 size-56 opacity-20 sm:size-64" />
      <div className="relative">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-celeste-claro">Local</p>
        <p className="font-titulos text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{local.nombre}</p>
      </div>
    </div>
  );
}

export function LocalCard({ local, nivelTitulo = 3 }: { local: Local; nivelTitulo?: 2 | 3 }) {
  const Titulo = nivelTitulo === 2 ? "h2" : "h3";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-(--radio-tarjeta) bg-white ring-1 ring-linea">
      <FotoLocal local={local} />
      <div className="flex flex-1 flex-col p-6">
        {/* Sin foto, el bloque de marca ya muestra el nombre: el título queda solo para lectores de pantalla. */}
        <Titulo className={local.foto ? "font-titulos text-2xl font-bold tracking-tight text-azul" : "sr-only"}>
          {local.nombre}
        </Titulo>
        <p className={`text-[0.8rem] font-bold uppercase tracking-[0.14em] text-celeste ${local.foto ? "order-first mb-1" : "mb-1"}`}>
          {local.rol}
        </p>
        <address className={`not-italic text-lg font-bold text-tinta ${local.foto ? "mt-1" : ""}`}>
          {local.direccion}, {local.localidad}
        </address>

        <table className="mt-5 w-full text-[0.98rem]">
          <caption className="sr-only">Horarios de atención en {local.nombre}</caption>
          <tbody>
            {local.horarios.map((h) => (
              <tr key={h.dias} className="border-t border-bruma">
                <th scope="row" className="py-2.5 text-left font-normal text-tinta-suave">
                  {h.dias}
                </th>
                <td className="py-2.5 text-right font-bold tabular-nums text-tinta">
                  {formatearHora(h.abre)} a {formatearHora(h.cierra)} h
                </td>
              </tr>
            ))}
            <tr className="border-y border-bruma">
              <th scope="row" className="py-2.5 text-left font-normal text-tinta-suave">
                Domingos
              </th>
              <td className="py-2.5 text-right text-tinta-suave">Cerrado</td>
            </tr>
          </tbody>
        </table>

        <a
          href={local.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-2 self-start pt-6 font-bold text-azul underline decoration-celeste decoration-2 underline-offset-[6px] hover:decoration-azul"
        >
          Cómo llegar
          <span className="sr-only"> a {local.nombre} en Google Maps (se abre en una ventana nueva)</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
