import { useState, type FormEvent } from 'react';
import AmountInput from '@/components/AmountInput';
import Sheet from '@/components/Sheet';
import { CATEGORIES } from '@/lib/categories';
import { isValidAmount, roundMoney } from '@/lib/money';
import type { EntryType, NewEntryInput } from '@/types';

const TYPE_OPTIONS: { value: EntryType; label: string; active: string; submit: string }[] = [
  { value: 'expense', label: 'Expense', active: 'bg-rose-700 text-white', submit: 'bg-rose-700 hover:bg-rose-800' },
  { value: 'income', label: 'Income', active: 'bg-emerald-700 text-white', submit: 'bg-emerald-700 hover:bg-emerald-800' },
];

const INPUT_CLASS =
  'rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500';

const LABEL_CLASS = 'text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400';

interface AddEntrySheetProps {
  defaultDate: string;
  onClose: () => void;
  onSave: (entry: NewEntryInput) => void;
}

export default function AddEntrySheet({ defaultDate, onClose, onSave }: AddEntrySheetProps) {
  const [type, setType] = useState<EntryType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(defaultDate);

  const amountValue = Number(amount);
  const canSave = isValidAmount(amountValue) && category !== '' && date !== '';
  const typeOption = TYPE_OPTIONS.find(option => option.value === type) ?? TYPE_OPTIONS[0];
  const categories = CATEGORIES.filter(item => item.type === type);

  function handleTypeChange(next: EntryType) {
    setType(next);
    setCategory('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;
    onSave({ type, amount: roundMoney(amountValue), category, note: note.trim(), date });
  }

  return (
    <Sheet title="New entry" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div role="group" aria-label="Entry type" className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
          {TYPE_OPTIONS.map(option => {
            const selected = type === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() => handleTypeChange(option.value)}
                className={`rounded-xl py-2.5 text-sm font-semibold transition-all duration-200 ${
                  selected
                    ? `${option.active} shadow-sm`
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <AmountInput value={amount} onChange={setAmount} />

        <fieldset className="flex flex-col gap-3">
          <legend className={`mb-3 ${LABEL_CLASS}`}>Category</legend>
          <div className="flex flex-wrap gap-2">
            {categories.map(item => {
              const Icon = item.icon;
              const selected = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCategory(item.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 active:scale-95 ${
                    selected
                      ? `${item.tint} ring-2 ring-teal-600 ring-offset-2 ring-offset-white dark:ring-offset-slate-900`
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        <label className="flex flex-col gap-2">
          <span className={LABEL_CLASS}>Note (optional)</span>
          <input
            type="text"
            value={note}
            maxLength={80}
            placeholder="e.g. Samosa and chai"
            onChange={event => setNote(event.target.value)}
            className={INPUT_CLASS}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className={LABEL_CLASS}>Date</span>
          <input
            type="date"
            value={date}
            onChange={event => setDate(event.target.value)}
            className={`${INPUT_CLASS} dark:[color-scheme:dark]`}
          />
        </label>

        <button
          type="submit"
          disabled={!canSave}
          className={`w-full rounded-2xl py-3.5 text-sm font-semibold text-white shadow-md transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${typeOption.submit}`}
        >
          Save {type}
        </button>
      </form>
    </Sheet>
  );
}
