import { Plus } from 'lucide-react';
import Sheet from '@/components/Sheet';
import TransactionList from '@/components/TransactionList';
import { sortEntries, totalsOf } from '@/lib/budgetMath';
import { formatLongDate } from '@/lib/dates';
import { formatINR } from '@/lib/money';
import type { Entry } from '@/types';

interface DaySheetProps {
  date: string;
  entries: Entry[];
  onAdd: () => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export default function DaySheet({ date, entries, onAdd, onDelete, onClose }: DaySheetProps) {
  const totals = totalsOf(entries);

  return (
    <Sheet title={formatLongDate(date)} onClose={onClose}>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-rose-50 p-4 dark:bg-rose-500/10">
          <p className="text-xs font-medium text-rose-800 dark:text-rose-300">Total spent</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-rose-900 dark:text-rose-200">
            {formatINR(totals.spent)}
          </p>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-500/10">
          <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">Income received</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-emerald-900 dark:text-emerald-200">
            {formatINR(totals.income)}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Transactions</h3>
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-1.5 rounded-full bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-800 active:scale-95"
        >
          <Plus className="h-3.5 w-3.5" />
          Add for this day
        </button>
      </div>

      <div className="mt-2">
        <TransactionList
          entries={sortEntries(entries)}
          onDelete={onDelete}
          emptyMessage="Nothing recorded for this day yet."
        />
      </div>
    </Sheet>
  );
}
