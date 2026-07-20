import { useState } from 'react';
import styles from './App.module.css';
import { SITES } from './data/sites';
import SiteSelector from './components/SiteSelector';
import MainframeModel from './components/MainframeModel';
import SiteLink from './components/SiteLink';
import DetailDrawer from './components/DetailDrawer';

export default function App() {
  const [activeSiteId, setActiveSiteId] = useState('milan');
  const [activeZone,   setActiveZone]   = useState(null);

  const site = SITES[activeSiteId];

  function handleSiteChange(id) {
    setActiveSiteId(id);
    setActiveZone(null);
  }

  function handleZoneClick(zoneId) {
    setActiveZone((prev) => (prev === zoneId ? null : zoneId));
  }

  return (
    <div className={styles.app}>
      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.ibmBadge}>IBM</span>
          <span className={styles.logoText}>Z Digital Twin</span>
        </div>
        <div className={styles.headerMeta}>
          <span><span className={styles.statusDot} />All systems operational</span>
          <span>SCRT: <strong>Dec 2024</strong></span>
          <span>ACME Corp</span>
        </div>
      </header>

      {/* ── Main ── */}
      <main className={styles.main}>
        <div className={styles.eyebrow}>Mainframe Infrastructure</div>
        <h1 className={styles.title}>Mainframe Digital Twin</h1>
        <p className={styles.subtitle}>
          Seleziona il sito · clicca sulla macchina per esplorare
        </p>

        {/* Site tabs */}
        <SiteSelector
          sites={SITES}
          activeSiteId={activeSiteId}
          onChange={handleSiteChange}
        />

        {/* 3D stage + link + DR machine */}
        <div className={styles.stage}>
          <MainframeModel
            site={site}
            activeZone={activeZone}
            onZoneClick={handleZoneClick}
          />

          {/* Show link connector only when Primary is selected */}
          {site.link && (
            <SiteLink fromSite={site} />
          )}

          {/* DR machine — always visible, dimmed when not selected */}
          <div className={`${styles.drMachine} ${activeSiteId === 'rome' ? styles.drActive : ''}`}>
            <MainframeModel
              site={SITES.rome}
              activeZone={activeSiteId === 'rome' ? activeZone : null}
              onZoneClick={activeSiteId === 'rome' ? handleZoneClick : () => handleSiteChange('rome')}
            />
            <div className={styles.drLabel}>
              Roma — DR Site
            </div>
          </div>
        </div>

        {/* Detail drawer */}
        <div className={styles.drawerContainer}>
          <DetailDrawer
            site={site}
            activeZone={activeZone}
            onClose={() => setActiveZone(null)}
          />
        </div>
      </main>

      <footer className={styles.footer}>Made with IBM Bob</footer>
    </div>
  );
}
