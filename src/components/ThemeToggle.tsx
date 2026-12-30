import { useLanguage } from "../i18n/language"
import { useEffect, useState } from "react"
import "./ThemeToggle.css"

type Theme = "dark" | "light"

// theme-init.js ya dejó el tema puesto en <html>: lo leemos de ahí
const getInitialTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark"

const labels = {
  es: {
    dark: "Tema oscuro activado. Cambiar a modo claro",
    light: "Tema claro activado. Cambiar a modo oscuro",
  },
  en: {
    dark: "Dark theme on. Switch to light mode",
    light: "Light theme on. Switch to dark mode",
  },
}

function ThemeToggle() {
  const { lang } = useLanguage()
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const isDark = theme === "dark"

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem("theme", theme)
    } catch {
      // si el navegador bloquea localStorage, el tema funciona igual pero no se recuerda
    }
  }, [theme])

  const label = labels[lang][theme]

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isDark ? (
          // sol: en oscuro, ofrece pasar a claro
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          // luna: en claro, ofrece pasar a oscuro
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        )}
      </svg>
    </button>
  )
}

export default ThemeToggle
