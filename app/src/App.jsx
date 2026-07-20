import { useState } from 'react'
import { sites } from './data/sites'
import MainframeModel from './components/MainframeModel'
import DetailDrawer from './components/DetailDrawer'
import styles from './App.module.css'

export default function App() {
  const [activeSite, setActiveSite] = useState('milan')
  const [activeSlot, setActiveSlot] = useState(null)

  const site = sites[activeSite]

  function handleSlotClick(key) {
    setActiveSlot(prev => (prev === key ? null : key))
  }

  function handleSiteChange(id) {
    setActiveSite(id)
    setActiveSlot(null)
  }

  return (
    <div className={styles.root}>

      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoBadge}>IBM</span>
          <span className={styles.logoTitle}>Mainframe Digital Twin</span>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.siteChip} style={{ background: site.accentLight, color: site.accent }}>
            <span className={styles.chipDot} style={{ background: site.status === 'online' ? '#22c55e' : '#f59e0b' }} />
            {site.city} — {site.role}
          </div>
          <span className={styles.headerMeta}>SCRT · {site.msu.period}</span>
        </div>
      </header>

      {/* ── Topology: due cabinet affiancati ── */}
      <div className={styles.topology}>

        {/* Sito Milano */}
        <div
          className={`${styles.siteCard} ${activeSite === 'milan' ? styles.siteCardActive : styles.siteCardIdle}`}
          style={activeSite === 'milan' ? { boxShadow: `0 0 0 2px ${sites.milan.accent}, 0 8px 32px ${sites.milan.accent}22` } : {}}
          onClick={() => activeSite !== 'milan' && handleSiteChange('milan')}
        >
          <div className={styles.siteBadge} style={{ background: sites.milan.accentLight, color: sites.milan.accent }}>
            <span className={styles.badgeDot} style={{ background: '#22c55e' }} />
            Milano · Primary
          </div>
          <MainframeModel
            site={sites.milan}
            activeSlot={activeSite === 'milan' ? activeSlot : null}
            onSlotClick={activeSite === 'milan' ? handleSlotClick : () => {}}
            dimmed={false}
          />
        </div>

        {/* Connettore GDPS */}
        <div className={styles.connector}>
          <div className={styles.connLine} />
          <div className={styles.connPill}>GDPS Sync</div>
          <div className={styles.connLatency}>≤ 10 ms</div>
          <div className={styles.connLine} />
        </div>

        {/* Sito Roma */}
        <div
          className={`${styles.siteCard} ${activeSite === 'rome' ? styles.siteCardActive : styles.siteCardIdle}`}
          style={activeSite === 'rome' ? { boxShadow: `0 0 0 2px ${sites.rome.accent}, 0 8px 32px ${sites.rome.accent}22` } : {}}
          onClick={() => activeSite !== 'rome' && handleSiteChange('rome')}
        >
          <div className={styles.siteBadge} style={{ background: sites.rome.accentLight, color: sites.rome.accent }}>
            <span className={styles.badgeDot} style={{ background: '#f59e0b' }} />
            Roma · DR
          </div>
          <MainframeModel
            site={sites.rome}
            activeSlot={activeSite === 'rome' ? activeSlot : null}
            onSlotClick={activeSite === 'rome' ? handleSlotClick : () => {}}
            dimmed={false}
          />
        </div>

      </div>

      {/* ── Drawer dettaglio ── */}
      <DetailDrawer site={site} slot={activeSlot} />

    </div>
  )
}
