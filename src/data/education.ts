export interface Study {
  title: string
  institution: string
  period: string
  status?: string // por ejemplo: año en curso
  detail?: string
}

export const studies: Study[] = [
  {
    title: "Tecnicatura Universitaria en Programación",
    institution: "Universidad Tecnológica Nacional (UTN)",
    period: "marzo 2025 – marzo 2027",
    status: "2.° año, en curso",
    detail: "Organización Empresarial: Scrum y Kanban usando Jira.",
  },
  {
    title: "Diplomatura en Programación Web Full Stack",
    institution: "Centro de e-Learning UTN FRBA",
    period: "julio 2024 – julio 2025",
  },
  {
    title: "Fundamentos de la Programación",
    institution: "Espacio Instrumenta",
    period: "septiembre – diciembre 2023",
  },
]

export const courses: string[] = [
  "Programación Web Front-End (UTN)",
  "Backend con Node.js (UTN)",
  "Power BI Inicial (UTN, 90 hs.)",
  "Excel Intermedio (UTN, 45 hs.)",
]
