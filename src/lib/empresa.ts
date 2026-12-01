import empresaData from "@/data/empresa.json";
import localesData from "@/data/locales.json";
import type { Empresa, Local } from "@/types/empresa";

export const empresa = empresaData as Empresa;
export const locales = localesData as Local[];

/** "09:00" → "9:00" */
export function formatearHora(hora: string): string {
  return hora.replace(/^0/, "");
}
