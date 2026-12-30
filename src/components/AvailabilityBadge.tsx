import { useLanguage } from "../i18n/language"
import "./AvailabilityBadge.css"

const texts = {
  es: "Buscando mi primera oportunidad como Jr. o Data Analyst",
  en: "Looking for my first opportunity as a Jr. or Data Analyst",
}

function AvailabilityBadge() {
  const { lang } = useLanguage()

  return (
    <p className="availability">
      <span className="availability-dot" aria-hidden="true" />
      {texts[lang]}
    </p>
  )
}

export default AvailabilityBadge
