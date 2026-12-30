import { Header } from './components/Header'
import { SummaryCard } from './components/SummaryCard'

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header />

      <main className="mx-auto -mt-12 max-w-5xl px-4 pb-12">
        {/* Fixed values for now. Step 5 calculates them from the transactions. */}
        <dl className="grid gap-4 sm:grid-cols-3">
          <SummaryCard label="Income" value="0.00" tone="income" />
          <SummaryCard label="Expenses" value="0.00" tone="expense" />
          <SummaryCard label="Balance" value="0.00" />
        </dl>

        <section className="mt-8 rounded-xl bg-white p-5 shadow-md">
          <h2 className="text-lg font-semibold">Transactions</h2>
          <p className="py-10 text-center text-slate-600">No transactions yet.</p>
        </section>
      </main>
    </div>
  )
}

export default App
