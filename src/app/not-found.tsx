import Link from "next/link";
import { Contenedor } from "@/components/layout/Contenedor";

export default function NoEncontrado() {
  return (
    <Contenedor className="py-24 sm:py-32">
      <p className="text-[0.8rem] font-bold uppercase tracking-[0.14em] text-tinta-suave">Error 404</p>
      <h1 className="mt-4 font-titulos text-titulo font-extrabold text-azul">Esta página no existe</h1>
      <p className="mt-4 max-w-md text-lg text-tinta-suave">
        Puede que el enlace esté mal escrito o que el producto haya cambiado de lugar en el catálogo.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/catalogo" className="inline-flex min-h-12 items-center rounded-(--radio-boton) bg-azul px-5 font-bold text-white hover:bg-azul-hondo">
          Ir al catálogo
        </Link>
        <Link href="/" className="inline-flex min-h-12 items-center rounded-(--radio-boton) border-2 border-azul px-5 font-bold text-azul hover:bg-bruma-suave">
          Volver al inicio
        </Link>
      </div>
    </Contenedor>
  );
}
