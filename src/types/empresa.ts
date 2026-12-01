export interface Horario {
  dias: string;
  /** Formato HH:MM */
  abre: string;
  cierra: string;
  /** Días en inglés para schema.org (Monday, Tuesday…). */
  diasSchema: string[];
}

export interface Local {
  slug: string;
  nombre: string;
  /** "Casa central" o "Sucursal" */
  rol: string;
  direccion: string;
  localidad: string;
  codigoPostal: string;
  provincia: string;
  lat: number;
  lng: number;
  mapsUrl: string;
  horarios: Horario[];
  /** Ruta dentro de /public, o null hasta tener la foto del frente. */
  foto: string | null;
}

export interface Empresa {
  nombre: string;
  nombreLegal: string;
  descripcionCorta: string;
  sitioUrl: string;
  anioInicio: number | null;
  /** Texto redondeado para comunicar el surtido, p. ej. "+250". */
  cantidadProductos: string;
  email: string;
  whatsapp: { numero: string; mostrar: string; mensaje: string };
  telefono: { e164: string; mostrar: string };
  redes: { instagram: string | null; facebook: string | null };
}
