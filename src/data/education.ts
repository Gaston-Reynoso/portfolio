import type { Text } from "../i18n/language"

export interface Study {
  title: Text
  institution: string
  period: Text
  status?: Text // por ejemplo: año en curso
  detail?: Text
}

export const studies: Study[] = [
  {
    title: { es: "Tecnicatura Universitaria en Programación", en: "University Technical Degree in Programming" },
    institution: "Universidad Tecnológica Nacional (UTN)",
    period: { es: "marzo 2025 – marzo 2027", en: "March 2025 – March 2027" },
    status: { es: "2.° año, en curso", en: "2nd year, in progress" },
    
  },
  {
    title: { es: "Diplomatura en Programación Web Full Stack", en: "Full Stack Web Programming Diploma" },
    institution: "Centro de e-Learning UTN FRBA",
    period: { es: "julio 2024 – julio 2025", en: "July 2024 – July 2025" },
  },
  {
    title: { es: "Fundamentos de la Programación", en: "Programming Fundamentals" },
    institution: "Espacio Instrumenta",
    period: { es: "septiembre – diciembre 2023", en: "September – December 2023" },
  },
]

export const courses: Text[] = [
  { es: "Programación Web Front-End (UTN)", en: "Front-End Web Programming (UTN)" },
  { es: "Backend con Node.js (UTN)", en: "Backend with Node.js (UTN)" },
  { es: "Power BI Inicial (UTN, 90 hs.)", en: "Introductory Power BI (UTN, 90 hours)" },
  { es: "Excel Intermedio (UTN, 45 hs.)", en: "Intermediate Excel (UTN, 45 hours)" },
  {
    es: "Inmersión Inteligencia Artificial en la Práctica (Daxus Latam, 8 hs.)",
    en: "Practical Artificial Intelligence Immersion (Daxus Latam, 8 hours)",
  },
  {
    es: "Inmersión especializada en Claude (Daxus Latam, 8 hs.)",
    en: "Claude-focused Immersion (Daxus Latam, 8 hours)",
  },
]
