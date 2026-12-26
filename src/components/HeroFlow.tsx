interface HeroFlowProps {
  ariaLabel: string
  mechLabel: string
  pcbLabel: string
  webLabel: string
}

/**
 * Minimal industrial diagram showing the mechanics/3D → PCB → web workflow
 * visually, leading with mechanical design and 3D printing.
 */
function HeroFlow({ ariaLabel, mechLabel, pcbLabel, webLabel }: HeroFlowProps) {
  return (
    <div className="hero-flow" role="img" aria-label={ariaLabel}>
      <div className="flow-grid" aria-hidden="true">
        <div className="flow-node">
          <div className="flow-icon">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M32 10L50 20V40L32 50L14 40V20L32 10Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="miter"
              />
              <path d="M14 20L32 30L50 20" stroke="currentColor" strokeWidth="1.5" />
              <path d="M32 30V50" stroke="currentColor" strokeWidth="1.5" />
              <path d="M14 26.5L32 36.5L50 26.5" stroke="var(--signal)" strokeWidth="1.5" />
              <path d="M14 33L32 43L50 33" stroke="currentColor" strokeWidth="1.25" opacity="0.65" />
              <path d="M27 10L32 14L37 10" stroke="var(--signal)" strokeWidth="1.75" />
            </svg>
          </div>
          <span className="flow-label">{mechLabel}</span>
        </div>

        <div className="flow-link">
          <span className="flow-line" />
          <span className="flow-pulse" />
        </div>

        <div className="flow-node">
          <div className="flow-icon">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="14" width="44" height="36" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="15" cy="19" r="2" stroke="var(--signal)" strokeWidth="1.5" />
              <circle cx="49" cy="19" r="2" stroke="var(--signal)" strokeWidth="1.5" />
              <circle cx="15" cy="45" r="2" stroke="var(--signal)" strokeWidth="1.5" />
              <circle cx="49" cy="45" r="2" stroke="var(--signal)" strokeWidth="1.5" />
              <rect x="23" y="25" width="16" height="14" fill="currentColor" />
              <path
                d="M39 29H46M39 35H46M18 32H23M31 20V25M31 39V44"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <span className="flow-label">{pcbLabel}</span>
        </div>

        <div className="flow-link">
          <span className="flow-line" />
          <span className="flow-pulse flow-pulse--delayed" />
        </div>

        <div className="flow-node">
          <div className="flow-icon">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="14" width="44" height="36" stroke="currentColor" strokeWidth="1.75" />
              <path d="M10 23H54" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="15" cy="18.5" r="1.5" fill="var(--signal)" />
              <rect x="16" y="30" width="14" height="6" stroke="currentColor" strokeWidth="1.5" />
              <rect x="34" y="30" width="14" height="6" fill="var(--signal)" />
              <path d="M16 42H36M42 42H48" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </div>
          <span className="flow-label">{webLabel}</span>
        </div>
      </div>
    </div>
  )
}

export default HeroFlow
