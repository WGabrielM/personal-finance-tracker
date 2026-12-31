import styles from './App.module.css'
import { Header } from './components/Header'
import { SummaryCard } from './components/SummaryCard'
import { TransactionList } from './components/TransactionList'
import { sampleTransactions } from './data/sampleTransactions'
import { formatMoney } from './domain/format'
import { sortNewestFirst } from './domain/transaction'

function App() {
  return (
    <>
      <Header />

      <main className={styles.main}>
        {/* Fixed values for now. Step 6 calculates them from the transactions. */}
        <dl className={styles.summary}>
          <SummaryCard label="Income" value={formatMoney(0)} tone="income" />
          <SummaryCard label="Expenses" value={formatMoney(0)} tone="expense" />
          <SummaryCard label="Balance" value={formatMoney(0)} />
        </dl>

        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Transactions</h2>
          <TransactionList transactions={sortNewestFirst(sampleTransactions)} />
        </section>
      </main>
    </>
  )
}

export default App
