import type { Transaction } from './transaction'

export type Totals = {
  incomeInCents: number
  expensesInCents: number
  balanceInCents: number
}

export function calculateTotals(transactions: Transaction[]): Totals {
  let incomeInCents = 0
  let expensesInCents = 0

  for (const { type, amountInCents } of transactions) {
    if (type === 'income') {
      incomeInCents += amountInCents
    } else {
      expensesInCents += amountInCents
    }
  }

  return { incomeInCents, expensesInCents, balanceInCents: incomeInCents - expensesInCents }
}
