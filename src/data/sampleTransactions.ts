import type { Transaction } from '../domain/transaction'

/** Invented data to start the list with, until step 7 saves the real transactions. */
export const sampleTransactions: Transaction[] = [
  {
    id: '1',
    description: 'Monthly salary',
    type: 'income',
    category: 'Salary',
    amountInCents: 520000,
    date: '2026-12-05',
  },
  {
    id: '2',
    description: 'Rent',
    type: 'expense',
    category: 'Housing',
    amountInCents: 165000,
    date: '2026-12-10',
  },
  {
    id: '3',
    description: 'Groceries',
    type: 'expense',
    category: 'Food',
    amountInCents: 34890,
    date: '2026-12-12',
  },
  {
    id: '4',
    description: 'Landing page project',
    type: 'income',
    category: 'Freelance',
    amountInCents: 90000,
    date: '2026-12-18',
  },
  {
    id: '5',
    description: 'Bus card',
    type: 'expense',
    category: 'Transport',
    amountInCents: 8050,
    date: '2026-12-15',
  },
]
