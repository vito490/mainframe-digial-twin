import styles from './SiteLink.module.css';
import { SITES } from '../data/sites';

export default function SiteLink({ fromSite }) {
  const link = fromSite.link;
  if (!link) return null;
  const toSite = SITES[link.target];

  return (
    <div className={styles.wrap}>
      <div className={styles.fromCity} style={{ color: fromSite.accent }}>
        {fromSite.city}
      </div>
      <div className={styles.linkRow}>
        <div className={styles.line} style={{ borderColor: fromSite.accent }} />
        <div className={styles.badge}>
          <div className={styles.badgeTitle}>{link.label}</div>
          <div className={styles.badgeLatency}>{link.latency}</div>
        </div>
        <div className={styles.line} style={{ borderColor: fromSite.accent }} />
      </div>
      <div className={styles.toCity} style={{ color: toSite.accent }}>
        {toSite.city}
      </div>
    </div>
  );
}
