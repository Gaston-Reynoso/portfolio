import AvailabilityBadge from "../AvailabilityBadge"
import CodeCard from "../CodeCard"
import RotatingTitle from "../RotatingTitle"
import "./Hero.css"

// isLive: las animaciones arrancan recién cuando se fue la pantalla de carga
function Hero({ isLive }: { isLive: boolean }) {
  return (
    <section className={isLive ? "hero is-live" : "hero"} id="inicio">
      <div className="container hero-content">
        <div className="hero-text">
          <AvailabilityBadge />
          <p className="hero-greeting">Hola, soy</p>
          <h1>
            Gastón <span className="hero-highlight">Reynoso</span>
          </h1>
          <RotatingTitle isActive={isLive} />
          <p className="hero-description">
            Desarrollo soluciones web y aplicaciones mientras construyo mi
            formación en programación y bases de datos.
          </p>
          <div className="hero-buttons">
            <a href="#proyectos" className="btn btn-primary">Ver proyectos</a>
            <a href="/CV_Gaston_Reynoso.pdf" download className="btn btn-outline">Descargar CV</a>
            <a href="#contacto" className="btn btn-outline">Contactarme</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-portrait">
            <img src="/foto.jpg" alt="Foto de Gastón Reynoso" className="hero-photo" />
          </div>
          <CodeCard />
        </div>
      </div>
    </section>
  )
}

export default Hero
