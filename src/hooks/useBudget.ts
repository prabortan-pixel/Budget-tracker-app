import { useEffect, useState } from 'react';
import { loadBudgetState, saveBudgetState } from '@/lib/budgetStorage';
import type { BudgetState, NewEntryInput } from '@/types';

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function useBudget() {
  const [state, setState] = useState<BudgetState>(loadBudgetState);

  useEffect(() => {
    saveBudgetState(state);
  }, [state]);

  const addEntry = (input: NewEntryInput) =>
    setState(prev => ({
      ...prev,
      entries: [{ ...input, id: createId(), createdAt: Date.now() }, ...prev.entries],
    }));

  const deleteEntry = (id: string) =>
    setState(prev => ({ ...prev, entries: prev.entries.filter(entry => entry.id !== id) }));

  const setAllowance = (allowance: number) => setState(prev => ({ ...prev, allowance }));

  return { allowance: state.allowance, entries: state.entries, addEntry, deleteEntry, setAllowance };
}
