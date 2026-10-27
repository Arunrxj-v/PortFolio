import { site } from '../data/site'

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="contact-grid">
          <div className="contact-copy" data-reveal>
            <span className="eyebrow">05 / Contact</span>
            <h2 id="contact-title">
              Have a problem worth building?
            </h2>
            <p>
              I’m interested in hard problems, useful products and teams that
              care about how the system actually behaves outside the demo.
            </p>
          </div>

          <div className="contact-actions" data-reveal>
            <a className="button button-primary" href={`mailto:${site.email}`}>
              Send an email
              <span aria-hidden="true">→</span>
            </a>
            <a
              className="button button-secondary"
              href={site.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="contact-details" data-reveal>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.location}</span>
          <span>UTC+5:30</span>
        </div>
      </div>
    </section>
  )
}
