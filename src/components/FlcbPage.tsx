import { flcbProject } from '../data/flcb'
import PcbPlaceholder from './PcbPlaceholder'

interface FlcbPageProps {
  onBack: () => void
}

function FlcbPage({ onBack }: FlcbPageProps) {
  return (
    <main className="project-page">
      <div className="project-topbar frame">
        <a
          className="back-link"
          href="#work"
          onClick={(event) => {
            event.preventDefault()
            onBack()
          }}
        >
          <span aria-hidden="true">←</span>
          Retour aux projets <span lang="en">/ Back to work</span>
        </a>
        <span className="project-topbar-meta">
          PROJET {flcbProject.index}&nbsp; / &nbsp;{flcbProject.year}
        </span>
      </div>

      <section className="project-hero frame" aria-labelledby="flcb-title">
        <div className="project-hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            {flcbProject.statusFr}&nbsp; / &nbsp;<span lang="en">{flcbProject.statusEn}</span>
          </p>
          <h1 id="flcb-title">
            {flcbProject.titleFr}
            <span>.</span>
          </h1>
          <p className="project-subtitle">
            {flcbProject.subtitleFr}{' '}
            <span lang="en">/ {flcbProject.subtitleEn}</span>
          </p>
          <p className="project-summary">
            {flcbProject.summaryFr}
            <span lang="en">{flcbProject.summaryEn}</span>
          </p>
        </div>

        <div className="project-splash">
          <div className="splash-frame-head">
            <span>{flcbProject.heroMedia.figure}</span>
            <span>{flcbProject.heroMedia.tag}</span>
          </div>
          <PcbPlaceholder
            src={flcbProject.heroMedia.src}
            alt={flcbProject.heroMedia.altEn}
            figure={flcbProject.heroMedia.figure}
          />
          <div className="splash-frame-foot">
            <span>{flcbProject.heroMedia.captionFr}</span>
            <span lang="en">{flcbProject.heroMedia.captionEn}</span>
          </div>
        </div>
      </section>

      <section className="project-spec-strip frame" aria-label="Project overview details">
        {flcbProject.highlights.map((item) => (
          <div className="spec-cell" key={item.labelEn}>
            <span className="spec-label">
              {item.labelFr} <b lang="en">/ {item.labelEn}</b>
            </span>
            <strong className="spec-value">{item.valueFr}</strong>
            <span className="spec-value-en" lang="en">{item.valueEn}</span>
          </div>
        ))}
      </section>

      <section className="project-section frame" aria-labelledby="goal-title">
        <div className="project-section-grid">
          <div className="project-section-aside">
            <p className="eyebrow">01&nbsp; / &nbsp;OBJECTIF</p>
            <h2 id="goal-title">
              Le projet <span lang="en">/ The goal</span>
            </h2>
          </div>
          <div className="project-prose">
            {flcbProject.goalFr.map((paragraph, idx) => (
              <div className="prose-pair" key={idx}>
                <p>{paragraph}</p>
                <p lang="en">{flcbProject.goalEn[idx]}</p>
              </div>
            ))}
            <aside className="ip-notice" aria-label="Intellectual property notice">
              <span className="ip-notice-tag">NOTE&nbsp; / &nbsp;IP &amp; PRIVACY</span>
              <p>
                Par souci de confidentialité, cette page présente uniquement la vision
                et l’architecture générale du projet. Les schémas, plans de circuit et
                détails techniques internes ne sont pas publiés ici.
                <span lang="en">
                  For confidentiality, this page covers only the vision and high-level
                  architecture. Schematics, board layouts, and internal technical
                  details are intentionally omitted.
                </span>
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="project-section frame" aria-labelledby="architecture-title">
        <div className="section-heading">
          <p className="eyebrow">02&nbsp; / &nbsp;APPROCHE</p>
          <h2 id="architecture-title">
            Piliers du système <span lang="en">/ System pillars</span>
          </h2>
          <p className="section-note">
            Une vue d’ensemble des trois couches qui composent le projet et de son évolution future.
            <span lang="en">A high-level view of the core layers behind the project and its modular direction.</span>
          </p>
        </div>

        <div className="pillar-grid">
          {flcbProject.pillars.map((pillar) => (
            <article className="pillar-card" key={pillar.number}>
              <span className="pillar-number">N° {pillar.number}</span>
              <h3>
                {pillar.titleFr}
                <span lang="en">/ {pillar.titleEn}</span>
              </h3>
              <p>{pillar.descriptionFr}</p>
              <p className="pillar-en" lang="en">{pillar.descriptionEn}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-section frame" aria-labelledby="gallery-title">
        <div className="section-heading">
          <p className="eyebrow">03&nbsp; / &nbsp;GALERIE</p>
          <h2 id="gallery-title">
            Aperçus visuels <span lang="en">/ Visual placeholders</span>
          </h2>
          <p className="section-note">
            Images temporaires en attendant la sélection finale de photos et du GIF rotatif de la carte.
            <span lang="en">Temporary placeholder slots ready to be replaced with your own photos and rotating PCB GIF.</span>
          </p>
        </div>

        <div className="gallery-grid">
          {flcbProject.gallery.map((item) => (
            <figure
              className={`gallery-item ${item.aspect === 'wide' ? 'gallery-item--wide' : ''}`}
              key={item.id}
            >
              <div className="gallery-visual">
                <span className="gallery-fig">{item.figure}</span>
                {item.src ? (
                  <img src={item.src} alt={item.altEn} />
                ) : (
                  <>
                    <span className="gallery-watermark" aria-hidden="true">
                      {item.figure.replace('FIG. ', '')}
                    </span>
                    <span className="gallery-tag">{item.tag}</span>
                  </>
                )}
              </div>
              <figcaption className="gallery-caption">
                <div>
                  <strong>{item.titleFr}</strong>{' '}
                  <span lang="en">/ {item.titleEn}</span>
                </div>
                <p>
                  {item.captionFr}{' '}
                  <span lang="en">{item.captionEn}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="project-section project-next frame" aria-labelledby="next-title">
        <div className="project-section-grid">
          <div className="project-section-aside">
            <p className="eyebrow">04&nbsp; / &nbsp;SUITE</p>
            <h2 id="next-title">
              Prochaines étapes <span lang="en">/ What’s next</span>
            </h2>
          </div>
          <ul className="next-list">
            {flcbProject.nextStepsFr.map((step, idx) => (
              <li key={idx}>
                <span className="next-index">0{idx + 1}</span>
                <div>
                  <p>{step}</p>
                  <p lang="en">{flcbProject.nextStepsEn[idx]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default FlcbPage
