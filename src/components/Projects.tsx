import { useLanguage } from "../i18n/language"
import "./Projects.css"
import { projects } from "../data/projects"

function Projects() {
  const { lang } = useLanguage()

  return (
    <section className="section" id="proyectos">
      <div className="container">
        <h2 className="section-title">{lang === "es" ? "Proyectos" : "Projects"}</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description[lang]}</p>
              <ul className="tags project-stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects