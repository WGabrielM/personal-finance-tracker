import { useState } from 'react'
import { Header } from './components/Header'
import { Panel } from './components/Panel'
import { SummaryCard } from './components/SummaryCard'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { sampleTransactions } from './data/sampleTransactions'
import { formatMoney } from './domain/format'
import { sortNewestFirst } from './domain/transaction'
import type { NewTransaction } from './domain/transactionForm'

function App() {
  const [transactions, setTransactions] = useState(sampleTransactions)

  function addTransaction(newTransaction: NewTransaction) {
    const transaction = { ...newTransaction, id: crypto.randomUUID() }
    setTransactions((current) => [transaction, ...current])
  }

  return (
    <>
      <Header />

      {/* The negative margin pulls the cards up over the header. */}
      <main className="mx-auto -mt-12 max-w-5xl px-4 pb-12">
        {/* Fixed values for now. Step 6 calculates them from the transactions. */}
        <dl className="grid gap-4 sm:grid-cols-3">
          <SummaryCard label="Income" value={formatMoney(0)} tone="income" />
          <SummaryCard label="Expenses" value={formatMoney(0)} tone="expense" />
          <SummaryCard label="Balance" value={formatMoney(0)} />
        </dl>

        <Panel title="New transaction">
          <TransactionForm onAdd={addTransaction} />
        </Panel>

        <Panel title="Transactions">
          <TransactionList transactions={sortNewestFirst(transactions)} />
        </Panel>
      </main>
    </>
  )
}

export default App
