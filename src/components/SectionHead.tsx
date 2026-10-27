type SectionHeadProps = {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  aside?: string
}

export function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  aside,
}: SectionHeadProps) {
  return (
    <div className="section-head" data-reveal>
      <div className="section-head-main">
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={id}>{title}</h2>
        {intro ? <p className="section-intro">{intro}</p> : null}
      </div>
      {aside ? <p className="section-aside">{aside}</p> : null}
    </div>
  )
}
