import styles from './SiteSelector.module.css';

export default function SiteSelector({ sites, activeSiteId, onChange }) {
  return (
    <div className={styles.tabs} role="tablist">
      {Object.values(sites).map((site) => {
        const isActive = site.id === activeSiteId;
        return (
          <button
            key={site.id}
            role="tab"
            aria-selected={isActive}
            className={`${styles.tab} ${isActive ? styles.active : ''}`}
            style={isActive ? { '--tab-accent': site.accent, '--tab-light': site.accentLight } : {}}
            onClick={() => onChange(site.id)}
          >
            <span className={styles.dot} style={{ background: isActive ? site.accent : '#d1d5db' }} />
            <span className={styles.city}>{site.city}</span>
            <span className={styles.role}>{site.role}</span>
            <span
              className={styles.badge}
              style={isActive ? { background: site.accentLight, color: site.accent } : {}}
            >
              {site.status}
            </span>
          </button>
        );
      })}
    </div>
  );
}
