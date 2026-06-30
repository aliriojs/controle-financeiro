import { Transaction } from '../../types/finance';
import { CATEGORIES } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './TransactionItem.css';

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

export function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  const categoryInfo = CATEGORIES[transaction.category];

  function handleDelete() {
    if (window.confirm(`Deseja excluir "${transaction.description}"?`)) {
      onDelete(transaction.id);
    }
  }

  return (
    <div className="transaction-item">
      <span
        className="transaction-item__dot"
        style={{ backgroundColor: categoryInfo.color }}
      />
      <div className="transaction-item__info">
        <div className="transaction-item__description">{transaction.description}</div>
        <div className="transaction-item__meta">
          <span>{formatDate(transaction.date)}</span>
          <span className="transaction-item__category">{categoryInfo.label}</span>
        </div>
      </div>
      <span
        className={`transaction-item__amount transaction-item__amount--${transaction.type}`}
      >
        {transaction.type === 'receita' ? '+' : '-'}{' '}
        {formatCurrency(transaction.amount)}
      </span>
      <button
        className="transaction-item__delete"
        onClick={handleDelete}
        title="Excluir transação"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
        </svg>
      </button>
    </div>
  );
}
