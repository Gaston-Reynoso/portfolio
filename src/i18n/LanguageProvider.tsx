import { useEffect, useState, type ReactNode } from "react"
import { LanguageContext, type Lang } from "./language"

// español por defecto, salvo que se haya elegido inglés antes
function getInitialLang(): Lang {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "es"
  } catch {
    return "es"
  }
}

// Guarda el idioma elegido y lo comparte con toda la página
function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem("lang", lang)
    } catch {
      // sin acceso a localStorage: funciona igual pero no se recuerda
    }
  }, [lang])

  const toggleLang = () => setLang((current) => (current === "es" ? "en" : "es"))

  return <LanguageContext value={{ lang, toggleLang }}>{children}</LanguageContext>
}

export default LanguageProvider
