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

const CHAPTER_ANCHORS = [0, 0.35, 0.545, 0.86, 0.98] as const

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
        <button
          type="button"
          className="chrome__brand"
          onClick={() => onJumpChapter(0)}
        >
          {copy.brand}
        </button>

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

      {/* Subtle Lusion-style viewport crop marks */}
      <span className="crop-mark crop-mark--tl" aria-hidden="true">+</span>
      <span className="crop-mark crop-mark--tr" aria-hidden="true">+</span>
      <span className="crop-mark crop-mark--bl" aria-hidden="true">+</span>
      <span className="crop-mark crop-mark--br" aria-hidden="true">+</span>

      <nav className={`chrome__chapters ${dossierOpen ? 'is-hidden' : ''}`} aria-label="Chapters">
        {copy.chapters.map((roman, idx) => (
          <button
            key={roman}
            type="button"
            className={`chrome__chap-btn ${activeChapter === idx ? 'is-active' : ''}`}
            aria-label={copy.chapterTitles[idx] ?? roman}
            title={copy.chapterTitles[idx]}
            onClick={() => onJumpChapter(CHAPTER_ANCHORS[idx] ?? 0)}
          >
            <span>{roman}</span>
            <span className="chrome__chap-label">{copy.chapterTitles[idx]}</span>
          </button>
        ))}
      </nav>

      <div className="chrome__rail" aria-hidden="true">
        <div className="chrome__rail-fill" />
      </div>
    </header>
  )
}
