import { useReducer } from 'react'
import type { ReactNode } from 'react'
import { sampleTransactions } from '../data/sampleTransactions'
import type { NewTransaction } from '../domain/transactionForm'
import { transactionsReducer } from '../domain/transactionsReducer'
import { TransactionsContext } from './transactionsContext'

type TransactionsProviderProps = {
  children: ReactNode
}

export function TransactionsProvider({ children }: TransactionsProviderProps) {
  const [transactions, dispatch] = useReducer(transactionsReducer, sampleTransactions)

  function addTransaction(newTransaction: NewTransaction) {
    // The random id is created here because a reducer must always give the same
    // result for the same input.
    dispatch({ type: 'added', transaction: { ...newTransaction, id: crypto.randomUUID() } })
  }

  function deleteTransaction(id: string) {
    dispatch({ type: 'deleted', id })
  }

  return (
    <TransactionsContext value={{ transactions, addTransaction, deleteTransaction }}>
      {children}
    </TransactionsContext>
  )
}
