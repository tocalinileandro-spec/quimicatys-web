"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { NAVEGACION } from "@/lib/navegacion";

export function MenuMovil() {
  const [abierto, setAbierto] = useState(false);
  // Borde inferior del encabezado: el panel arranca justo debajo.
  const [arriba, setArriba] = useState(64);
  const pathname = usePathname();
  const boton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  function alternar() {
    if (!abierto) {
      const encabezado = boton.current?.closest("header");
      if (encabezado) setArriba(Math.round(encabezado.getBoundingClientRect().bottom));
    }
    setAbierto((v) => !v);
  }

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    document.addEventListener("keydown", alTeclear);
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", alTeclear);
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <div className="lg:hidden">
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls="menu-movil"
        onClick={alternar}
        className="inline-flex size-11 items-center justify-center rounded-lg text-azul transition-colors hover:bg-bruma-suave"
      >
        <span className="sr-only">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
        </svg>
      </button>

      {/* Se dibuja en <body>: dentro del encabezado (con desenfoque de fondo) el panel quedaba con alto cero. */}
      {abierto &&
        createPortal(
          <div
            id="menu-movil"
            ref={panel}
            style={{ top: arriba }}
            className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto border-t border-bruma bg-white lg:hidden"
          >
            <nav aria-label="Menú" className="px-5 pb-12 pt-4">
              <ul className="divide-y divide-bruma border-b border-bruma">
                {NAVEGACION.map((item) => {
                  const activo = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setAbierto(false)}
                        aria-current={activo ? "page" : undefined}
                        className="flex items-center justify-between py-4 font-titulos text-[1.9rem] font-bold tracking-tight text-azul"
                      >
                        {item.label}
                        <span aria-hidden="true" className="text-celeste">
                          →
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-8 text-tinta-suave">Precios y pedidos, directamente por WhatsApp.</p>
              <WhatsAppButton ubicacion="menu_movil" className="mt-4 w-full" />
            </nav>
          </div>,
          document.body,
        )}
    </div>
  );
}
