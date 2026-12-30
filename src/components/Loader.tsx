import { useLanguage } from "../i18n/language"
import { useEffect, useRef, useState } from "react"
import "./Loader.css"

const SEEN_KEY = "loader-visto"
const texts = {
  es: {
    lines: ["> npm run dev", "✔ Cargando proyectos...", "> Hola, soy Gastón"],
    status: "Cargando portfolio de Gastón Reynoso",
    skip: "Saltar",
  },
  en: {
    lines: ["> npm run dev", "✔ Loading projects...", "> Hi, I'm Gastón"],
    status: "Loading Gastón Reynoso's portfolio",
    skip: "Skip",
  },
}

// Tiempos en milisegundos. Los retrasos de Loader.css acompañan a estos valores.
const FONTS_LIMIT = 400 // cuánto se espera, como mucho, a las fuentes
const TYPING_TIME = 750 // escritura de las tres líneas
const SHOW_TIME = 1600 // desde que arranca hasta que empieza a desvanecerse
const FADE_TIME = 400
// En total: 2 s con las fuentes listas y 2,4 s como máximo

type Phase = "waiting" | "running" | "closing" | "done"

// Se muestra solo la primera vez de la sesión y si no hay "reducir movimiento"
function getInitialPhase(): Phase {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "done"
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return "done"
  } catch {
    // sin acceso a sessionStorage: se muestra igual
  }
  return "waiting"
}

// Devuelve cuántos caracteres van escritos
function useTyping(totalChars: number, isActive: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isActive) return
    const start = Date.now()
    // se calcula por tiempo transcurrido: si el navegador se atrasa, no se alarga
    const timer = window.setInterval(() => {
      const progress = Math.min((Date.now() - start) / TYPING_TIME, 1)
      setCount(Math.round(progress * totalChars))
      if (progress === 1) window.clearInterval(timer)
    }, 25)
    return () => window.clearInterval(timer)
  }, [totalChars, isActive])

  return count
}

// onFinish avisa que la página ya quedó a la vista (o que no hubo loader)
function Loader({ onFinish }: { onFinish: () => void }) {
  const { lang } = useLanguage()
  const t = texts[lang]
  const [phase, setPhase] = useState<Phase>(getInitialPhase)
  const skipRef = useRef<HTMLButtonElement>(null)
  const typed = useTyping(t.lines.join("").length, phase === "running")

  const isOpen = phase === "waiting" || phase === "running"
  const close = () => setPhase((current) => (current === "done" ? current : "closing"))

  // 1. espera las fuentes (con tope) y arranca
  useEffect(() => {
    if (phase !== "waiting") return
    const start = () => setPhase((current) => (current === "waiting" ? "running" : current))
    const limit = window.setTimeout(start, FONTS_LIMIT)
    document.fonts.ready.then(start)
    return () => window.clearTimeout(limit)
  }, [phase])

  // 2. termina la secuencia
  useEffect(() => {
    if (phase !== "running") return
    const timer = window.setTimeout(() => setPhase("closing"), SHOW_TIME)
    return () => window.clearTimeout(timer)
  }, [phase])

  // 3. después del desvanecido se quita y el foco vuelve al inicio de la página
  useEffect(() => {
    if (phase !== "closing") return
    const timer = window.setTimeout(() => {
      const root = document.getElementById("root")
      root?.setAttribute("tabindex", "-1")
      root?.focus({ preventScroll: true })
      setPhase("done")
    }, FADE_TIME)
    return () => window.clearTimeout(timer)
  }, [phase])

  // mientras está abierto: marca la visita y atiende el teclado
  useEffect(() => {
    if (!isOpen) return
    try {
      sessionStorage.setItem(SEEN_KEY, "1")
    } catch {
      // si está bloqueado, el loader vuelve a aparecer al recargar
    }

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === "Escape") {
        event.preventDefault()
        setPhase("closing")
      } else if (event.key === "Tab") {
        // el foco no se va a la página que está tapada
        event.preventDefault()
        skipRef.current?.focus()
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [isOpen])

  useEffect(() => {
    if (phase === "done") onFinish()
  }, [phase, onFinish])

  if (phase === "done") return null

  // reparte los caracteres escritos entre las tres líneas
  const visibleLines = t.lines.map((line, index) => {
    const before = t.lines.slice(0, index).join("").length
    return line.slice(0, Math.max(typed - before, 0))
  })
  const cursorLine = Math.max(visibleLines.findLastIndex((line) => line !== ""), 0)

  return (
    <div className={`loader is-${phase}`} onClick={close}>
      {/* lo que escucha un lector de pantalla */}
      <div role="status" aria-live="polite" className="sr-only">
        {t.status}
      </div>

      {/* la animación es solo visual */}
      <div className="loader-stage" aria-hidden="true">
        <div className="loader-terminal">
          {visibleLines.map((line, index) => (
            <p key={t.lines[index]}>
              {line}
              {index === cursorLine && <span className="loader-cursor" />}
            </p>
          ))}
        </div>
        <div className="loader-brand">
          <p className="loader-symbol">
            {"</>"}
            <span className="loader-dot" />
          </p>
          <p className="loader-name">Gastón Reynoso</p>
        </div>
      </div>

      <button type="button" ref={skipRef} className="loader-skip">
        {t.skip}
      </button>
    </div>
  )
}

export default Loader
