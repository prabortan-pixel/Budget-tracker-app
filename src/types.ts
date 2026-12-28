export type EntryType = 'income' | 'expense';

export interface Entry {
  id: string;
  type: EntryType;
  amount: number;
  category: string;
  note: string;
  date: string;
  createdAt: number;
}

export type NewEntryInput = Omit<Entry, 'id' | 'createdAt'>;

export interface BudgetState {
  allowance: number;
  entries: Entry[];
}
