import { createContext, useContext } from "react"

export type Lang = "es" | "en"
export type Text = Record<Lang, string>

export const LanguageContext = createContext<{ lang: Lang; toggleLang: () => void }>({
  lang: "es",
  toggleLang: () => {},
})

export const useLanguage = () => useContext(LanguageContext)
