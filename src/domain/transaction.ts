export const CATEGORIES = [
  'Salary',
  'Freelance',
  'Housing',
  'Food',
  'Transport',
  'Health',
  'Leisure',
  'Other',
] as const

/** One of the names in CATEGORIES. */
export type Category = (typeof CATEGORIES)[number]

export type TransactionType = 'income' | 'expense'

export type Transaction = {
  id: string
  description: string
  type: TransactionType
  category: Category
  /** Always positive, in cents: 1250 means 12.50. The type says if it came in or went out. */
  amountInCents: number
  /** Calendar day as YYYY-MM-DD, with no time or time zone. */
  date: string
}

export function sortNewestFirst(transactions: Transaction[]): Transaction[] {
  // sort() changes the array it is called on, so we sort a copy.
  return [...transactions].sort((a, b) => b.date.localeCompare(a.date))
}
