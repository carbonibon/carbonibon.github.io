import type { CinemaCopy, Lang } from '../content/copy'

interface CinemaChromeProps {
  lang: Lang
  mangaMode: boolean
  copy: CinemaCopy['chrome']
  onChangeLang: (lang: Lang) => void
  onToggleManga: (manga: boolean) => void
  onResetScroll: () => void
}

export function CinemaChrome({
  lang,
  mangaMode,
  copy,
  onChangeLang,
  onToggleManga,
  onResetScroll,
}: CinemaChromeProps) {
  return (
    <>
      <div className="chrome">
        <div className="chrome__top">
          <button
            type="button"
            className="chrome__brand"
            onClick={onResetScroll}
            aria-label="Return to start"
          >
            {copy.brand}
          </button>

          <div className="chrome__controls">
            <div className="chrome__group" role="group" aria-label="Render style">
              <button
                id="mode-film"
                type="button"
                className={`chrome__btn ${!mangaMode ? 'is-active' : ''}`}
                aria-pressed={!mangaMode}
                onClick={() => onToggleManga(false)}
              >
                {copy.film}
              </button>
              <span className="chrome__sep" aria-hidden="true">
                /
              </span>
              <button
                id="mode-manga"
                type="button"
                className={`chrome__btn ${mangaMode ? 'is-active' : ''}`}
                aria-pressed={mangaMode}
                onClick={() => onToggleManga(true)}
              >
                {copy.manga}
              </button>
            </div>

            <div className="chrome__group" role="group" aria-label="Language">
              <button
                id="lang-en"
                type="button"
                className={`chrome__btn ${lang === 'en' ? 'is-active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => onChangeLang('en')}
              >
                EN
              </button>
              <span className="chrome__sep" aria-hidden="true">
                /
              </span>
              <button
                id="lang-tr"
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
      </div>

      <div className="hairline-progress" aria-hidden="true">
        <div className="hairline-progress__fill" />
      </div>
    </>
  )
}
