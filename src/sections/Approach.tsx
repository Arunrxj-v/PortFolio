import { approach } from '../data/site'
import { SectionHead } from '../components/SectionHead'

export function Approach() {
  return (
    <section className="section approach" aria-labelledby="approach-title">
      <div className="shell">
        <SectionHead
          id="approach-title"
          eyebrow="02 / How I work"
          title="I learn by building."
          intro="The useful lessons usually arrive after the first version breaks."
          aside="Problem → architecture → deployment"
        />

        <div className="approach-grid">
          {approach.map((step) => (
            <article className="approach-step" key={step.index} data-reveal>
              <span className="approach-index">{step.index}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
