import { useEffect, useState } from "react"
import { usePageVisible, useReducedMotion } from "../hooks/useMediaState"
import "./RotatingTitle.css"

const TITLES = ["Software Developer Jr.", "Data Analyst", "Full Stack en formación"]

// milisegundos
const TYPE_TIME = 45
const DELETE_TIME = 25
const HOLD_TIME = 1100 // cuánto queda quieta cada frase completa

// Escribe y borra las frases, de a una letra por paso
function useTypewriter(isActive: boolean) {
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(TITLES[0].length) // arranca con el título base completo
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!isActive) return

    let delay = isDeleting ? DELETE_TIME : TYPE_TIME
    let step = () => setLength((current) => current + (isDeleting ? -1 : 1))

    if (!isDeleting && length === TITLES[index].length) {
      delay = HOLD_TIME
      step = () => setIsDeleting(true)
    } else if (isDeleting && length === 0) {
      step = () => {
        setIsDeleting(false)
        setIndex((current) => (current + 1) % TITLES.length)
      }
    }

    const timer = window.setTimeout(step, delay)
    return () => window.clearTimeout(timer) // limpia al pausar o desmontar
  }, [isActive, index, length, isDeleting])

  return TITLES[index].slice(0, length)
}

function RotatingTitle({ isActive }: { isActive: boolean }) {
  const isReduced = useReducedMotion()
  const isVisible = usePageVisible()
  const text = useTypewriter(isActive && isVisible && !isReduced)

  if (isReduced) {
    return <h2 className="rotating-title">Software Developer Jr. | Data Analyst</h2>
  }

  return (
    <h2 className="rotating-title">
      {/* lo que leen los lectores de pantalla y los buscadores */}
      <span className="sr-only">{TITLES.join(" | ")}</span>

      <span className="rotating-title-visual" aria-hidden="true">
        {/* copias invisibles: reservan el lugar de la frase más larga */}
        {TITLES.map((title) => (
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
