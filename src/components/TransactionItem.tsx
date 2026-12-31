import { formatDate, formatMoney } from '../domain/format'
import type { Transaction } from '../domain/transaction'
import styles from './TransactionItem.module.css'

type TransactionItemProps = {
  transaction: Transaction
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const { description, type, category, amountInCents, date } = transaction
  const sign = type === 'income' ? '+' : '-'

  return (
    <li className={styles.item}>
      <div className={styles.info}>
        <p className={styles.description}>{description}</p>
        <p className={styles.details}>
          {category} · <time dateTime={date}>{formatDate(date)}</time>
        </p>
      </div>
      <p className={`${styles.amount} ${styles[type]}`}>
        {sign} {formatMoney(amountInCents)}
      </p>
    </li>
  )
}
