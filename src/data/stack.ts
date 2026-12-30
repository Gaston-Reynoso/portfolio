import type { Text } from "../i18n/language"

export interface StackGroup {
  title: Text
  items: string[]
}

export const stack: StackGroup[] = [
  {
    title: { es: "Desarrollo", en: "Development" },
    items: ["React", "JavaScript", "TypeScript", "Node.js", "Express", "Python", "Java", "C#", "POO", "UML"],
  },
  {
    title: { es: "Bases de datos", en: "Databases" },
    items: ["SQL Server", "MongoDB", "MySQL"],
  },
  {
    title: { es: "Herramientas", en: "Tools" },
    items: ["Git", "GitHub", "Docker", "Jira", "Power BI", "VS Code", "NetBeans"],
  },
  {
    title: { es: "Frontend base", en: "Frontend basics" },
    items: ["HTML5", "CSS3", "Vite"],
  },
]
