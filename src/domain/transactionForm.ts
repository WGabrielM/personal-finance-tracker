import { CATEGORIES } from './transaction'
import type { Category, Transaction, TransactionType } from './transaction'

/** What the person typed, before we check it. Everything they type is text. */
export type TransactionFormValues = {
  description: string
  amount: string
  type: TransactionType
  category: string
  date: string
}

/** At most one message per field. A field with no message is valid. */
export type TransactionFormErrors = Partial<Record<keyof TransactionFormValues, string>>

/** A checked transaction that does not have an id yet. */
export type NewTransaction = Omit<Transaction, 'id'>

type ValidationResult =
  | { ok: true; transaction: NewTransaction }
  | { ok: false; errors: TransactionFormErrors }

export const MAX_DESCRIPTION_LENGTH = 80

/** Turns "12.5" or "12,50" into 1250. Returns null when the text is not an amount. */
export function parseAmountToCents(text: string): number | null {
  // Up to 9 digits, then optionally a dot or comma and 1 or 2 digits.
  const match = /^(\d{1,9})(?:[.,](\d{1,2}))?$/.exec(text.trim())
  if (!match) return null

  const [, whole, decimals = ''] = match
  return Number(whole) * 100 + Number(decimals.padEnd(2, '0'))
}

function isCategory(text: string): text is Category {
  return CATEGORIES.some((category) => category === text)
}

export function validateTransactionForm(values: TransactionFormValues): ValidationResult {
  const errors: TransactionFormErrors = {}
  const description = values.description.trim()
  const amountInCents = parseAmountToCents(values.amount)
  const { type, category, date } = values

  if (description === '') {
    errors.description = 'Enter a description.'
  } else if (description.length > MAX_DESCRIPTION_LENGTH) {
    errors.description = `Use at most ${MAX_DESCRIPTION_LENGTH} characters.`
  }

  if (amountInCents === null) {
    errors.amount = 'Enter an amount such as 12.50.'
  } else if (amountInCents === 0) {
    errors.amount = 'Enter an amount greater than zero.'
  }

  if (!isCategory(category)) {
    errors.category = 'Choose a category.'
  }

  if (date === '') {
    errors.date = 'Choose a date.'
  }

  // The first two checks repeat what we know, so that TypeScript knows it too.
  if (amountInCents === null || !isCategory(category) || Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  return { ok: true, transaction: { description, amountInCents, type, category, date } }
}

/** Today as YYYY-MM-DD, in the time zone of the person using the app. */
export function getToday(): string {
  // toISOString() would use UTC, where it is already tomorrow on a Brazilian evening.
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}
