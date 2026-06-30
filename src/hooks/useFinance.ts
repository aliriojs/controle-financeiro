import { useMemo, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Transaction, FinanceStore } from '../types/finance';
import { STORAGE_KEY } from '../utils/constants';
import { calcTotalByType, calcDespesasPorCategoria } from '../utils/calculations';
import { getCurrentMonthKey } from '../utils/formatters';

const INITIAL_STORE: FinanceStore = {
  transactions: [],
  monthlyBudgets: {},
  version: 1,
};

function migrateStore(raw: FinanceStore): FinanceStore {
  return {
    ...raw,
    monthlyBudgets: raw.monthlyBudgets ?? {},
  };
}

export function useFinance() {
  const [storeRaw, setStore] = useLocalStorage<FinanceStore>(STORAGE_KEY, INITIAL_STORE);
  const store = migrateStore(storeRaw);

  const addTransaction = useCallback(
    (data: Omit<Transaction, 'id' | 'createdAt'>) => {
      const newTransaction: Transaction = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setStore((prev) => ({
        ...prev,
        transactions: [...prev.transactions, newTransaction],
      }));
    },
    [setStore]
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      setStore((prev) => ({
        ...prev,
        transactions: prev.transactions.filter((t) => t.id !== id),
      }));
    },
    [setStore]
  );

  const totalReceita = useMemo(
    () => calcTotalByType(store.transactions, 'receita'),
    [store.transactions]
  );

  const totalDespesa = useMemo(
    () => calcTotalByType(store.transactions, 'despesa'),
    [store.transactions]
  );

  const saldo = useMemo(
    () => totalReceita - totalDespesa,
    [totalReceita, totalDespesa]
  );

  const despesasPorCategoria = useMemo(
    () => calcDespesasPorCategoria(store.transactions),
    [store.transactions]
  );

  const transactionsSorted = useMemo(
    () =>
      [...store.transactions].sort((a, b) => {
        const dateCompare = b.date.localeCompare(a.date);
        if (dateCompare !== 0) return dateCompare;
        return b.createdAt.localeCompare(a.createdAt);
      }),
    [store.transactions]
  );

  const currentMonthKey = getCurrentMonthKey();

  const currentMonthBudget = store.monthlyBudgets[currentMonthKey] ?? 0;

  const currentMonthExpenses = useMemo(
    () =>
      store.transactions
        .filter((t) => t.type === 'despesa' && t.date.startsWith(currentMonthKey))
        .reduce((sum, t) => sum + t.amount, 0),
    [store.transactions, currentMonthKey]
  );

  const setMonthlyBudget = useCallback(
    (month: string, amount: number) => {
      setStore((prev) => ({
        ...prev,
        monthlyBudgets: {
          ...prev.monthlyBudgets,
          [month]: amount,
        },
      }));
    },
    [setStore]
  );

  return {
    transactions: transactionsSorted,
    addTransaction,
    deleteTransaction,
    totalReceita,
    totalDespesa,
    saldo,
    despesasPorCategoria,
    currentMonthKey,
    currentMonthBudget,
    currentMonthExpenses,
    setMonthlyBudget,
  };
}
