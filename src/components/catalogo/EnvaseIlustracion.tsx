import type { TipoEnvase } from "@/types/catalogo";

/**
 * Envase dibujado, teñido con el color del líquido. Ocupa el lugar de la foto
 * hasta que haya fotos reales de los productos a granel.
 */
export function EnvaseIlustracion({
  tipo,
  color,
  titulo,
  className = "",
}: {
  tipo: TipoEnvase;
  color: string;
  /** Si se omite, la ilustración es decorativa. */
  titulo?: string;
  className?: string;
}) {
  const accesible = titulo ? { role: "img", "aria-label": titulo } : { "aria-hidden": true };
  const trazo = { stroke: "#023C58", strokeOpacity: 0.22, strokeWidth: 1.5 };

  return (
    <svg viewBox="0 0 120 160" className={className} preserveAspectRatio="xMidYMax meet" {...accesible}>
      <ellipse cx="60" cy="156" rx="40" ry="3.5" fill="#023C58" fillOpacity="0.08" />

      {tipo === "bidon" && (
        <>
          <path d="M64 38V22a8 8 0 0 1 8-8h14a8 8 0 0 1 8 8v24" fill="none" stroke="#023C58" strokeOpacity="0.22" strokeWidth="7" strokeLinecap="round" />
          <path d="M64 38V22a8 8 0 0 1 8-8h14a8 8 0 0 1 8 8v24" fill="none" stroke={color} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M20 58c0-12 6-20 18-20h46c10 0 16 8 16 20v86a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10Z" fill={color} {...trazo} />
          <rect x="30" y="24" width="24" height="16" rx="3" fill="#023C58" />
          <rect x="29" y="82" width="62" height="46" rx="5" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="60" cy="100" r="9" fill="#0B9ADE" />
          <rect x="44" y="114" width="32" height="4" rx="2" fill="#023C58" fillOpacity="0.35" />
          <rect x="27" y="56" width="6" height="84" rx="3" fill="#FFFFFF" fillOpacity="0.3" />
        </>
      )}

      {tipo === "botella" && (
        <>
          <path d="M50 26h20v14c8 4 12 10 12 20v84a10 10 0 0 1-10 10H48a10 10 0 0 1-10-10V60c0-10 4-16 12-20Z" fill={color} {...trazo} />
          <rect x="48" y="12" width="24" height="16" rx="3" fill="#023C58" />
          <rect x="44" y="84" width="32" height="44" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="60" cy="101" r="7" fill="#0B9ADE" />
          <rect x="50" y="113" width="20" height="3.5" rx="1.75" fill="#023C58" fillOpacity="0.35" />
          <rect x="44" y="58" width="5" height="80" rx="2.5" fill="#FFFFFF" fillOpacity="0.3" />
        </>
      )}

      {tipo === "pote" && (
        <>
          <rect x="24" y="58" width="72" height="96" rx="8" fill={color} {...trazo} />
          <rect x="20" y="44" width="80" height="18" rx="4" fill="#023C58" />
          <rect x="34" y="84" width="52" height="44" rx="5" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="60" cy="101" r="8" fill="#0B9ADE" />
          <rect x="46" y="114" width="28" height="3.5" rx="1.75" fill="#023C58" fillOpacity="0.35" />
        </>
      )}

      {tipo === "frasco" && (
        <>
          <path d="M52 62h16v8c6 2 10 6 10 12v62a10 10 0 0 1-10 10H52a10 10 0 0 1-10-10V82c0-6 4-10 10-12Z" fill={color} {...trazo} />
          <rect x="49" y="46" width="22" height="18" rx="3" fill="#023C58" />
          <rect x="47" y="98" width="26" height="34" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="60" cy="111" r="6" fill="#0B9ADE" />
        </>
      )}
    </svg>
  );
}
