import "./About.css"

// El camino: experiencia profesional → análisis → programación → desarrollo
const path = [
  {
    title: "Experiencia profesional",
    detail:
      "Atención al cliente en BBVA y soporte técnico para Claro en VN Global BPO.",
  },
  {
    title: "Análisis",
    detail:
      "Como Gestor en Tiempo Real (GTR) monitoreo KPIs, analizo información y elaboro reportes para tomar decisiones.",
    isCurrentRole: true,
  },
  {
    title: "Programación",
    detail:
      "Diplomatura Full Stack y Tecnicatura Universitaria en Programación (UTN).",
  },
  {
    title: "Desarrollo",
    detail: "Ahora quiero construir las herramientas que antes usaba.",
  },
]

function About() {
  return (
    <section className="section" id="sobre-mi">
      <div className="container">
        <h2 className="section-title">Sobre mí</h2>
        <div className="about-summary">
          <p>
            Tengo más de cinco años de experiencia en operaciones, soporte
            técnico y análisis de indicadores. Actualmente trabajo como Gestor
            en Tiempo Real (GTR) y curso la Tecnicatura Universitaria en
            Programación (UTN).
          </p>
          <p>
            Busco desarrollarme como Software Developer o Data Analyst,
            combinando mi experiencia operativa con conocimientos de desarrollo
            Full Stack, bases de datos y análisis de datos.
          </p>
        </div>
        <ol className="timeline">
          {path.map((step) => (
            <li
              key={step.title}
              className={step.isCurrentRole ? "timeline-step is-current" : "timeline-step"}
            >
              <h3>{step.title}</h3>
              {step.isCurrentRole && <p className="timeline-badge">Mi rol actual</p>}
              <p className="timeline-detail">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default About
