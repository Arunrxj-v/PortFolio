import { skills } from '../data/site'
import { SectionHead } from '../components/SectionHead'

export function Stack() {
  return (
    <section className="section stack" id="stack" aria-labelledby="stack-title">
      <div className="shell">
        <SectionHead
          id="stack-title"
          eyebrow="04 / Toolkit"
          title="What I work with."
          intro="Tools I have used to build the systems above or run my own infrastructure. No percentage bars."
          aside="Tools, not a scorecard"
        />

        <div className="skill-grid">
          {skills.map((group) => (
            <div className="skill-row" key={group.category} data-reveal>
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
