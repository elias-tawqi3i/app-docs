import styles from './logo.module.css'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export function Logo() {
  return (
    <span className={styles.logo}>
      <img src={`${basePath}/logo-dark.png`} alt="Tawqi3i" className={styles.light} />
      <img src={`${basePath}/logo-white.png`} alt="Tawqi3i" className={styles.dark} />
    </span>
  )
}
