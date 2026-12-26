import type { Locale } from '../data/content'

interface PcbPlaceholderProps {
  /** Optional path to the real rotating PCB GIF. When set, replaces the animated placeholder. */
  src?: string | null
  alt?: string
  compact?: boolean
  figure?: string
  locale?: Locale
}

/**
 * Displays the rotating PCB GIF when provided, or a clean industrial rotating
 * 3D PCB placeholder matching the portfolio theme.
 */
function PcbPlaceholder({
  src = null,
  alt = 'Rotating FLCB PCB',
  compact = false,
  figure = 'FIG. 001',
  locale = 'fr',
}: PcbPlaceholderProps) {
  const badgeText =
    locale === 'fr' ? 'GIF PCB À VENIR' : 'ROTATING PCB GIF'

  if (src) {
    return (
      <div className={`pcb-stage ${compact ? 'pcb-stage--compact' : ''}`}>
        <img className="pcb-gif" src={src} alt={alt} />
        <span className="pcb-corner-tl">{figure}</span>
        <span className="pcb-corner-br">FLCB</span>
      </div>
    )
  }

  return (
    <div
      className={`pcb-stage pcb-stage--placeholder ${compact ? 'pcb-stage--compact' : ''}`}
      role="img"
      aria-label={badgeText}
    >
      <span className="pcb-corner-tl">{figure}</span>
      <span className="pcb-corner-tr">360°</span>

      <div className="pcb-turntable" aria-hidden="true">
        <div className="pcb-card">
          <div className="pcb-card-face pcb-card-front">
            <span className="pcb-hole pcb-hole--tl" />
            <span className="pcb-hole pcb-hole--tr" />
            <span className="pcb-hole pcb-hole--bl" />
            <span className="pcb-hole pcb-hole--br" />
            <span className="pcb-chip" />
            <span className="pcb-trace pcb-trace--a" />
            <span className="pcb-trace pcb-trace--b" />
            <span className="pcb-trace pcb-trace--c" />
            <span className="pcb-pads">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="pcb-silkscreen">FLCB</span>
          </div>
          <div className="pcb-card-face pcb-card-back">
            <span className="pcb-hole pcb-hole--tl" />
            <span className="pcb-hole pcb-hole--tr" />
            <span className="pcb-hole pcb-hole--bl" />
            <span className="pcb-hole pcb-hole--br" />
            <span className="pcb-back-grid" />
            <span className="pcb-silkscreen pcb-silkscreen--back">FLCB</span>
          </div>
        </div>
      </div>

      <span className="pcb-status-pill">{badgeText}</span>
    </div>
  )
}

export default PcbPlaceholder
