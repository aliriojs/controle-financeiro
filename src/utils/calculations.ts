import { Transaction, TransactionType, CategoryTotal } from '../types/finance';
import { CATEGORIES } from './constants';

export function calcTotalByType(transactions: Transaction[], type: TransactionType): number {
  return transactions
    .filter((t) => t.type === type)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function calcDespesasPorCategoria(transactions: Transaction[]): CategoryTotal[] {
  const despesas = transactions.filter((t) => t.type === 'despesa');
  const grouped = new Map<string, number>();

  for (const t of despesas) {
    grouped.set(t.category, (grouped.get(t.category) || 0) + t.amount);
  }

  return Array.from(grouped.entries())
    .map(([category, amount]) => ({
      category: category as Transaction['category'],
      label: CATEGORIES[category as Transaction['category']].label,
      amount,
      color: CATEGORIES[category as Transaction['category']].color,
    }))
    .sort((a, b) => b.amount - a.amount);
}
