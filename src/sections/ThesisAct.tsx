import type { CopyBundle } from '../content/copy'

interface ThesisActProps {
  copy: CopyBundle['thesis']
}

export function ThesisAct({ copy }: ThesisActProps) {
  return (
    <section id="act-thesis" className="act-thesis">
      <div className="container">
        <p className="eyebrow">{copy.eyebrow}</p>

        <div className="thesis__grid">
          <h2 className="section-heading">
            {copy.headlineStart}
            <span className="serif-italic">{copy.headlineItalic}</span>
            {copy.headlineEnd}
          </h2>

          <div className="thesis__copy">
            <p>{copy.bodyPrimary}</p>
            <p>{copy.bodySecondary}</p>
          </div>
        </div>

        <div className="thesis__pillars">
          {copy.pillars.map((pillar) => (
            <article key={pillar.num} className="pillar">
              <span className="pillar__num">{pillar.num} //</span>
              <h3 className="pillar__title">{pillar.title}</h3>
              <p className="pillar__detail">{pillar.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
