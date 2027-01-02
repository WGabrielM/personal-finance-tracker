import { Header } from './components/Header'
import { Panel } from './components/Panel'
import { Summary } from './components/Summary'
import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'
import { TransactionsProvider } from './state/TransactionsProvider'

function App() {
  return (
    <TransactionsProvider>
      <Header />

      {/* The negative margin pulls the cards up over the header. */}
      <main className="mx-auto -mt-12 max-w-5xl px-4 pb-12">
        <Summary />

        <Panel title="New transaction">
          <TransactionForm />
        </Panel>

        <Panel title="Transactions">
          <TransactionList />
        </Panel>
      </main>
    </TransactionsProvider>
  )
}

export default App
