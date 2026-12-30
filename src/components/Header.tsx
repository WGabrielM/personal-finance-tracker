import styles from './Header.module.css'

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <h1 className={styles.title}>Personal Finance Tracker</h1>
        <p className={styles.subtitle}>See where your money goes.</p>
      </div>
    </header>
  )
}
