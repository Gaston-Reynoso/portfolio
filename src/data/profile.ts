import type { Lang } from "../i18n/language"

// Datos de la tarjeta de código del Hero
export const profile: Record<Lang, { key: string; value: string | string[] }[]> = {
  es: [
    { key: "rol", value: "Software Developer Jr." },
    { key: "stack", value: ["React", "Node.js", "TypeScript", "SQL"] },
    { key: "datos", value: ["Power BI", "SQL Server"] },
    { key: "ubicacion", value: "Córdoba, Argentina" },
    { key: "buscando", value: "mi primera oportunidad" },
  ],
  en: [
    { key: "role", value: "Software Developer Jr." },
    { key: "stack", value: ["React", "Node.js", "TypeScript", "SQL"] },
    { key: "data", value: ["Power BI", "SQL Server"] },
    { key: "location", value: "Córdoba, Argentina" },
    { key: "lookingFor", value: "my first opportunity" },
  ],
}
