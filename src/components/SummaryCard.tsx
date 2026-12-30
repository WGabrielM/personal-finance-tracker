import styles from './SummaryCard.module.css'

type SummaryCardProps = {
  label: string
  value: string
  tone?: 'neutral' | 'income' | 'expense'
}

export function SummaryCard({ label, value, tone = 'neutral' }: SummaryCardProps) {
  return (
    <div className={styles.card}>
      <dt className={styles.label}>{label}</dt>
      <dd className={`${styles.value} ${styles[tone]}`}>{value}</dd>
    </div>
  )
}
