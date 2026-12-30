import { useLanguage } from "../i18n/language"
import { useEffect, useRef, useState } from "react"
import LanguageToggle from "./LanguageToggle"
import ThemeToggle from "./ThemeToggle"
import "./Navbar.css"

const links = [
  { href: "#presentacion", label: { es: "Presentación", en: "Intro" } },
  { href: "#proyectos", label: { es: "Proyectos", en: "Projects" } },
  { href: "#sobre-mi", label: { es: "Sobre mí", en: "About me" } },
  { href: "#stack", label: { es: "Stack", en: "Stack" } },
  { href: "#formacion", label: { es: "Formación", en: "Education" } },
  { href: "#contacto", label: { es: "Contacto", en: "Contact" } },
]

const texts = {
  es: { nav: "Principal", open: "Abrir menú", close: "Cerrar menú" },
  en: { nav: "Main", open: "Open menu", close: "Close menu" },
}

function Navbar() {
  const { lang } = useLanguage()
  const t = texts[lang]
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
      <nav className="container navbar-content" aria-label={t.nav}>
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
          aria-label={isOpen ? t.close : t.open}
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
                {link.label[lang]}
              </a>
            </li>
          ))}
        </ul>

        <LanguageToggle />
        <ThemeToggle />
      </nav>
    </header>
  )
}

export default Navbar
