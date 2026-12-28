import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { getCategory } from '@/lib/categories';
import { formatINR } from '@/lib/money';
import { formatShortDate } from '@/lib/dates';
import type { Entry } from '@/types';

interface TransactionListProps {
  entries: Entry[];
  showDate?: boolean;
  onDelete?: (id: string) => void;
  emptyMessage: string;
}

export default function TransactionList({ entries, showDate = false, onDelete, emptyMessage }: TransactionListProps) {
  if (entries.length === 0) {
    return <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">{emptyMessage}</p>;
  }

  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {entries.map(entry => (
        <TransactionRow key={entry.id} entry={entry} showDate={showDate} onDelete={onDelete} />
      ))}
    </ul>
  );
}

interface TransactionRowProps {
  entry: Entry;
  showDate: boolean;
  onDelete?: (id: string) => void;
}

function TransactionRow({ entry, showDate, onDelete }: TransactionRowProps) {
  const [confirming, setConfirming] = useState(false);
  const category = getCategory(entry.category);
  const Icon = category.icon;
  const isIncome = entry.type === 'income';
  const details = [showDate ? formatShortDate(entry.date) : null, entry.note].filter(Boolean).join(' · ');

  return (
    <li className="flex items-center gap-3 py-3">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${category.tint}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{category.label}</p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">{details || 'No note'}</p>
      </div>
      <p
        className={`shrink-0 text-sm font-semibold tabular-nums ${
          isIncome ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
        }`}
      >
        {isIncome ? '+' : '-'}
        {formatINR(entry.amount)}
      </p>
      {onDelete &&
        (confirming ? (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => onDelete(entry.id)}
              className="rounded-lg bg-rose-700 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-800"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="rounded-lg px-2 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Keep
            </button>
          </div>
        ) : (
          <button
            type="button"
            aria-label="Delete entry"
            onClick={() => setConfirming(true)}
            className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        ))}
    </li>
  );
}
