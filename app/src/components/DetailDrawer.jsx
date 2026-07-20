import { months } from '../data/sites'
import styles from './DetailDrawer.module.css'

const ENGINE_COLORS = {
  CP:   '#0f62fe',
  zIIP: '#7c3aed',
  IFL:  '#0891b2',
  ICF:  '#64748b',
}

function MsuPanel({ site }) {
  const { msu } = site
  const maxVal = Math.max(...msu.trendPeak)
  return (
    <>
      <div className={styles.kpis}>
        {[
          { label: 'MSU Mediana', value: msu.median.toLocaleString(), unit: 'MSU' },
          { label: 'MSU Peak', value: msu.peak.toLocaleString(), unit: 'MSU' },
          { label: 'MSU Billable', value: msu.billable.toLocaleString(), unit: 'MSU' },
          { label: 'Utilizzo', value: msu.utilPct, unit: '%' },
        ].map(k => (
          <div key={k.label} className={styles.kpi}>
            <div className={styles.kpiLabel}>{k.label}</div>
            <div className={styles.kpiValue}>{k.value}<span className={styles.kpiUnit}>{k.unit}</span></div>
          </div>
        ))}
      </div>
      <div className={styles.chartWrap}>
        <div className={styles.chartTitle}>Andamento MSU — 12 mesi ({msu.period})</div>
        <div className={styles.bars}>
          {msu.trend.map((v, i) => (
            <div key={i} className={styles.barCol}>
              <div
                className={styles.barFill}
                style={{
                  height: `${(v / maxVal) * 100}%`,
                  background: site.accent,
                  opacity: 0.5,
                }}
              />
              <div
                className={styles.barFill}
                style={{
                  height: `${((msu.trendPeak[i] - v) / maxVal) * 100}%`,
                  background: site.accent,
                  opacity: 0.2,
                }}
              />
              <span className={styles.barLbl}>{months[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 10, fontSize: 12, color: '#57606a' }}>
        zIIP Offload: <strong>{msu.ziipOffloadPct}%</strong> &nbsp;·&nbsp;
        MLC Programs: <strong>{msu.mlcPrograms}</strong> &nbsp;·&nbsp;
        Periodo: <strong>{msu.period}</strong>
      </div>
    </>
  )
}

function EnginesPanel({ site }) {
  return (
    <div className={styles.engines}>
      {site.engines.map(e => (
        <div key={e.type} className={styles.engineCard}>
          <div
            className={styles.engineBadge}
            style={{ background: ENGINE_COLORS[e.type] || '#64748b' }}
          >
            {e.type}
          </div>
          <div className={styles.engineInfo}>
            <div className={styles.engineCount}>{e.count}</div>
            <div className={styles.engineLabel}>{e.label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function LparsPanel({ site }) {
  return (
    <table className={styles.lparTable}>
      <thead>
        <tr>
          <th>LPAR</th>
          <th>Tipo</th>
          <th>MSU Med.</th>
          <th>% tot</th>
          <th>Utilizzo</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {site.lpars.map(l => (
          <tr key={l.name}>
            <td><strong>{l.name}</strong></td>
            <td>{l.type}</td>
            <td>{l.msuMedian}</td>
            <td>{l.pct}%</td>
            <td>
              <div style={{ width: 80 }}>
                <div
                  className={styles.bar}
                  style={{ width: `${l.pct * 2}%`, background: site.accent }}
                />
              </div>
            </td>
            <td>
              <span className={`${styles.dot} ${l.status === 'active' ? styles.dotGreen : styles.dotYellow}`} />
              {l.status}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function PowerPanel({ site }) {
  const { power } = site
  return (
    <div className={styles.powerGrid}>
      {[
        { label: 'Consumo Mainframe', value: `${power.siteKw} kW` },
        { label: 'Consumo Sito', value: `${power.totalKw} kW` },
        { label: 'PUE', value: power.pue },
        { label: 'Quota Mainframe', value: `${power.sharePct}%` },
      ].map(k => (
        <div key={k.label} className={styles.kpi}>
          <div className={styles.kpiLabel}>{k.label}</div>
          <div className={styles.kpiValue}>{k.value}</div>
        </div>
      ))}
    </div>
  )
}

const PANELS = {
  msu:     { title: 'Consumi SCRT — MSU', Component: MsuPanel },
  engines: { title: 'Configurazione Motori', Component: EnginesPanel },
  lpars:   { title: 'Ripartizione LPAR', Component: LparsPanel },
  power:   { title: 'Consumo Energetico', Component: PowerPanel },
}

export default function DetailDrawer({ site, slot }) {
  if (!slot) return null
  const { title, Component } = PANELS[slot] || {}
  if (!Component) return null
  return (
    <div className={styles.drawer}>
      <div className={styles.drawerTitle}>{title}</div>
      <Component site={site} />
    </div>
  )
}
