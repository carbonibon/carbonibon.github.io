import type { Lang, MangaCopy } from '../content/copy'
import type { ChapterIndex, VisualMode } from '../engine/store'

interface EditorialChromeProps {
  lang: Lang
  visualMode: VisualMode
  activeChapter: ChapterIndex
  dossierOpen: boolean
  copy: MangaCopy['chrome']
  onChangeLang: (lang: Lang) => void
  onChangeMode: (mode: VisualMode) => void
  onJumpChapter: (progress: number) => void
}

const CHAPTER_ANCHORS = [0, 0.32, 0.49, 0.85, 0.98] as const

export function EditorialChrome({
  lang,
  visualMode,
  activeChapter,
  dossierOpen,
  copy,
  onChangeLang,
  onChangeMode,
  onJumpChapter,
}: EditorialChromeProps) {
  return (
    <header className="chrome" aria-label="Site controls">
      <div className="chrome__bar">
        <div className="chrome__brand-wrap">
          <button
            type="button"
            className="chrome__brand"
            onClick={() => onJumpChapter(0)}
          >
            {copy.brand}
          </button>
          <span className="chrome__tag">{copy.issueTag}</span>
        </div>

        <div className="chrome__controls">
          <div className="chrome__switch" role="group" aria-label="Render mode">
            <button
              type="button"
              className={`chrome__btn ${visualMode === 'ink' ? 'is-active' : ''}`}
              aria-pressed={visualMode === 'ink'}
              onClick={() => onChangeMode('ink')}
            >
              {copy.modes.ink}
            </button>
            <span className="chrome__sep">/</span>
            <button
              type="button"
              className={`chrome__btn ${visualMode === 'manga' ? 'is-active' : ''}`}
              aria-pressed={visualMode === 'manga'}
              onClick={() => onChangeMode('manga')}
            >
              {copy.modes.manga}
            </button>
            <span className="chrome__sep">/</span>
            <button
              type="button"
              className={`chrome__btn ${visualMode === 'dark' ? 'is-active' : ''}`}
              aria-pressed={visualMode === 'dark'}
              onClick={() => onChangeMode('dark')}
            >
              {copy.modes.dark}
            </button>
          </div>

          <div className="chrome__switch" role="group" aria-label="Language">
            <button
              type="button"
              className={`chrome__btn ${lang === 'en' ? 'is-active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
            <span className="chrome__sep">/</span>
            <button
              type="button"
              className={`chrome__btn ${lang === 'tr' ? 'is-active' : ''}`}
              aria-pressed={lang === 'tr'}
              onClick={() => onChangeLang('tr')}
            >
              TR
            </button>
          </div>
        </div>
      </div>

      <nav className={`chrome__chapters ${dossierOpen ? 'is-hidden' : ''}`} aria-label="Chapters">
        {copy.chapters.map((label, idx) => (
          <button
            key={label}
            type="button"
            className={`chrome__chap-btn ${activeChapter === idx ? 'is-active' : ''}`}
            onClick={() => onJumpChapter(CHAPTER_ANCHORS[idx] ?? 0)}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="chrome__rail" aria-hidden="true">
        <div className="chrome__rail-fill" />
      </div>
    </header>
  )
}
