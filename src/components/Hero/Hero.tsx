import { useLanguage } from "../../i18n/language"
import AvailabilityBadge from "../AvailabilityBadge"
import CodeCard from "../CodeCard"
import RotatingTitle from "../RotatingTitle"
import "./Hero.css"

const texts = {
  es: {
    greeting: "Hola, soy",
    description:
      "Desarrollo soluciones web y aplicaciones mientras construyo mi formación en programación y bases de datos.",
    projects: "Ver proyectos",
    cv: "Descargar CV",
    contact: "Contactarme",
    photo: "Foto de Gastón Reynoso",
  },
  en: {
    greeting: "Hi, I'm",
    description:
      "I build web solutions and applications while I continue my studies in programming and databases.",
    projects: "View projects",
    cv: "Download CV",
    contact: "Contact me",
    photo: "Photo of Gastón Reynoso",
  },
}

// isLive: las animaciones arrancan recién cuando se fue la pantalla de carga
function Hero({ isLive }: { isLive: boolean }) {
  const { lang } = useLanguage()
  const t = texts[lang]

  return (
    <section className={isLive ? "hero is-live" : "hero"} id="inicio">
      <div className="container hero-content">
        <div className="hero-text">
          <AvailabilityBadge />
          <p className="hero-greeting">{t.greeting}</p>
          <h1>
            Gastón <span className="hero-highlight">Reynoso</span>
          </h1>
          <RotatingTitle isActive={isLive} />
          <p className="hero-description">
            {t.description}
          </p>
          <div className="hero-buttons">
            <a href="#proyectos" className="btn btn-primary">{t.projects}</a>
            <a href="/CV_Gaston_Reynoso.pdf" download className="btn btn-outline">{t.cv}</a>
            <a href="#contacto" className="btn btn-outline">{t.contact}</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-portrait">
            <img src="/foto.jpg" alt={t.photo} className="hero-photo" />
          </div>
          <CodeCard />
        </div>
      </div>
    </section>
  )
}

export default Hero
