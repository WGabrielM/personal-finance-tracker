import type { Transaction } from '../domain/transaction'
import { TransactionItem } from './TransactionItem'
import styles from './TransactionList.module.css'

type TransactionListProps = {
  transactions: Transaction[]
}

export function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return <p className={styles.empty}>No transactions yet.</p>
  }

  return (
    <ul className={styles.list}>
      {transactions.map((transaction) => (
        <TransactionItem key={transaction.id} transaction={transaction} />
      ))}
    </ul>
  )
}
