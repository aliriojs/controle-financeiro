import { useFinanceContext } from '../../context/FinanceContext';
import { TransactionItem } from './TransactionItem';
import { EmptyState } from '../common/EmptyState';
import './TransactionList.css';

export function TransactionList() {
  const { transactions, deleteTransaction } = useFinanceContext();

  return (
    <div className="transaction-list">
      <h2 className="transaction-list__title">Transações</h2>
      {transactions.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="transaction-list__items">
          {transactions.map((t) => (
            <TransactionItem key={t.id} transaction={t} onDelete={deleteTransaction} />
          ))}
        </div>
      )}
    </div>
  );
}
