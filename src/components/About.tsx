import { useLanguage } from "../i18n/language"
import "./About.css"

// El camino: experiencia profesional → análisis → programación → desarrollo
const texts = {
  es: {
    title: "Sobre mí",
    badge: "Mi rol actual",
    summary: [
      "Tengo más de cinco años de experiencia en operaciones, soporte técnico y análisis de indicadores. Actualmente trabajo como Gestor en Tiempo Real (GTR) y curso la Tecnicatura Universitaria en Programación (UTN).",
      "Busco desarrollarme como Software Developer o Data Analyst, combinando mi experiencia operativa con conocimientos de desarrollo Full Stack, bases de datos y análisis de datos.",
    ],
    path: [
      {
        title: "Experiencia profesional",
        detail: "Atención al cliente en BBVA y soporte técnico para Claro en VN Global BPO.",
      },
      {
        title: "Análisis",
        detail:
          "Como Gestor en Tiempo Real (GTR) monitoreo KPIs, analizo información y elaboro reportes para tomar decisiones.",
        isCurrentRole: true,
      },
      {
        title: "Programación",
        detail: "Diplomatura Full Stack y Tecnicatura Universitaria en Programación (UTN).",
      },
      { title: "Desarrollo", detail: "Ahora quiero construir las herramientas que antes usaba." },
    ],
  },
  en: {
    title: "About me",
    badge: "My current role",
    summary: [
      "I have more than five years of experience in operations, technical support and performance metrics analysis. I currently work as a Real Time Analyst (RTA) and study for a University Technical Degree in Programming (UTN).",
      "I want to grow as a Software Developer or Data Analyst, combining my operations experience with Full Stack development, databases and data analysis.",
    ],
    path: [
      {
        title: "Work experience",
        detail: "Customer service at BBVA and technical support for Claro at VN Global BPO.",
      },
      {
        title: "Analysis",
        detail:
          "As a Real Time Analyst (RTA) I monitor KPIs, analyze information and build reports to support decisions.",
        isCurrentRole: true,
      },
      {
        title: "Programming",
        detail: "Full Stack Diploma and University Technical Degree in Programming (UTN).",
      },
      { title: "Development", detail: "Now I want to build the tools I used to work with." },
    ],
  },
}

function About() {
  const { lang } = useLanguage()
  const t = texts[lang]

  return (
    <section className="section" id="sobre-mi">
      <div className="container">
        <h2 className="section-title">{t.title}</h2>
        <div className="about-summary">
          {t.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ol className="timeline">
          {t.path.map((step) => (
            <li
              key={step.title}
              className={step.isCurrentRole ? "timeline-step is-current" : "timeline-step"}
            >
              <h3>{step.title}</h3>
              {step.isCurrentRole && <p className="timeline-badge">{t.badge}</p>}
              <p className="timeline-detail">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default About
