/** Íconos de trazo usados en las secciones editables. El nombre se elige desde el editor. */
const TRAZOS: Record<string, React.ReactNode> = {
  fabrica: <path d="M3 20V9l5 3V9l5 3V5h8v15Z M7 16h2 M12 16h2 M17 16h2" />,
  productos: <path d="M3.5 8 12 4l8.5 4-8.5 4Z M3.5 12l8.5 4 8.5-4 M3.5 16l8.5 4 8.5-4" />,
  stock: <path d="M3.5 8 12 4l8.5 4-8.5 4Z M3.5 12l8.5 4 8.5-4 M3.5 16l8.5 4 8.5-4" />,
  ubicacion: <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  mayorista: <path d="M3.5 9.5 12 4l8.5 5.5V20h-17Z M9 20v-6h6v6" />,
  calidad: <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6Z M9 12l2 2 4-4" />,
  precio: <path d="M3.5 12.5V4h8.5l9 9-8.5 8.5Z M8 8.5h.01" />,
  rotacion: <path d="M20 12a8 8 0 1 1-2.35-5.65 M20 4v4.5h-4.5" />,
  volumen: <path d="M5 20v-7 M12 20V5 M19 20v-11" />,
  envio: <path d="M2.5 6.5h11v10h-11Z M13.5 10h4l3.5 3.5v3h-7.5 M6.5 19.5a1.8 1.8 0 1 0 0-.01 M17 19.5a1.8 1.8 0 1 0 0-.01" />,
  chat: <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5Z M8.5 8.5h7 M8.5 11.5h4.5" />,
  caja: <path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5Z M3.5 7.5 12 12l8.5-4.5 M12 12v9" />,
  efectivo: <path d="M2.5 6.5h19v11h-19Z M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z M6 9.5v5 M18 9.5v5" />,
  envase: <path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3Z M7 12h10" />,
};

export function Icono({ nombre, className = "" }: { nombre: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {TRAZOS[nombre] ?? TRAZOS.caja}
    </svg>
  );
}
