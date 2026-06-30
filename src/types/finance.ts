export type TransactionType = 'receita' | 'despesa';

export type Category =
  | 'alimentacao'
  | 'aluguel'
  | 'transporte'
  | 'lazer'
  | 'saude'
  | 'educacao'
  | 'outros';

export interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  amount: number;
  category: Category;
  date: string;
  createdAt: string;
}

export interface MonthlyBudget {
  month: string;
  amount: number;
}

export interface FinanceStore {
  transactions: Transaction[];
  monthlyBudgets: Record<string, number>;
  version: number;
}

export interface CategoryTotal {
  category: Category;
  label: string;
  amount: number;
  color: string;
}
