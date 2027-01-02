import { formatDate, formatMoney } from '../domain/format'
import type { Transaction } from '../domain/transaction'
import { useTransactions } from '../state/transactionsContext'

type TransactionItemProps = {
  transaction: Transaction
}

const amountClasses = {
  income: 'text-income',
  expense: 'text-expense',
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const { deleteTransaction } = useTransactions()
  const { id, description, type, category, amountInCents, date } = transaction
  const sign = type === 'income' ? '+' : '-'

  return (
    <li className="flex items-center justify-between gap-2 py-3.5">
      {/* min-w-0 lets a long description wrap instead of pushing the amount away. */}
      <div className="min-w-0 wrap-anywhere">
        <p className="font-medium">{description}</p>
        <p className="text-sm text-slate-600">
          {category} · <time className="whitespace-nowrap" dateTime={date}>{formatDate(date)}</time>
        </p>
      </div>
      <div className="-mr-2.5 flex items-center gap-1">
        <p className={`font-semibold whitespace-nowrap ${amountClasses[type]}`}>
          {sign} {formatMoney(amountInCents)}
        </p>
        <button
          className="size-9 cursor-pointer rounded-lg text-slate-600 hover:bg-slate-100 hover:text-expense focus-visible:outline-2 focus-visible:outline-brand"
          type="button"
          aria-label={`Delete ${description}`}
          onClick={() => deleteTransaction(id)}
        >
          ✕
        </button>
      </div>
    </li>
  )
}
