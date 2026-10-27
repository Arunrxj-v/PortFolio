import { site } from '../data/site'

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy" data-reveal>
          <span className="eyebrow">Computer Engineering · Software · AI</span>

          <h1 id="hero-title">
            <span>I build software</span>
            <span>that solves</span>
            <span>
              real problems<span className="hero-dot">.</span>
            </span>
          </h1>

          <p className="hero-lede">
            I’m Arunraj V, a Computer Engineering student who builds practical
            systems across AI, computer vision, backend development, mobile
            applications and self-hosted infrastructure.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              View selected work
              <span aria-hidden="true">→</span>
            </a>
            <a className="button button-secondary" href="#about">
              About me
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="hero-links">
            <a href={`mailto:${site.email}`}>Email</a>
            <span aria-hidden="true">·</span>
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <span aria-hidden="true">·</span>
            <a href="#contact">Get in touch</a>
          </div>
        </div>

        <aside className="hero-rail" aria-label="Profile at a glance" data-reveal>
          <div className="rail-row">
            <span className="rail-label">Based in</span>
            <span className="rail-value">Kerala, India</span>
          </div>
          <div className="rail-row">
            <span className="rail-label">Focus</span>
            <span className="rail-value">
              AI · Vision · Backend · Infrastructure
            </span>
          </div>
          <div className="rail-row">
            <span className="rail-label">Currently</span>
            <span className="rail-value">RoadSense</span>
          </div>
          <div className="rail-row">
            <span className="rail-label">Status</span>
            <span className="rail-value rail-status">
              <span className="status-dot" aria-hidden="true" />
              Building
            </span>
          </div>
        </aside>
      </div>
    </section>
  )
}
