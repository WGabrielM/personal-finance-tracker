import type { Transaction } from '../domain/transaction'
import { TransactionItem } from './TransactionItem'

type TransactionListProps = {
  transactions: Transaction[]
}

export function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return <p className="py-10 text-center text-slate-600">No transactions yet.</p>
  }

  return (
    <ul className="mt-2 divide-y divide-slate-200">
      {transactions.map((transaction) => (
        <TransactionItem key={transaction.id} transaction={transaction} />
      ))}
    </ul>
  )
}
