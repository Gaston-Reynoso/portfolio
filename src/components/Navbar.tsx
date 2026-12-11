import { useEffect, useRef, useState } from "react"
import ThemeToggle from "./ThemeToggle"
import "./Navbar.css"

const links = [
  { href: "#presentacion", label: "Presentación" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#stack", label: "Stack" },
  { href: "#formacion", label: "Formación" },
  { href: "#contacto", label: "Contacto" },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // el menú de celular también se cierra con la tecla Escape
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setIsOpen(false)
      menuButtonRef.current?.focus() // el foco vuelve al botón que abrió el menú
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [isOpen])

  return (
    <header className="navbar">
      <nav className="container navbar-content" aria-label="Principal">
        <a href="#inicio" className="navbar-brand" onClick={() => setIsOpen(false)}>
          Gastón Reynoso
        </a>

        <button
          type="button"
          ref={menuButtonRef}
          className="navbar-menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="navbar-links"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={isOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>

        <ul id="navbar-links" className={isOpen ? "navbar-links is-open" : "navbar-links"}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setIsOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <ThemeToggle />
      </nav>
    </header>
  )
}

export default Navbar
