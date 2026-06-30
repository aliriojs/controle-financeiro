import { Category, TransactionType } from '../types/finance';

export const STORAGE_KEY = 'controle-financeiro-data';

export const CATEGORIES: Record<Category, { label: string; color: string }> = {
  alimentacao: { label: 'Alimentação', color: '#EF4444' },
  aluguel: { label: 'Aluguel', color: '#F59E0B' },
  transporte: { label: 'Transporte', color: '#3B82F6' },
  lazer: { label: 'Lazer', color: '#8B5CF6' },
  saude: { label: 'Saúde', color: '#10B981' },
  educacao: { label: 'Educação', color: '#EC4899' },
  outros: { label: 'Outros', color: '#6B7280' },
};

export const TRANSACTION_TYPES: Record<TransactionType, string> = {
  receita: 'Receita',
  despesa: 'Despesa',
};
