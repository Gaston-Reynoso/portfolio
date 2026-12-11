import { useEffect, useRef, useState, type ReactNode } from "react"
import "./Reveal.css"

// Envuelve una sección y la hace aparecer la primera vez que entra en pantalla
function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect() // una sola vez
        }
      },
      // se dispara cuando asoma un poco; así funciona también con secciones muy altas
      { rootMargin: "0px 0px -60px 0px" },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={isVisible ? "reveal is-visible" : "reveal"}>
      {children}
    </div>
  )
}

export default Reveal
