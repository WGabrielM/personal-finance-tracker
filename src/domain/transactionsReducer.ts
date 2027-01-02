import type { Transaction } from './transaction'

/** Everything that can happen to the list. */
export type TransactionsAction =
  | { type: 'added'; transaction: Transaction }
  | { type: 'deleted'; id: string }

/** Receives the current list and what happened, and returns the next list. */
export function transactionsReducer(
  transactions: Transaction[],
  action: TransactionsAction,
): Transaction[] {
  switch (action.type) {
    case 'added':
      return [action.transaction, ...transactions]
    case 'deleted':
      return transactions.filter((transaction) => transaction.id !== action.id)
  }
}
