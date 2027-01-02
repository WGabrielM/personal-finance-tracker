import { createContext, useContext } from 'react'
import type { Transaction } from '../domain/transaction'
import type { NewTransaction } from '../domain/transactionForm'

type TransactionsContextValue = {
  transactions: Transaction[]
  addTransaction: (newTransaction: NewTransaction) => void
  deleteTransaction: (id: string) => void
}

export const TransactionsContext = createContext<TransactionsContextValue | null>(null)

/** Gives any component inside TransactionsProvider the list and the ways to change it. */
export function useTransactions(): TransactionsContextValue {
  const value = useContext(TransactionsContext)

  if (value === null) {
    throw new Error('useTransactions must be used inside TransactionsProvider')
  }

  return value
}
