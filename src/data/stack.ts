export interface StackGroup {
  title: string
  items: string[]
}

export const stack: StackGroup[] = [
  {
    title: "Desarrollo",
    items: ["React", "JavaScript", "TypeScript", "Node.js", "Express", "Python", "Java", "POO", "UML"],
  },
  {
    title: "Bases de datos",
    items: ["SQL Server", "MongoDB"],
  },
  {
    title: "Herramientas",
    items: ["Git", "GitHub", "Docker", "Power BI", "VS Code"],
  },
  {
    title: "Frontend base",
    items: ["HTML5", "CSS3", "Vite"],
  },
]
