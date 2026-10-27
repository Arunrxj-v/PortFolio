import { background } from '../data/site'
import { SectionHead } from '../components/SectionHead'

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="shell">
        <SectionHead
          id="about-title"
          eyebrow="03 / About"
          title="I build the whole path."
          aside="Kerala, India · UTC+5:30"
        />

        <div className="about-grid">
          <div className="about-copy" data-reveal>
            <p className="about-lead">
              I’m Arunraj, a Computer Engineering student in Kerala. I build
              complete systems: mobile and web interfaces, backend APIs,
              computer-vision pipelines and the infrastructure needed to keep
              them running.
            </p>
            <p>
              I care about what happens when an idea leaves a notebook demo:
              bad camera input, GPS drift, rate limits, flaky networks and
              deployment. Most of my projects exist because I wanted to
              understand a problem by building through it.
            </p>
            <p>
              Current interests are applied AI, computer vision, backend
              systems and self-hosted infrastructure. Outside of code, I shoot
              and edit video.
            </p>

            <div className="about-focus">
              <span className="focus-label">Current focus</span>
              <p>
                AI systems · computer vision · backend engineering ·
                self-hosting · developer infrastructure
              </p>
            </div>
          </div>

          <div className="background" data-reveal>
            <div className="background-head">
              <h3>Background</h3>
              <span>Education & community</span>
            </div>

            <ul className="background-list">
              {background.map((item) => (
                <li key={item.title}>
                  <div>
                    <span className="background-title">{item.title}</span>
                    <span className="background-detail">{item.detail}</span>
                  </div>
                  <span className="background-meta">{item.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
