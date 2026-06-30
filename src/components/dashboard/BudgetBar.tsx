import { useState, FormEvent } from 'react';
import { useFinanceContext } from '../../context/FinanceContext';
import { formatCurrency, formatMonthLabel } from '../../utils/formatters';
import './BudgetBar.css';

function getStatus(percent: number): 'safe' | 'warning' | 'danger' {
  if (percent >= 100) return 'danger';
  if (percent >= 75) return 'warning';
  return 'safe';
}

export function BudgetBar() {
  const {
    currentMonthKey,
    currentMonthBudget,
    currentMonthExpenses,
    setMonthlyBudget,
  } = useFinanceContext();

  const [inputValue, setInputValue] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const hasBudget = currentMonthBudget > 0;
  const percent = hasBudget
    ? Math.round((currentMonthExpenses / currentMonthBudget) * 100)
    : 0;
  const status = getStatus(percent);
  const fillWidth = Math.min(percent, 100);

  function handleSave(e: FormEvent) {
    e.preventDefault();
    const parsed = parseFloat(inputValue);
    if (!isNaN(parsed) && parsed > 0) {
      setMonthlyBudget(currentMonthKey, Math.round(parsed * 100));
      setInputValue('');
      setIsEditing(false);
    }
  }

  function handleEditClick() {
    if (hasBudget) {
      setInputValue(String(currentMonthBudget / 100));
    }
    setIsEditing(true);
  }

  return (
    <div className="budget-bar">
      <div className="budget-bar__header">
        <div>
          <div className="budget-bar__title">Orçamento Mensal</div>
          <div className="budget-bar__month">{formatMonthLabel(currentMonthKey)}</div>
        </div>

        {isEditing ? (
          <form className="budget-bar__set-form" onSubmit={handleSave}>
            <input
              className="budget-bar__input"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="Valor em R$"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoFocus
            />
            <button type="submit" className="budget-bar__save-btn">
              Salvar
            </button>
          </form>
        ) : (
          <button
            className="budget-bar__save-btn"
            onClick={handleEditClick}
          >
            {hasBudget ? 'Alterar' : 'Definir'}
          </button>
        )}
      </div>

      {hasBudget ? (
        <>
          <div className="budget-bar__track">
            <div
              className={`budget-bar__fill budget-bar__fill--${status}`}
              style={{ width: `${fillWidth}%` }}
            />
          </div>

          <div className="budget-bar__details">
            <span className={`budget-bar__spent budget-bar__spent--${status}`}>
              {formatCurrency(currentMonthExpenses)}
            </span>
            <span className={`budget-bar__percent budget-bar__percent--${status}`}>
              {percent}%
            </span>
            <span className="budget-bar__limit">
              de {formatCurrency(currentMonthBudget)}
            </span>
          </div>
        </>
      ) : (
        <p className="budget-bar__empty">
          Defina um orçamento para acompanhar seus gastos do mês.
        </p>
      )}
    </div>
  );
}
