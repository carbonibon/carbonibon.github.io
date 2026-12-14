import type { CopyBundle } from '../content/copy'

interface HeroActProps {
  copy: CopyBundle['hero']
}

export function HeroAct({ copy }: HeroActProps) {
  return (
    <section id="act-singularity" className="act-hero">
      <div className="container hero__top">
        <span>{copy.indexTag}</span>
        <span>
          {copy.coordLeft} · {copy.coordRight}
        </span>
      </div>

      <div className="container hero__center">
        <h1 className="hero__title">CARBONIBON</h1>
        <p className="hero__sub">{copy.subhead}</p>
      </div>

      <div className="container hero__bottom">
        <p className="hero__lead">{copy.lead}</p>
        <div className="hero__cue" aria-hidden="true">
          <span>{copy.scrollCue}</span>
          <span className="hero__cue-line" />
        </div>
      </div>
    </section>
  )
}
