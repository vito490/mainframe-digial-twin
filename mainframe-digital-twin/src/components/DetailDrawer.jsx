import styles from './DetailDrawer.module.css';
import { MONTHS_IT } from '../data/sites';

// ── Tiny inline bar ──
function Bar({ pct, color = '#0f62fe' }) {
  return (
    <div className={styles.barTrack}>
      <div className={styles.barFill} style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

// ── MSU detail panel ──
function MsuPanel({ site }) {
  const { msu, accent } = site;
  const months = MONTHS_IT;

  // Normalize trend values for SVG (max = peak max)
  const maxVal = Math.max(...msu.trendPeak, 1);
  const W = 520, H = 100, PAD = 8;
  const toX = (i) => PAD + (i / 11) * (W - PAD * 2);
  const toY = (v) => H - PAD - ((v / maxVal) * (H - PAD * 2));

  const peakPts  = msu.trendPeak.map((v, i) => `${toX(i)},${toY(v)}`).join(' ');
  const medPts   = msu.trend.map((v, i) => `${toX(i)},${toY(v)}`).join(' ');
  const areaFill = [
    ...msu.trendPeak.map((v, i) => `${toX(i)},${toY(v)}`),
    `${toX(11)},${H - PAD}`, `${toX(0)},${H - PAD}`,
  ].join(' ');

  return (
    <div className={styles.panelBody}>
      <div className={styles.kpiRow}>
        <div className={styles.kpiCard} style={{ borderTopColor: accent }}>
          <div className={styles.kpiLabel}>MSU Median (SCRT)</div>
          <div className={styles.kpiVal}>{msu.median.toLocaleString()}</div>
          <div className={styles.kpiSub}>4-hour rolling avg · {msu.period}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>MSU Peak</div>
          <div className={styles.kpiVal}>{msu.peak.toLocaleString()}</div>
          <div className={styles.kpiSub}>Picco mensile</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Programmi MLC</div>
          <div className={styles.kpiVal}>{msu.mlcPrograms}</div>
          <div className={styles.kpiSub}>Software MLC attivi</div>
        </div>
      </div>

      <div className={styles.barSection}>
        <div className={styles.barRow}>
          <span>Utilizzo MSU — {msu.utilPct}%</span>
          <span>{msu.median.toLocaleString()} / {msu.peak.toLocaleString()}</span>
        </div>
        <Bar pct={msu.utilPct} color={accent} />
      </div>
      <div className={styles.barSection}>
        <div className={styles.barRow}>
          <span>zIIP offload — {msu.ziipOffloadPct}%</span>
          <span>riduzione costo SW</span>
        </div>
        <Bar pct={msu.ziipOffloadPct} color="#16a34a" />
      </div>

      {/* Trend chart */}
      <div className={styles.chartWrap}>
        <div className={styles.chartTitle}>Andamento MSU — ultimi 12 mesi</div>
        <svg viewBox={`0 0 ${W} ${H}`} className={styles.chartSvg} preserveAspectRatio="none">
          {/* Area under peak */}
          <polygon points={areaFill} fill={accent} opacity="0.08" />
          {/* Peak line */}
          <polyline points={peakPts} fill="none" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
          {/* Median line dashed */}
          <polyline points={medPts}  fill="none" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="5 3" strokeLinejoin="round" />
        </svg>
        <div className={styles.chartMonths}>
          {months.map((m) => <span key={m}>{m}</span>)}
        </div>
        <div className={styles.chartLegend}>
          <span><em style={{ background: accent }} />Peak MSU</span>
          <span><em style={{ background: '#7c3aed', borderTop: '2px dashed #7c3aed', background: 'none' }} />Median SCRT</span>
        </div>
      </div>

      <div className={styles.note}>
        Fonte: <strong>Sub-Capacity Reporting Tool (SCRT)</strong> · aggiornato mensilmente
      </div>
    </div>
  );
}

// ── Engine detail panel ──
function EnginePanel({ site }) {
  const total = site.engines.reduce((s, e) => s + e.count, 0);
  return (
    <div className={styles.panelBody}>
      <div className={styles.engineGrid}>
        {site.engines.map((e) => (
          <div key={e.type} className={styles.engineCard}>
            <div className={styles.engineType}>{e.type}</div>
            <div className={styles.engineLabel}>{e.label}</div>
            <div className={styles.engineCount} style={{ color: site.accent }}>{e.count}</div>
          </div>
        ))}
      </div>
      <div className={styles.note}>
        Totale motori installati: <strong>{total}</strong> ·
        Setup da config hardware · aggiornato con dati SCRT
      </div>
    </div>
  );
}

// ── LPAR detail panel ──
function LparPanel({ site }) {
  const STATUS_STYLE = {
    Active:  { bg: '#dcfce7', color: '#15803d' },
    Watch:   { bg: '#fef9c3', color: '#92400e' },
    Standby: { bg: '#f5f3ff', color: '#6d28d9' },
  };
  return (
    <div className={styles.panelBody}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>LPAR</th><th>Tipo</th><th>MSU Median</th><th>% Cap.</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {site.lpars.map((lp) => {
            const st = STATUS_STYLE[lp.status] ?? STATUS_STYLE.Standby;
            return (
              <tr key={lp.name}>
                <td><strong>{lp.name}</strong></td>
                <td>{lp.type}</td>
                <td>{lp.msuMedian ?? '—'}</td>
                <td>{lp.pct ? `${lp.pct}%` : '—'}</td>
                <td>
                  <span className={styles.pill} style={{ background: st.bg, color: st.color }}>
                    {lp.status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ── Power detail panel ──
function PowerPanel({ site }) {
  const { power, accent } = site;
  return (
    <div className={styles.panelBody}>
      <div className={styles.powerGrid}>
        <div className={styles.powerCard} style={{ borderTopColor: accent }}>
          <div className={styles.powerLabel}>Questo sito</div>
          <div className={styles.powerVal}>{power.siteKw} <span>kW</span></div>
        </div>
        <div className={styles.powerCard}>
          <div className={styles.powerLabel}>Totale infrastruttura</div>
          <div className={styles.powerVal}>{power.totalKw} <span>kW</span></div>
          <div className={styles.powerSub}>Milano + Roma</div>
        </div>
      </div>
      <div className={styles.barSection} style={{ marginTop: 16 }}>
        <div className={styles.barRow}>
          <span>Quota sito — {power.sharePct}%</span>
          <span>{power.siteKw} kW</span>
        </div>
        <Bar pct={power.sharePct} color={accent} />
      </div>
      <div className={styles.note}>PUE Data Center: <strong>{power.pue}</strong></div>
    </div>
  );
}

// ── Drawer shell ──
const DRAWER_META = {
  msu:    { title: 'MSU & Consumi SCRT',   Panel: MsuPanel    },
  engine: { title: 'Motori & Configurazione', Panel: EnginePanel },
  lpar:   { title: 'LPAR Breakdown',        Panel: LparPanel   },
  power:  { title: 'Potenza & Energia',      Panel: PowerPanel  },
};

export default function DetailDrawer({ site, activeZone, onClose }) {
  if (!activeZone) return null;
  const { title, Panel } = DRAWER_META[activeZone];
  return (
    <div className={styles.drawer} role="region" aria-label={title}>
      <div className={styles.header} style={{ borderTopColor: site.accent }}>
        <span className={styles.headerTitle}>{title}</span>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Chiudi">✕</button>
      </div>
      <Panel site={site} />
    </div>
  );
}
