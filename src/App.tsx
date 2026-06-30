import { FinanceProvider } from './context/FinanceContext';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './components/dashboard/Dashboard';
import { BudgetBar } from './components/dashboard/BudgetBar';
import { TransactionForm } from './components/transactions/TransactionForm';
import { CategoryChart } from './components/chart/CategoryChart';
import { TransactionList } from './components/transactions/TransactionList';

function App() {
  return (
    <FinanceProvider>
      <Layout>
        <Dashboard />
        <BudgetBar />
        <div className="layout__grid">
          <TransactionForm />
          <CategoryChart />
        </div>
        <TransactionList />
      </Layout>
    </FinanceProvider>
  );
}

export default App;
