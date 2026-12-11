import "./Stack.css"
import { stack } from "../data/stack"

function Stack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <h2 className="section-title">Stack</h2>
        <div className="stack-grid">
          {stack.map((group) => (
            <article className="stack-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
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
