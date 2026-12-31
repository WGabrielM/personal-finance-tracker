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
import styles from './TransactionForm.module.css'

type TransactionFormProps = {
  onAdd: (transaction: NewTransaction) => void
}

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
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <fieldset className={styles.types}>
        <legend className={styles.legend}>Type</legend>
        <label className={styles.type}>
          <input
            type="radio"
            name="type"
            checked={values.type === 'expense'}
            onChange={() => updateValues({ type: 'expense' })}
          />
          Expense
        </label>
        <label className={styles.type}>
          <input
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
          className={styles.control}
          id="description"
          value={values.description}
          onChange={(event) => updateValues({ description: event.target.value })}
          {...errorProps('description')}
        />
      </FormField>

      <FormField id="amount" label="Amount (R$)" error={errors.amount}>
        <input
          className={styles.control}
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
          className={styles.control}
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
          className={styles.control}
          id="date"
          type="date"
          value={values.date}
          onChange={(event) => updateValues({ date: event.target.value })}
          {...errorProps('date')}
        />
      </FormField>

      <button className={styles.submit} type="submit">
        Add transaction
      </button>
    </form>
  )
}
