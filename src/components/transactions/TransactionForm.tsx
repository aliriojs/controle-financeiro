import { useState, FormEvent } from 'react';
import { useFinanceContext } from '../../context/FinanceContext';
import { TransactionType, Category } from '../../types/finance';
import { CATEGORIES } from '../../utils/constants';
import './TransactionForm.css';

export function TransactionForm() {
  const { addTransaction } = useFinanceContext();

  const [type, setType] = useState<TransactionType>('despesa');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('alimentacao');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [errors, setErrors] = useState<{ description?: string; amount?: string }>({});

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const newErrors: typeof errors = {};
    if (!description.trim()) {
      newErrors.description = 'Descrição é obrigatória';
    }
    const parsedAmount = parseFloat(amount);
    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      newErrors.amount = 'Informe um valor maior que zero';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    addTransaction({
      type,
      description: description.trim(),
      amount: Math.round(parsedAmount * 100),
      category,
      date,
    });

    setDescription('');
    setAmount('');
    setCategory('alimentacao');
    setDate(new Date().toISOString().split('T')[0]);
    setErrors({});
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2 className="transaction-form__title">Nova Transação</h2>

      <div className="transaction-form__type-toggle">
        <button
          type="button"
          className={`transaction-form__type-btn transaction-form__type-btn--receita ${type === 'receita' ? 'transaction-form__type-btn--active' : ''}`}
          onClick={() => setType('receita')}
        >
          Receita
        </button>
        <button
          type="button"
          className={`transaction-form__type-btn transaction-form__type-btn--despesa ${type === 'despesa' ? 'transaction-form__type-btn--active' : ''}`}
          onClick={() => setType('despesa')}
        >
          Despesa
        </button>
      </div>

      <div className="transaction-form__field">
        <label className="transaction-form__label" htmlFor="description">
          Descrição
        </label>
        <input
          id="description"
          className="transaction-form__input"
          type="text"
          placeholder="Ex: Supermercado, Salário..."
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
          }}
        />
        {errors.description && <span className="transaction-form__error">{errors.description}</span>}
      </div>

      <div className="transaction-form__row">
        <div className="transaction-form__field">
          <label className="transaction-form__label" htmlFor="amount">
            Valor (R$)
          </label>
          <input
            id="amount"
            className="transaction-form__input"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0,00"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
            }}
          />
          {errors.amount && <span className="transaction-form__error">{errors.amount}</span>}
        </div>

        <div className="transaction-form__field">
          <label className="transaction-form__label" htmlFor="category">
            Categoria
          </label>
          <select
            id="category"
            className="transaction-form__select"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {Object.entries(CATEGORIES).map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="transaction-form__field">
        <label className="transaction-form__label" htmlFor="date">
          Data
        </label>
        <input
          id="date"
          className="transaction-form__input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <button type="submit" className="transaction-form__submit">
        Adicionar {type === 'receita' ? 'Receita' : 'Despesa'}
      </button>
    </form>
  );
}
