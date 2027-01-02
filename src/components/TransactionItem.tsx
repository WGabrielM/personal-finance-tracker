import { formatDate, formatMoney } from '../domain/format'
import type { Transaction } from '../domain/transaction'

type TransactionItemProps = {
  transaction: Transaction
}

const amountClasses = {
  income: 'text-income',
  expense: 'text-expense',
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const { description, type, category, amountInCents, date } = transaction
  const sign = type === 'income' ? '+' : '-'

  return (
    <li className="flex items-center justify-between gap-4 py-3.5">
      {/* min-w-0 lets a long description wrap instead of pushing the amount away. */}
      <div className="min-w-0 wrap-anywhere">
        <p className="font-medium">{description}</p>
        <p className="text-sm text-slate-600">
          {category} · <time dateTime={date}>{formatDate(date)}</time>
        </p>
      </div>
      <p className={`font-semibold whitespace-nowrap ${amountClasses[type]}`}>
        {sign} {formatMoney(amountInCents)}
      </p>
    </li>
  )
}
