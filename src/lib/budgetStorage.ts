import type { BudgetState, Entry } from '@/types';

const STORAGE_KEY = 'pocket-budget:v1';

const EMPTY_STATE: BudgetState = { allowance: 0, entries: [] };

function isEntry(value: unknown): value is Entry {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;
  return (
    (entry.type === 'income' || entry.type === 'expense') &&
    typeof entry.id === 'string' &&
    typeof entry.amount === 'number' &&
    Number.isFinite(entry.amount) &&
    typeof entry.category === 'string' &&
    typeof entry.note === 'string' &&
    typeof entry.date === 'string' &&
    typeof entry.createdAt === 'number'
  );
}

export function loadBudgetState(): BudgetState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<BudgetState>;
    const allowance =
      typeof parsed.allowance === 'number' && Number.isFinite(parsed.allowance) ? parsed.allowance : 0;
    const entries = Array.isArray(parsed.entries) ? parsed.entries.filter(isEntry) : [];
    return { allowance, entries };
  } catch {
    return EMPTY_STATE;
  }
}

export function saveBudgetState(state: BudgetState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be unavailable (private mode, quota); the app keeps working in memory.
  }
}
