import "./Education.css"
import { courses, studies } from "../data/education"

function Education() {
  return (
    <section className="section" id="formacion">
      <div className="container">
        <h2 className="section-title">Formación</h2>
        <div className="education-list">
          {studies.map((study) => (
            <article className="education-card" key={study.title}>
              <p className="education-period">
                {study.period}
                {study.status && ` · ${study.status}`}
              </p>
              <h3>{study.title}</h3>
              <p className="education-institution">{study.institution}</p>
              {study.detail && <p className="education-detail">{study.detail}</p>}
            </article>
          ))}
          <article className="education-card">
            <h3>Cursos</h3>
            <ul className="education-courses">
              {courses.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Education
