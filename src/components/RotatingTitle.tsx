import { useLanguage } from "../i18n/language"
import { useEffect, useState } from "react"
import { usePageVisible, useReducedMotion } from "../hooks/useMediaState"
import "./RotatingTitle.css"

const TITLES = {
  es: ["Software Developer Jr.", "Data Analyst", "Full Stack en formación"],
  en: ["Software Developer Jr.", "Data Analyst", "Full Stack in training"],
}

// milisegundos
const TYPE_TIME = 45
const DELETE_TIME = 25
const HOLD_TIME = 1100 // cuánto queda quieta cada frase completa

// Escribe y borra las frases, de a una letra por paso
function useTypewriter(titles: string[], isActive: boolean) {
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(titles[0].length) // arranca con el título base completo
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!isActive) return

    let delay = isDeleting ? DELETE_TIME : TYPE_TIME
    let step = () => setLength((current) => current + (isDeleting ? -1 : 1))

    if (!isDeleting && length >= titles[index].length) {
      delay = HOLD_TIME
      step = () => setIsDeleting(true)
    } else if (isDeleting && length === 0) {
      step = () => {
        setIsDeleting(false)
        setIndex((current) => (current + 1) % titles.length)
      }
    }

    const timer = window.setTimeout(step, delay)
    return () => window.clearTimeout(timer) // limpia al pausar o desmontar
  }, [titles, isActive, index, length, isDeleting])

  return titles[index].slice(0, length)
}

function RotatingTitle({ isActive }: { isActive: boolean }) {
  const { lang } = useLanguage()
  const titles = TITLES[lang]
  const isReduced = useReducedMotion()
  const isVisible = usePageVisible()
  const text = useTypewriter(titles, isActive && isVisible && !isReduced)

  if (isReduced) {
    return <h2 className="rotating-title">Software Developer Jr. | Data Analyst</h2>
  }

  return (
    <h2 className="rotating-title">
      {/* lo que leen los lectores de pantalla y los buscadores */}
      <span className="sr-only">{titles.join(" | ")}</span>

      <span className="rotating-title-visual" aria-hidden="true">
        {/* copias invisibles: reservan el lugar de la frase más larga */}
        {titles.map((title) => (
          <span className="rotating-title-sizer" key={title}>
            {title}
          </span>
        ))}
        <span aria-live="off">
          {text}
          <span className="cursor" />
        </span>
      </span>
    </h2>
  )
}

export default RotatingTitle
