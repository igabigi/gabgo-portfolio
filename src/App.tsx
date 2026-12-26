import { useEffect, useState } from 'react'
import './App.css'
import FlcbPage from './components/FlcbPage'
import HeroFlow from './components/HeroFlow'
import PcbPlaceholder from './components/PcbPlaceholder'
import { type Locale, type Theme, siteCopy } from './data/content'
import { flcbProject } from './data/flcb'

const upcomingProjects = ['02', '03']
const FLCB_HASH = '#project/flcb'
const LOCALE_KEY = 'gabgo-locale'
const THEME_KEY = 'gabgo-theme'

function isFlcbRoute() {
  return window.location.hash === FLCB_HASH
}

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    // Ignore storage access errors
  }
  return 'fr'
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage access errors
  }
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark'
  }
  return 'light'
}

function App() {
  const [showFlcb, setShowFlcb] = useState<boolean>(() => isFlcbRoute())
  const [locale, setLocale] = useState<Locale>(() => getInitialLocale())
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme())

  const copy = siteCopy[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', copy.metaDescription)
    }
    try {
      localStorage.setItem(LOCALE_KEY, locale)
    } catch {
      // Ignore storage access errors
    }
  }, [locale, copy.metaDescription])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#141513' : '#f3f2ec')
    }
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // Ignore storage access errors
    }
  }, [theme])

  useEffect(() => {
    const handleHashChange = () => {
      const nextIsFlcb = isFlcbRoute()
      setShowFlcb(nextIsFlcb)
      if (nextIsFlcb) {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const openFlcb = () => {
    window.location.hash = FLCB_HASH
    setShowFlcb(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const goHomeSection = (sectionId: string) => {
    setShowFlcb(false)
    window.location.hash = sectionId
    requestAnimationFrame(() => {
      const target = document.querySelector(sectionId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })
  }

  return (
    <div className="portfolio-shell">
      <header className="site-header frame">
        <a
          className="brand"
          href="#intro"
          aria-label={copy.header.homeAria}
          onClick={(event) => {
            if (showFlcb) {
              event.preventDefault()
              goHomeSection('#intro')
            }
          }}
        >
          <span className="brand-wordmark">
            Gabriel
            <br />
            <span className="brand-accent">G.</span>
          </span>
        </a>

        <nav aria-label={copy.nav.ariaLabel}>
          <a
            href="#work"
            onClick={(event) => {
              if (showFlcb) {
                event.preventDefault()
                goHomeSection('#work')
              }
            }}
          >
            {copy.nav.work}
          </a>
          <a
            href="#about"
            onClick={(event) => {
              if (showFlcb) {
                event.preventDefault()
                goHomeSection('#about')
              }
            }}
          >
            {copy.nav.about}
          </a>
          <a
            href="#contact"
            onClick={(event) => {
              if (showFlcb) {
                event.preventDefault()
                goHomeSection('#contact')
              }
            }}
          >
            {copy.nav.contact}
          </a>
        </nav>

        <div className="header-controls">
          <div className="control-group" role="group" aria-label="Language">
            <button
              type="button"
              className={`ctrl-btn ${locale === 'fr' ? 'is-active' : ''}`}
              onClick={() => setLocale('fr')}
              aria-pressed={locale === 'fr'}
            >
              FR
            </button>
            <button
              type="button"
              className={`ctrl-btn ${locale === 'en' ? 'is-active' : ''}`}
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            className="ctrl-btn ctrl-btn--theme"
            onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? copy.header.themeToLight : copy.header.themeToDark}
            title={theme === 'dark' ? copy.header.themeToLight : copy.header.themeToDark}
          >
            <span className="theme-indicator" aria-hidden="true" />
            <span>{theme === 'dark' ? copy.header.themeLabelLight : copy.header.themeLabelDark}</span>
          </button>
        </div>
      </header>

      {showFlcb ? (
        <FlcbPage locale={locale} onBack={() => goHomeSection('#work')} />
      ) : (
        <main>
          <section className="hero frame" id="intro" aria-label={copy.nav.work}>
            <div className="hero-copy">
              <HeroFlow
                ariaLabel={copy.hero.role}
                mechLabel={copy.hero.flowLabels.mech}
                pcbLabel={copy.hero.flowLabels.pcb}
                webLabel={copy.hero.flowLabels.web}
              />
              <p className="hero-caption">{copy.hero.intro}</p>
              <a className="text-link" href="#work">
                {copy.hero.cta}
                <span className="link-arrow" aria-hidden="true">↘</span>
              </a>
            </div>

            <nav className="hero-directory" aria-label={copy.hero.directoryLabel}>
              <div className="directory-head">
                <span>{copy.hero.directoryLabel}</span>
                <span className="directory-status">
                  <i className="status-dot" aria-hidden="true" />
                  {copy.hero.directoryMeta}
                </span>
              </div>
              <ul className="directory-list">
                {copy.hero.directoryItems.map((item) => (
                  <li key={item.num}>
                    <a
                      href={item.href}
                      onClick={(event) => {
                        if (item.href === FLCB_HASH) {
                          event.preventDefault()
                          openFlcb()
                        }
                      }}
                    >
                      <span className="dir-num">{item.num}</span>
                      <span className="dir-label">{item.label}</span>
                      <span className="dir-meta">{item.meta}</span>
                      <span className="dir-arrow" aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hero-foot">
              <a href="#work">{copy.hero.scrollHint}&nbsp; ↓</a>
            </div>
          </section>

          <section className="work-section frame section-block" id="work" aria-labelledby="work-title">
            <div className="section-heading">
              <p className="eyebrow">{copy.work.eyebrow}</p>
              <h2 id="work-title">{copy.work.title}</h2>
              <p className="section-note">{copy.work.note}</p>
            </div>
            <div className="project-grid">
              <article className="project-card project-card--featured">
                <a
                  className="project-card-link"
                  href={FLCB_HASH}
                  onClick={(event) => {
                    event.preventDefault()
                    openFlcb()
                  }}
                >
                  <div className="project-visual project-visual--pcb">
                    <PcbPlaceholder
                      src={flcbProject.heroMedia.src}
                      alt={flcbProject.heroMedia.alt[locale]}
                      compact
                      figure={`N° ${flcbProject.index}`}
                      locale={locale}
                    />
                  </div>
                  <div className="project-meta">
                    <h3>{flcbProject.title} — {flcbProject.subtitle[locale]}</h3>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p>{copy.work.featuredSummary}</p>
                </a>
              </article>

              {upcomingProjects.map((number) => (
                <article className="project-card" key={number}>
                  <div className="project-visual">
                    <span className="project-number">N° {number}</span>
                    <span className="project-placeholder" aria-hidden="true">{number}</span>
                    <span className="project-status">{copy.work.upcomingBadge}</span>
                  </div>
                  <div className="project-meta">
                    <h3>{copy.work.upcomingTitle}</h3>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p>{copy.work.upcomingDesc}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-section frame section-block" id="about" aria-labelledby="about-title">
            <div className="section-heading">
              <p className="eyebrow">{copy.about.eyebrow}</p>
              <h2 id="about-title">{copy.about.title}</h2>
            </div>
            <div className="about-content">
              <p className="about-lead">{copy.about.lead}</p>
              <div className="about-details">
                <p>{copy.about.body}</p>
                <div className="discipline-list" aria-label={copy.about.disciplinesAria}>
                  {copy.about.disciplines.map((label, idx) => (
                    <span key={idx}>
                      <i>0{idx + 1}</i> {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="contact-section frame section-block" id="contact" aria-labelledby="contact-title">
            <div className="contact-index">
              <p className="eyebrow">{copy.contact.eyebrow}</p>
              <span>{copy.contact.badge}</span>
            </div>
            <div className="contact-copy">
              <h2 id="contact-title">{copy.contact.title}</h2>
              <p>{copy.contact.body}</p>
              <span className="contact-placeholder">{copy.contact.placeholder}</span>
            </div>
          </section>
        </main>
      )}

      <footer className="site-footer frame">
        <span>GABRIEL G. <i>© 2026</i></span>
        <span>{copy.footer.note}</span>
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          {copy.footer.backToTop}
        </a>
      </footer>
    </div>
  )
}

export default App
