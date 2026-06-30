import { useFinanceContext } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { SummaryCard } from './SummaryCard';
import './Dashboard.css';

export function Dashboard() {
  const { totalReceita, totalDespesa, saldo } = useFinanceContext();

  const saldoClass =
    saldo > 0
      ? 'summary-card__value--positivo'
      : saldo < 0
        ? 'summary-card__value--negativo'
        : 'summary-card__value--neutro';

  return (
    <div className="dashboard">
      <SummaryCard
        label="Receita Total"
        value={formatCurrency(totalReceita)}
        valueClass="summary-card__value--receita"
        iconClass="summary-card__icon--receita"
        icon={
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        }
      />
      <SummaryCard
        label="Despesas Totais"
        value={formatCurrency(totalDespesa)}
        valueClass="summary-card__value--despesa"
        iconClass="summary-card__icon--despesa"
        icon={
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        }
      />
      <SummaryCard
        label="Saldo"
        value={formatCurrency(saldo)}
        valueClass={saldoClass}
        iconClass="summary-card__icon--saldo"
        icon={
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        }
      />
    </div>
  );
}
