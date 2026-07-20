import styles from './SiteLink.module.css'

export default function SiteLink({ link }) {
  if (!link) return null
  return (
    <div className={styles.connector}>
      <div className={styles.line} />
      <div className={styles.pill}>{link.label}</div>
      <div className={styles.latency}>{link.latency}</div>
      <div className={styles.line} />
    </div>
  )
}
