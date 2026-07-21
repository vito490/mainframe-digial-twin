import { useState } from 'react'
import { months, softwareCatalogue } from '../data/sites'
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

// ── Category colour map ──────────────────────────────────────────────────────
const CAT_COLORS = {
  'Operating System': '#0f62fe',
  'Security':         '#dc2626',
  'HA / DR':          '#7c3aed',
  'Database':         '#15803d',
  'Transaction Mgr':  '#b45309',
  'Messaging':        '#0369a1',
  'API Gateway':      '#0891b2',
  'Monitoring':       '#9333ea',
  'Scheduler':        '#ca8a04',
  'Analytics':        '#0284c7',
  'Container Orch.':  '#15803d',
  'Dev Tools':        '#6d28d9',
}

function SoftwareModal({ lpar, accent, onClose }) {
  const swList = (lpar.software || []).map(id => softwareCatalogue[id]).filter(Boolean)

  // Group by category
  const groups = {}
  swList.forEach(sw => {
    if (!groups[sw.category]) groups[sw.category] = []
    groups[sw.category].push(sw)
  })

  return (
    <div className={styles.swOverlay} onClick={onClose}>
      <div className={styles.swModal} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.swModalHeader} style={{ borderBottom: `2px solid ${accent}` }}>
          <div>
            <span className={styles.swModalTitle}>{lpar.name}</span>
            <span className={styles.swModalSub}>&nbsp;— {lpar.type} · {swList.length} software installati</span>
          </div>
          <button className={styles.swClose} onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div className={styles.swModalBody}>
          {Object.entries(groups).map(([cat, items]) => (
            <div key={cat} className={styles.swGroup}>
              <div className={styles.swGroupLabel} style={{ color: CAT_COLORS[cat] || '#57606a' }}>
                {cat}
              </div>
              <div className={styles.swCards}>
                {items.map(sw => (
                  <div key={sw.id} className={styles.swCard}>
                    <div className={styles.swCardTop}>
                      <span className={styles.swName}>{sw.name}</span>
                      <span className={styles.swVersion} style={{ background: (CAT_COLORS[sw.category] || '#57606a') + '18', color: CAT_COLORS[sw.category] || '#57606a' }}>
                        v{sw.version}
                      </span>
                    </div>
                    <div className={styles.swDesc}>{sw.description}</div>
                    {sw.requires.length > 0 && (
                      <div className={styles.swDeps}>
                        Requires: {sw.requires.map(r => softwareCatalogue[r]?.name || r).join(', ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function LparsPanel({ site }) {
  const [selectedLpar, setSelectedLpar] = useState(null)

  return (
    <>
      <table className={styles.lparTable}>
        <thead>
          <tr>
            <th>LPAR</th>
            <th>Tipo</th>
            <th>MSU Med.</th>
            <th>% tot</th>
            <th>Utilizzo</th>
            <th>Status</th>
            <th>SW</th>
          </tr>
        </thead>
        <tbody>
          {site.lpars.map(l => (
            <tr
              key={l.name}
              className={styles.lparRow}
              onClick={() => setSelectedLpar(l)}
              title={`Clicca per vedere i software di ${l.name}`}
            >
              <td><strong className={styles.lparName} style={{ color: site.accent }}>{l.name}</strong></td>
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
              <td>
                <span className={styles.swBadge} style={{ background: site.accentLight, color: site.accent }}>
                  {(l.software || []).length}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedLpar && (
        <SoftwareModal
          lpar={selectedLpar}
          accent={site.accent}
          onClose={() => setSelectedLpar(null)}
        />
      )}
    </>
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
