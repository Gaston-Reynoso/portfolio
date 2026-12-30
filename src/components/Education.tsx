import { useLanguage } from "../i18n/language"
import "./Education.css"
import { courses, studies } from "../data/education"

function Education() {
  const { lang } = useLanguage()

  return (
    <section className="section" id="formacion">
      <div className="container">
        <h2 className="section-title">{lang === "es" ? "Formación" : "Education"}</h2>
        <div className="education-list">
          {studies.map((study) => (
            <article className="education-card" key={study.title.es}>
              <p className="education-period">
                {study.period[lang]}
                {study.status && ` · ${study.status[lang]}`}
              </p>
              <h3>{study.title[lang]}</h3>
              <p className="education-institution">{study.institution}</p>
              {study.detail && <p className="education-detail">{study.detail[lang]}</p>}
            </article>
          ))}
          <article className="education-card">
            <h3>{lang === "es" ? "Cursos" : "Courses"}</h3>
            <ul className="education-courses">
              {courses.map((course) => (
                <li key={course.es}>{course[lang]}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Education
