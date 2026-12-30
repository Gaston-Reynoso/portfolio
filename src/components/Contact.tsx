import { useLanguage } from "../i18n/language"
import "./Contact.css"

const EMAIL = "gastonn.reynoso@gmail.com"
const LINKEDIN =
  "https://www.linkedin.com/in/gast%C3%B3n-jerem%C3%ADas-reynoso-3722a32a2"
const GITHUB = "https://github.com/Gaston-Reynoso"

const texts = {
  es: { title: "¿Buscás sumar un Jr. al equipo? Hablemos.", cv: "Descargar CV" },
  en: { title: "Looking to add a Jr. to your team? Let's talk.", cv: "Download CV" },
}

function Contact() {
  const { lang } = useLanguage()
  const t = texts[lang]

  return (
    <section className="section" id="contacto">
      <div className="container contact">
        <h2 className="section-title">{t.title}</h2>
        <div className="contact-links">
          <a href={`mailto:${EMAIL}`} className="btn btn-primary">Email</a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            GitHub
          </a>
          <a href="/CV_Gaston_Reynoso.pdf" download className="btn btn-outline">
            {t.cv}
          </a>
        </div>
        {/* la dirección a la vista, para quien no tiene un programa de correo configurado */}
        <p className="contact-email">{EMAIL}</p>
      </div>
    </section>
  )
}

export default Contact
