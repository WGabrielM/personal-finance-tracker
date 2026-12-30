import styles from './App.module.css'
import { Header } from './components/Header'
import { SummaryCard } from './components/SummaryCard'

function App() {
  return (
    <>
      <Header />

      <main className={styles.main}>
        {/* Fixed values for now. The totals step calculates them from the transactions. */}
        <dl className={styles.summary}>
          <SummaryCard label="Income" value="0.00" tone="income" />
          <SummaryCard label="Expenses" value="0.00" tone="expense" />
          <SummaryCard label="Balance" value="0.00" />
        </dl>

        <section className={styles.panel}>
          <h2 className={styles.panelTitle}>Transactions</h2>
          <p className={styles.empty}>No transactions yet.</p>
        </section>
      </main>
    </>
  )
}

export default App
