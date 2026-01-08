import './App.css'
import { useTransactions } from './hooks/useTransactions';
import { Balance } from './components/Balance';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';

function App() {
  const { transactions, addTransaction, deleteTransaction, balance, income, expense } = useTransactions();

  return (
    <div className="app-container">
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '0.5rem', letterSpacing: '-1px' }}>Expense Tracker</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Master your finances</p>
      </header>

      <Balance balance={balance} income={income} expense={expense} />

      <TransactionForm onAdd={addTransaction} />

      <TransactionList transactions={transactions} onDelete={deleteTransaction} />
    </div>
  )
}

export default App
