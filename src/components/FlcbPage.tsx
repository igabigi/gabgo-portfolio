import type { Locale } from '../data/content'
import { flcbProject } from '../data/flcb'
import PcbPlaceholder from './PcbPlaceholder'

interface FlcbPageProps {
  locale: Locale
  onBack: () => void
}

function FlcbPage({ locale, onBack }: FlcbPageProps) {
  const ui = flcbProject.ui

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
          {ui.back[locale]}
        </a>
        <span className="project-topbar-meta">
          {ui.projectLabel[locale]} {flcbProject.index} / {flcbProject.year}
        </span>
      </div>

      <section className="project-hero frame" aria-labelledby="flcb-title">
        <div className="project-hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            {flcbProject.status[locale]}
          </p>
          <h1 id="flcb-title">
            {flcbProject.title}
            <span>.</span>
          </h1>
          <p className="project-subtitle">{flcbProject.subtitle[locale]}</p>
          <p className="project-summary">{flcbProject.summary[locale]}</p>
        </div>

        <div className="project-splash">
          <div className="splash-frame-head">
            <span>{flcbProject.heroMedia.figure}</span>
            <span>{flcbProject.heroMedia.tag[locale]}</span>
          </div>
          <PcbPlaceholder
            src={flcbProject.heroMedia.src}
            alt={flcbProject.heroMedia.alt[locale]}
            figure={flcbProject.heroMedia.figure}
            locale={locale}
          />
          <div className="splash-frame-foot">
            <span>{flcbProject.heroMedia.caption[locale]}</span>
          </div>
        </div>
      </section>

      <section className="project-spec-strip frame" aria-label={ui.projectLabel[locale]}>
        {flcbProject.highlights.map((item) => (
          <div className="spec-cell" key={item.label.en}>
            <span className="spec-label">{item.label[locale]}</span>
            <strong className="spec-value">{item.value[locale]}</strong>
          </div>
        ))}
      </section>

      <section className="project-section frame" aria-labelledby="goal-title">
        <div className="project-section-grid">
          <div className="project-section-aside">
            <p className="eyebrow">{ui.goalEyebrow[locale]}</p>
            <h2 id="goal-title">{ui.goalTitle[locale]}</h2>
          </div>
          <div className="project-prose">
            {flcbProject.goal[locale].map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            <aside className="ip-notice" aria-label={ui.ipTag[locale]}>
              <span className="ip-notice-tag">{ui.ipTag[locale]}</span>
              <p>{ui.ipBody[locale]}</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="project-section frame" aria-labelledby="architecture-title">
        <div className="section-heading">
          <p className="eyebrow">{ui.pillarsEyebrow[locale]}</p>
          <h2 id="architecture-title">{ui.pillarsTitle[locale]}</h2>
          <p className="section-note">{ui.pillarsNote[locale]}</p>
        </div>

        <div className="pillar-grid">
          {flcbProject.pillars.map((pillar) => (
            <article className="pillar-card" key={pillar.number}>
              <span className="pillar-number">{pillar.number}</span>
              <h3>{pillar.title[locale]}</h3>
              <p>{pillar.description[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-section frame" aria-labelledby="gallery-title">
        <div className="section-heading">
          <p className="eyebrow">{ui.galleryEyebrow[locale]}</p>
          <h2 id="gallery-title">{ui.galleryTitle[locale]}</h2>
          <p className="section-note">{ui.galleryNote[locale]}</p>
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
                  <img src={item.src} alt={item.alt[locale]} />
                ) : (
                  <>
                    <span className="gallery-watermark" aria-hidden="true">
                      {item.figure.replace('FIG. ', '')}
                    </span>
                    <span className="gallery-tag">{item.tag[locale]}</span>
                  </>
                )}
              </div>
              <figcaption className="gallery-caption">
                <strong>{item.title[locale]}</strong>
                <p>{item.caption[locale]}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="project-section project-next frame" aria-labelledby="next-title">
        <div className="project-section-grid">
          <div className="project-section-aside">
            <p className="eyebrow">{ui.nextEyebrow[locale]}</p>
            <h2 id="next-title">{ui.nextTitle[locale]}</h2>
          </div>
          <ul className="next-list">
            {flcbProject.nextSteps[locale].map((step, idx) => (
              <li key={idx}>
                <span className="next-index">0{idx + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default FlcbPage
