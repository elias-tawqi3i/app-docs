import styles from './logo.module.css'

export function Logo() {
  return (
    <span className={styles.logo}>
      <img src="/logo-dark.png" alt="Tawqi3i" className={styles.light} />
      <img src="/logo-white.png" alt="Tawqi3i" className={styles.dark} />
    </span>
  )
}
