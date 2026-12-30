import { useLanguage } from "../i18n/language"
import { profile } from "../data/profile"
import "./CodeCard.css"

// Resaltado de sintaxis a mano: cada tipo de palabra tiene su clase
const Punct = ({ children }: { children: string }) => <span className="code-punct">{children}</span>
const Str = ({ children }: { children: string }) => <span className="code-string">"{children}"</span>
const Word = ({ children }: { children: string }) => <span className="code-keyword">{children}</span>

function CodeCard() {
  const { lang } = useLanguage()

  return (
    <figure className="code-card">
      <figcaption className="code-header">
        <span className="code-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        gaston.ts
      </figcaption>
      <pre className="code-body">
        <code>
          <span className="code-line">
            <Word>const</Word> gaston <Punct>=</Punct> <Word>{"{"}</Word>
          </span>
          {profile[lang].map(({ key, value }) => (
            <span className="code-line is-property" key={key}>
              {key}
              <Punct>:</Punct>{" "}
              {Array.isArray(value) ? (
                <>
                  <Punct>[</Punct>
                  {value.map((item, index) => (
                    <span key={item}>
                      <Str>{item}</Str>
                      {index < value.length - 1 && (
                        <>
                          <Punct>,</Punct>{" "}
                        </>
                      )}
                    </span>
                  ))}
                  <Punct>]</Punct>
                </>
              ) : (
                <Str>{value}</Str>
              )}
              <Punct>,</Punct>
            </span>
          ))}
          <span className="code-line">
            <Word>{"}"}</Word>
            <span className="cursor" aria-hidden="true" />
          </span>
        </code>
      </pre>
    </figure>
  )
}

export default CodeCard
