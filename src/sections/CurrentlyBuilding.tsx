import { currentlyBuilding } from '../data/site'

export function CurrentlyBuilding() {
  return (
    <section className="shell" aria-labelledby="currently-title">
      <div className="currently" data-reveal>
        <div className="currently-head">
          <h2 id="currently-title" className="currently-label">
            <span className="status-dot" aria-hidden="true" />
            Currently building
          </h2>
          <span className="currently-note">From the workbench</span>
        </div>

        <div className="currently-grid">
          {currentlyBuilding.map((item) => (
            <article className="currently-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <p className="currently-stack">{item.stack.join(' · ')}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
