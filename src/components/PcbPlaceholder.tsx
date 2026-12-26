interface PcbPlaceholderProps {
  /** Optional path to the real rotating PCB GIF. When set, replaces the animated placeholder. */
  src?: string | null
  alt?: string
  compact?: boolean
  figure?: string
}

/**
 * Displays the rotating PCB GIF when provided, or a stylized rotating 3D PCB
 * placeholder matching the portfolio's editorial grid aesthetic.
 */
function PcbPlaceholder({
  src = null,
  alt = 'Rotating FLCB PCB',
  compact = false,
  figure = 'FIG. 001',
}: PcbPlaceholderProps) {
  if (src) {
    return (
      <div className={`pcb-stage ${compact ? 'pcb-stage--compact' : ''}`}>
        <img className="pcb-gif" src={src} alt={alt} />
        <span className="pcb-corner-tl">{figure}</span>
        <span className="pcb-corner-br">FLCB / PCB GIF</span>
      </div>
    )
  }

  return (
    <div
      className={`pcb-stage pcb-stage--placeholder ${compact ? 'pcb-stage--compact' : ''}`}
      role="img"
      aria-label="Placeholder for rotating PCB GIF"
    >
      <span className="pcb-corner-tl">{figure}</span>
      <span className="pcb-corner-tr">GIF / 360°</span>
      <span className="pcb-cross pcb-cross--tl" aria-hidden="true">+</span>
      <span className="pcb-cross pcb-cross--br" aria-hidden="true">+</span>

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
            <span className="pcb-silkscreen pcb-silkscreen--back">REV. —</span>
          </div>
        </div>
      </div>

      <div className="pcb-status-pill">
        <span>PLACEHOLDER</span>
        <b>/</b>
        <span>ROTATING PCB GIF</span>
      </div>
    </div>
  )
}

export default PcbPlaceholder
