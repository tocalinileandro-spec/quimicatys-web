export type Pregunta = { pregunta: string; respuesta: string };

/** Lista desplegable de preguntas + datos estructurados FAQPage. */
export function PreguntasFrecuentes({ preguntas }: { preguntas: Pregunta[] }) {
  const datos = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((p) => ({
      "@type": "Question",
      name: p.pregunta,
      acceptedAnswer: { "@type": "Answer", text: p.respuesta },
    })),
  };

  return (
    <>
      <ul className="divide-y divide-linea border-y border-linea">
        {preguntas.map((p) => (
          <li key={p.pregunta}>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-titulos text-lg font-bold leading-snug text-azul sm:text-xl [&::-webkit-details-marker]:hidden">
                {p.pregunta}
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-bruma-suave text-celeste transition-transform group-open:rotate-45"
                >
                  <svg viewBox="0 0 12 12" className="size-3">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-3xl pb-6 text-lg leading-relaxed text-tinta-suave">{p.respuesta}</p>
            </details>
          </li>
        ))}
      </ul>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />
    </>
  );
}
