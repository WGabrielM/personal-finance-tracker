import { formatMoney } from '../domain/format'
import { calculateTotals } from '../domain/totals'
import { useTransactions } from '../state/transactionsContext'
import { SummaryCard } from './SummaryCard'

export function Summary() {
  const { transactions } = useTransactions()
  const { incomeInCents, expensesInCents, balanceInCents } = calculateTotals(transactions)

  return (
    <dl className="grid gap-4 sm:grid-cols-3">
      <SummaryCard label="Income" value={formatMoney(incomeInCents)} tone="income" />
      <SummaryCard label="Expenses" value={formatMoney(expensesInCents)} tone="expense" />
      <SummaryCard
        label="Balance"
        value={formatMoney(balanceInCents)}
        tone={balanceInCents < 0 ? 'expense' : 'neutral'}
      />
    </dl>
  )
}
