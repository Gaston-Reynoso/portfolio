import "./Presentation.css"

// Solo el ID del video, no la URL completa
const VIDEO_ID = "mPTDkAbzJkU"

function Presentation() {
  return (
    <section className="section" id="presentacion">
      <div className="container presentation">
        <div className="presentation-text">
          <h2 className="section-title">Conoceme en 60 segundos</h2>
          <p className="presentation-caption">
            De la gestión operativa al desarrollo de software: así llegué hasta acá.
          </p>
        </div>
        <div className="video-wrapper">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
            title="Video de presentación de Gastón Reynoso"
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
