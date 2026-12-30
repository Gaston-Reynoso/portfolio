import { useLanguage } from "../i18n/language"
import "./Stack.css"
import { stack } from "../data/stack"

function Stack() {
  const { lang } = useLanguage()

  return (
    <section className="section" id="stack">
      <div className="container">
        <h2 className="section-title">Stack</h2>
        <div className="stack-grid">
          {stack.map((group) => (
            <article className="stack-group" key={group.title.es}>
              <h3>{group.title[lang]}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item}>{lang === "en" && item === "POO" ? "OOP" : item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stack
