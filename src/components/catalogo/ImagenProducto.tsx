import Image from "next/image";
import type { Producto } from "@/types/catalogo";
import { EnvaseIlustracion } from "./EnvaseIlustracion";

/** Foto del producto o, si todavía no tiene, el envase ilustrado. Requiere un contenedor `relative` con tamaño. */
export function ImagenProducto({
  producto,
  sizes,
  prioridad = false,
  className = "",
}: {
  producto: Producto;
  sizes: string;
  prioridad?: boolean;
  className?: string;
}) {
  if (producto.imagen) {
    return (
      <Image
        src={producto.imagen}
        alt={producto.nombre}
        fill
        sizes={sizes}
        loading={prioridad ? "eager" : "lazy"}
        fetchPriority={prioridad ? "high" : "auto"}
        className={`object-contain ${className}`}
      />
    );
  }

  return (
    <EnvaseIlustracion
      tipo={producto.envase ?? "bidon"}
      color={producto.color ?? "#8ED3F4"}
      titulo={`${producto.nombre} (ilustración)`}
      className={`absolute inset-0 h-full w-full ${className}`}
    />
  );
}
