import styles from './MainframeModel.module.css';

const ZONES = [
  { id: 'msu',    icon: '▣', label: 'MSU / Consumi',  color: '#dbeafe', textColor: '#1e40af' },
  { id: 'engine', icon: '◈', label: 'Motori',          color: '#ede9fe', textColor: '#5b21b6' },
  { id: 'lpar',   icon: '◫', label: 'LPARs',           color: '#dcfce7', textColor: '#15803d' },
  { id: 'power',  icon: '◉', label: 'Potenza',         color: '#fef9c3', textColor: '#92400e' },
];

export default function MainframeModel({ site, activeZone, onZoneClick }) {
  const accent      = site.accent;
  const accentLight = site.accentLight;
  const totalEngines = site.engines.reduce((s, e) => s + e.count, 0);

  const zoneValues = {
    msu:    `${site.msu.median.toLocaleString()} MSU`,
    engine: `${totalEngines} eng.`,
    lpar:   `${site.lpars.length} LPARs`,
    power:  `${site.power.siteKw} kW`,
  };

  return (
    <div className={styles.scene}>
      <div className={styles.cabinet} style={{ '--accent': accent, '--accent-light': accentLight }}>

        {/* Top face */}
        <div className={styles.faceTop} />

        {/* Right face — vents */}
        <div className={styles.faceRight}>
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className={styles.vent} style={{ top: 16 + i * 17 }} />
          ))}
        </div>

        {/* Front face — clickable zones */}
        <div className={styles.faceFront}>
          {ZONES.map((z) => {
            const isActive = activeZone === z.id;
            return (
              <button
                key={z.id}
                className={`${styles.zone} ${isActive ? styles.zoneActive : ''}`}
                style={{ background: z.color, '--zone-text': z.textColor }}
                onClick={() => onZoneClick(z.id)}
                aria-pressed={isActive}
              >
                <span className={styles.zoneIcon} style={{ color: z.textColor }}>{z.icon}</span>
                <span className={styles.zoneBody}>
                  <span className={styles.zoneName} style={{ color: z.textColor }}>{z.label}</span>
                  <span className={styles.zoneVal}>{zoneValues[z.id]}</span>
                </span>
              </button>
            );
          })}

          {/* Status lights */}
          <div className={styles.lightsStrip}>
            <div className={`${styles.light} ${styles.green}`} />
            <div className={`${styles.light} ${styles.blue}`}  style={{ background: accent }} />
            <div className={`${styles.light} ${styles.green}`} />
            <div className={`${styles.light} ${styles.off}`}   />
            <div className={`${styles.light} ${styles.green}`} />
            <div className={`${styles.light} ${styles.off}`}   />
          </div>

          {/* IBM Z label */}
          <div className={styles.ibmLabel} style={{ color: accent }}>IBM Z</div>
        </div>

      </div>

      {/* Ground shadow */}
      <div className={styles.shadow} />
    </div>
  );
}
