export interface Project {
  name: string
  description: string
  stack: string[]
  github: string
  demo?: string // opcional: solo si tiene demo online
}

export const projects: Project[] = [
  {
    name: "Ingarq",
    description:
      "Sitio web full stack de un estudio de ingeniería y arquitectura, en producción, con formulario de contacto conectado a su propio backend.",
    stack: ["React", "Node.js", "MongoDB", "JavaScript"],
    github: "https://github.com/Gaston-Reynoso/ingarq",
    demo: "https://ingarq.com.ar/",
  },
  {
    name: "App Final UTN",
    description:
      "Aplicación CRUD full stack con búsqueda en tiempo real por nombre de producto. Frontend en React conectado a un backend REST en Node.js.",
    stack: ["React", "Node.js", "TypeScript", "MongoDB"],
    github: "https://github.com/Gaston-Reynoso/app-utn-final",
  },
  {
    name: "API Biblioteca Digital",
    description:
      "API REST con CRUD completo para administrar una biblioteca digital. Arquitectura MVC por capas y validaciones con Mongoose.",
    stack: ["Node.js", "Express", "TypeScript", "MongoDB"],
    github: "https://github.com/Gaston-Reynoso/API-RESTful-Biblioteca-Digital",
  },
  {
    name: "Cocinando Tu Receta",
    description:
      "App frontend para crear y gestionar recetas personalizadas, con persistencia local en el navegador.",
    stack: ["React", "CSS3", "Vite", "LocalStorage"],
    github: "https://github.com/Gaston-Reynoso/Cocinando-Tu-Receta",
    demo: "https://cocinando-tu-receta-three.vercel.app/",
  },
]