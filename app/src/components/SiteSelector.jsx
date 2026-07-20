import { sites } from '../data/sites'
import styles from './SiteSelector.module.css'

export default function SiteSelector({ active, onChange }) {
  return (
    <div className={styles.bar}>
      {Object.values(sites).map(s => {
        const isActive = active === s.id
        return (
          <button
            key={s.id}
            className={`${styles.tab} ${isActive ? styles.active : ''}`}
            style={isActive ? { background: s.accent } : {}}
            onClick={() => onChange(s.id)}
          >
            {s.city}
            <span className={styles.badge}>{s.role}</span>
          </button>
        )
      })}
    </div>
  )
}
