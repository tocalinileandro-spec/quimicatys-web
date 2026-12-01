"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVEGACION } from "@/lib/navegacion";

export function NavPrincipal({ className = "" }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Principal" className={className}>
      <ul className="flex items-center gap-1">
        {NAVEGACION.map((item) => {
          const activo = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={activo ? "page" : undefined}
                className={`whitespace-nowrap rounded-md px-3 py-2 text-[0.98rem] font-bold transition-colors ${
                  activo
                    ? "text-azul underline decoration-celeste decoration-[3px] underline-offset-[12px]"
                    : "text-tinta-suave hover:text-azul"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
