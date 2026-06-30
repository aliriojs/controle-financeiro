# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (Vite, serves at localhost:5173)
- **Build:** `npm run build` (runs `tsc -b && vite build`)
- **Type check only:** `npx tsc --noEmit`
- **Preview production build:** `npm run preview`

No test framework or linter is configured.

## Architecture

Personal budget tracker built with React 18 + TypeScript + Vite. No backend — all data persists in LocalStorage.

### Data Flow

All state lives in a single `useFinance` hook, exposed via `FinanceContext`. Components consume it through `useFinanceContext()`. There is no prop drilling for shared state.

```
TransactionForm / BudgetBar → useFinanceContext()
  → useFinance hook → useLocalStorage (setState + localStorage.setItem)
    → React re-render → useMemo recalculates totals/groupings
      → Dashboard, BudgetBar, CategoryChart, TransactionList update
```

### Key Conventions

- **Money is stored in centavos** (integer) to avoid floating-point issues. Conversion from reais happens once on form submit: `Math.round(parseFloat(value) * 100)`. Display functions in `utils/formatters.ts` divide by 100.
- **Categories** are defined in `utils/constants.ts` with labels (Portuguese with accents) and hex colors. Adding a new category requires updating the `Category` type in `types/finance.ts` and the `CATEGORIES` map.
- **Styling** uses plain CSS with co-located `.css` files per component and CSS custom properties defined in `src/index.css`. BEM-lite naming: `.block__element--modifier`.
- **Charts** use Recharts (PieChart as doughnut). Only the `CategoryChart` component imports from recharts.
- **LocalStorage key:** `controle-financeiro-data`. The store has a `version` field for future migrations. When adding new fields to `FinanceStore`, always handle missing fields in `migrateStore()` inside `useFinance.ts` (e.g. `raw.newField ?? defaultValue`) so existing localStorage data doesn't crash the app.
- **Monthly budget:** stored in `FinanceStore.monthlyBudgets` as a `Record<string, number>` keyed by `"YYYY-MM"`. Budget amounts are in centavos like all money values. The `BudgetBar` component shows a progress bar with three visual states: green (<75%), yellow (75-99%), red (>=100%).
- **UI language:** Portuguese (BR). Currency formatted as R$ via `toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })`.
- **IDs** generated with `crypto.randomUUID()`.
