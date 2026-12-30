import type { Text } from "../i18n/language"

export interface Project {
  name: string
  description: Text
  stack: string[]
  github: string
  demo?: string // opcional: solo si tiene demo online
}

export const projects: Project[] = [
  {
    name: "Ingarq",
    description: {
      es: "Sitio web full stack de un estudio de ingeniería y arquitectura, en producción, con formulario de contacto conectado a su propio backend.",
      en: "Full stack website for an engineering and architecture studio, live in production, with a contact form connected to its own backend.",
    },
    stack: ["React", "Node.js", "MongoDB", "JavaScript"],
    github: "https://github.com/Gaston-Reynoso/ingarq",
    demo: "https://ingarq.com.ar/",
  },
  {
    name: "App Final UTN",
    description: {
      es: "Aplicación CRUD full stack con búsqueda en tiempo real por nombre de producto. Frontend en React conectado a un backend REST en Node.js.",
      en: "Full stack CRUD application with real-time search by product name. React frontend connected to a Node.js REST backend.",
    },
    stack: ["React", "Node.js", "TypeScript", "MongoDB"],
    github: "https://github.com/Gaston-Reynoso/app-utn-final",
  },
  {
    name: "API Biblioteca Digital",
    description: {
      es: "API REST con CRUD completo para administrar una biblioteca digital. Arquitectura MVC por capas y validaciones con Mongoose.",
      en: "REST API with full CRUD to manage a digital library. Layered MVC architecture and validations with Mongoose.",
    },
    stack: ["Node.js", "Express", "TypeScript", "MongoDB"],
    github: "https://github.com/Gaston-Reynoso/API-RESTful-Biblioteca-Digital",
  },
  {
    name: "Cocinando Tu Receta",
    description: {
      es: "App frontend para crear y gestionar recetas personalizadas, con persistencia local en el navegador.",
      en: "Frontend app to create and manage custom recipes, with local persistence in the browser.",
    },
    stack: ["React", "CSS3", "Vite", "LocalStorage"],
    github: "https://github.com/Gaston-Reynoso/Cocinando-Tu-Receta",
    demo: "https://cocinando-tu-receta-three.vercel.app/",
  },
]