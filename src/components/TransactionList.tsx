import { sortNewestFirst } from '../domain/transaction'
import { useTransactions } from '../state/transactionsContext'
import { TransactionItem } from './TransactionItem'

export function TransactionList() {
  const { transactions } = useTransactions()

  if (transactions.length === 0) {
    return <p className="py-10 text-center text-slate-600">No transactions yet.</p>
  }

  return (
    <ul className="mt-2 divide-y divide-slate-200">
      {sortNewestFirst(transactions).map((transaction) => (
        <TransactionItem key={transaction.id} transaction={transaction} />
      ))}
    </ul>
  )
}
