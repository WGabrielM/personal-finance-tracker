import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { CATEGORIES } from '../domain/transaction'
import { getToday, validateTransactionForm } from '../domain/transactionForm'
import type {
  NewTransaction,
  TransactionFormErrors,
  TransactionFormValues,
} from '../domain/transactionForm'
import { FormField } from './FormField'

type TransactionFormProps = {
  onAdd: (transaction: NewTransaction) => void
}

// The four fields look the same, so they share these classes.
const controlClasses =
  'h-11 w-full rounded-lg border border-slate-500 bg-white px-3 aria-invalid:border-expense ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

function getEmptyValues(): TransactionFormValues {
  return { description: '', amount: '', type: 'expense', category: '', date: getToday() }
}

export function TransactionForm({ onAdd }: TransactionFormProps) {
  const [values, setValues] = useState(getEmptyValues)
  const [errors, setErrors] = useState<TransactionFormErrors>({})

  function updateValues(changes: Partial<TransactionFormValues>) {
    setValues((current) => ({ ...current, ...changes }))
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // Without this, the browser would reload the page.
    event.preventDefault()

    const result = validateTransactionForm(values)

    if (!result.ok) {
      setErrors(result.errors)
      return
    }

    onAdd(result.transaction)
    setErrors({})
    // Keep the type and date, because people often add several on the same day.
    updateValues({ description: '', amount: '', category: '' })
  }

  // Connects a field to its error message, for people who use a screen reader.
  function errorProps(field: keyof TransactionFormValues) {
    return errors[field]
      ? { 'aria-invalid': true, 'aria-describedby': `${field}-error` }
      : {}
  }

  return (
    <form
      className="mt-4 grid gap-4 sm:grid-cols-2 sm:items-start"
      onSubmit={handleSubmit}
      noValidate
    >
      <fieldset className="flex gap-6 sm:col-span-full">
        <legend className="text-sm font-medium">Type</legend>
        <label className="flex items-center gap-2 py-1">
          <input
            className="accent-brand"
            type="radio"
            name="type"
            checked={values.type === 'expense'}
            onChange={() => updateValues({ type: 'expense' })}
          />
          Expense
        </label>
        <label className="flex items-center gap-2 py-1">
          <input
            className="accent-brand"
            type="radio"
            name="type"
            checked={values.type === 'income'}
            onChange={() => updateValues({ type: 'income' })}
          />
          Income
        </label>
      </fieldset>

      <FormField id="description" label="Description" error={errors.description}>
        <input
          className={controlClasses}
          id="description"
          value={values.description}
          onChange={(event) => updateValues({ description: event.target.value })}
          {...errorProps('description')}
        />
      </FormField>

      <FormField id="amount" label="Amount (R$)" error={errors.amount}>
        <input
          className={controlClasses}
          id="amount"
          inputMode="decimal"
          placeholder="0.00"
          value={values.amount}
          onChange={(event) => updateValues({ amount: event.target.value })}
          {...errorProps('amount')}
        />
      </FormField>

      <FormField id="category" label="Category" error={errors.category}>
        <select
          className={controlClasses}
          id="category"
          value={values.category}
          onChange={(event) => updateValues({ category: event.target.value })}
          {...errorProps('category')}
        >
          <option value="">Choose one</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </FormField>

      <FormField id="date" label="Date" error={errors.date}>
        <input
          className={controlClasses}
          id="date"
          type="date"
          value={values.date}
          onChange={(event) => updateValues({ date: event.target.value })}
          {...errorProps('date')}
        />
      </FormField>

      <button
        className="h-11 cursor-pointer rounded-lg bg-brand px-5 font-semibold text-white hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:justify-self-start"
        type="submit"
      >
        Add transaction
      </button>
    </form>
  )
}
