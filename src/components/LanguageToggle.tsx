import { useLanguage } from "../i18n/language"
import "./ThemeToggle.css"
import "./LanguageToggle.css"

function LanguageToggle() {
  const { lang, toggleLang } = useLanguage()
  // como el botón de tema: muestra la opción a la que se cambia
  const label = lang === "es" ? "Switch to English" : "Cambiar a español"

  return (
    <button
      type="button"
      className="theme-toggle language-toggle"
      onClick={toggleLang}
      aria-label={label}
      title={label}
    >
      {lang === "es" ? "EN" : "ES"}
    </button>
  )
}

export default LanguageToggle
