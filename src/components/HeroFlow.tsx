interface HeroFlowProps {
  ariaLabel: string
  pcbLabel: string
  wirelessLabel: string
  webLabel: string
}

/**
 * Minimal industrial diagram showing the hardware → wireless → web workflow
 * visually instead of using hero body copy.
 */
function HeroFlow({ ariaLabel, pcbLabel, wirelessLabel, webLabel }: HeroFlowProps) {
  return (
    <div className="hero-flow" role="img" aria-label={ariaLabel}>
      <div className="flow-grid" aria-hidden="true">
        <div className="flow-node">
          <div className="flow-icon">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="14" width="44" height="36" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="15" cy="19" r="2" stroke="var(--signal)" strokeWidth="1.5" />
              <circle cx="49" cy="19" r="2" stroke="var(--signal)" strokeWidth="1.5" />
              <circle cx="15" cy="45" r="2" stroke="var(--signal)" strokeWidth="1.5" />
              <circle cx="49" cy="45" r="2" stroke="var(--signal)" strokeWidth="1.5" />
              <rect x="23" y="25" width="16" height="14" fill="currentColor" />
              <path d="M39 29H46M39 35H46M18 32H23M31 20V25M31 39V44" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <span className="flow-label">{pcbLabel}</span>
        </div>

        <div className="flow-link">
          <span className="flow-line" />
          <span className="flow-pulse" />
        </div>

        <div className="flow-node">
          <div className="flow-icon">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="40" r="4" fill="var(--signal)" />
              <path
                d="M23 33C25.4 30.6 28.6 29.2 32 29.2C35.4 29.2 38.6 30.6 41 33"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
              />
              <path
                d="M17 26.5C21 22.5 26.3 20.2 32 20.2C37.7 20.2 43 22.5 47 26.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
              />
              <path d="M32 44V52M24 52H40" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </div>
          <span className="flow-label">{wirelessLabel}</span>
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
