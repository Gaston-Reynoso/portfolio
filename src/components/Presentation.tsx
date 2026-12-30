import { useLanguage } from "../i18n/language"
import "./Presentation.css"

// Solo el ID del video, no la URL completa
const VIDEO_ID = "mPTDkAbzJkU"

const texts = {
  es: {
    title: "Conoceme en 60 segundos",
    caption: "De la gestión operativa al desarrollo de software: así llegué hasta acá.",
    video: "Video de presentación de Gastón Reynoso",
  },
  en: {
    title: "Get to know me in 60 seconds",
    caption: "From operations management to software development: how I got here.",
    video: "Gastón Reynoso's introduction video",
  },
}

function Presentation() {
  const { lang } = useLanguage()
  const t = texts[lang]

  return (
    <section className="section" id="presentacion">
      <div className="container presentation">
        <div className="presentation-text">
          <h2 className="section-title">{t.title}</h2>
          <p className="presentation-caption">
            {t.caption}
          </p>
        </div>
        <div className="video-wrapper">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
            title={t.video}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

export default Presentation
