import { useEffect, useState } from 'react'
import './App.css'
import FlcbPage from './components/FlcbPage'
import PcbPlaceholder from './components/PcbPlaceholder'
import { flcbProject } from './data/flcb'

const upcomingProjects = ['02', '03']
const disciplines = ['01', '02', '03', '04']
const FLCB_HASH = '#project/flcb'

function isFlcbRoute() {
  return window.location.hash === FLCB_HASH
}

function App() {
  const [showFlcb, setShowFlcb] = useState<boolean>(() => isFlcbRoute())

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
          aria-label="Gabriel G., home"
          onClick={(event) => {
            if (showFlcb) {
              event.preventDefault()
              goHomeSection('#intro')
            }
          }}
        >
          <span className="brand-mark" aria-hidden="true">GG</span>
          <span>GABRIEL G.</span>
        </a>
        <nav aria-label="Main navigation">
          <a
            href="#work"
            onClick={(event) => {
              if (showFlcb) {
                event.preventDefault()
                goHomeSection('#work')
              }
            }}
          >
            Projets <span lang="en">/ Work</span>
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
            À propos <span lang="en">/ About</span>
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
            Contact
          </a>
        </nav>
        <span className="header-index">PORTFOLIO&nbsp; / &nbsp;2026</span>
      </header>

      {showFlcb ? (
        <FlcbPage onBack={() => goHomeSection('#work')} />
      ) : (
        <main>
          <section className="hero frame" id="intro" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow"><span className="status-dot" /> PORTFOLIO PERSONNEL&nbsp; / &nbsp;01—04</p>
              <h1 id="hero-title">Gabriel<br /><span>G.</span></h1>
              <p className="hero-role">Concepteur Général <span>/</span> <span lang="en">Creative Generalist</span></p>
              <p className="hero-intro">
                Je donne forme aux idées, des premiers croquis aux expériences abouties.
                <span lang="en">I shape ideas, from first sketches to finished experiences.</span>
              </p>
              <a className="text-link" href="#work">
                Découvrir les projets <span lang="en">/ Explore the work</span>
                <span className="link-arrow" aria-hidden="true">↘</span>
              </a>
            </div>

            <div className="hero-art" role="img" aria-label="Abstract graphic portfolio index">
              <div className="art-topline"><span>FIG. 001</span><span>DESIGN INDEX</span></div>
              <div className="art-grid">
                <span className="art-cross cross-one" aria-hidden="true">+</span>
                <span className="art-cross cross-two" aria-hidden="true">+</span>
                <div className="art-disc"><span>G</span></div>
                <div className="art-bar" />
                <span className="art-coordinate">LAT / LONG<br />COORDINATES</span>
                <span className="art-caption">FORM / FUNCTION<br />IDEA / IMPACT</span>
              </div>
              <div className="art-bottomline"><span>STUDIO NOTES</span><span>EST. 2026</span></div>
            </div>
            <div className="hero-foot"><span>FR / EN</span><span>SCROLL TO EXPLORE&nbsp; ↓</span><span>PERSONAL PORTFOLIO</span></div>
          </section>

          <section className="work-section frame section-block" id="work" aria-labelledby="work-title">
            <div className="section-heading">
              <p className="eyebrow">02&nbsp; / &nbsp;SELECTED WORK</p>
              <h2 id="work-title">Projets sélectionnés <span lang="en">/ Selected work</span></h2>
              <p className="section-note">Une sélection de projets personnels et techniques. <span lang="en">A selection of personal and technical projects.</span></p>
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
                      alt={flcbProject.heroMedia.altEn}
                      compact
                      figure={`N° ${flcbProject.index}`}
                    />
                  </div>
                  <div className="project-meta">
                    <h3>
                      {flcbProject.titleFr}{' '}
                      <span lang="en">/ {flcbProject.subtitleEn}</span>
                    </h3>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p>
                    Contrôleur d’éclairage décoratif sans fil — carte PCB sur mesure et interface web.
                    <span lang="en">Wireless decorative lighting controller — custom PCB and web interface.</span>
                  </p>
                </a>
              </article>

              {upcomingProjects.map((number) => (
                <article className="project-card" key={number}>
                  <div className="project-visual">
                    <span className="project-number">N° {number}</span>
                    <span className="project-placeholder" aria-hidden="true">{number}</span>
                    <span className="project-status">À COMPLÉTER&nbsp; / &nbsp;TO COME</span>
                  </div>
                  <div className="project-meta">
                    <h3>Nom du projet <span lang="en">/ Project title</span></h3>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p>Ajoutez une courte description du projet. <span lang="en">Add a short project description.</span></p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-section frame section-block" id="about" aria-labelledby="about-title">
            <div className="section-heading">
              <p className="eyebrow">03&nbsp; / &nbsp;PROFILE</p>
              <h2 id="about-title">À propos <span lang="en">/ About</span></h2>
            </div>
            <div className="about-content">
              <p className="about-lead">Une approche transversale, entre idée, image et expérience.</p>
              <div className="about-details">
                <p>Ajoutez ici quelques lignes sur votre parcours, votre approche et ce qui vous anime.</p>
                <p lang="en">Add a few lines about your background, your approach, and what drives your work.</p>
                <div className="discipline-list" aria-label="Disciplines to add">
                  {disciplines.map((number) => (
                    <span key={number}><i>{number}</i> Discipline à ajouter <b lang="en">/ Add a discipline</b></span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="contact-section frame section-block" id="contact" aria-labelledby="contact-title">
            <div className="contact-index">
              <p className="eyebrow">04&nbsp; / &nbsp;NEXT STEP</p>
              <span>OPEN<br />BRIEF</span>
            </div>
            <div className="contact-copy">
              <h2 id="contact-title">On imagine la suite ? <span lang="en">/ What’s next?</span></h2>
              <p>Ajoutez votre adresse e-mail ou vos liens de contact pour finaliser cette section.</p>
              <p lang="en">Add your email address or contact links to complete this section.</p>
              <span className="contact-placeholder">COORDONNÉES À AJOUTER&nbsp; / &nbsp;<span lang="en">CONTACT DETAILS TO ADD</span></span>
            </div>
          </section>
        </main>
      )}

      <footer className="site-footer frame">
        <span>GABRIEL G. <i>© 2026</i></span>
        <span>CONÇU AVEC INTENTION&nbsp; / &nbsp;<span lang="en">MADE WITH INTENTION</span></span>
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          RETOUR EN HAUT&nbsp; ↑
        </a>
      </footer>
    </div>
  )
}

export default App
