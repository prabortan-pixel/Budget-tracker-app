import { sanitizeAmountInput } from '@/lib/money';

interface AmountInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function AmountInput({ value, onChange }: AmountInputProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">Amount</span>
      <span className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-600/20 dark:border-slate-700 dark:bg-slate-800">
        <span aria-hidden="true" className="text-2xl font-semibold text-slate-500 dark:text-slate-400">
          ₹
        </span>
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          autoFocus
          placeholder="0"
          value={value}
          onChange={event => onChange(sanitizeAmountInput(event.target.value))}
          className="w-full bg-transparent py-3 text-3xl font-semibold tabular-nums text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
      </span>
    </label>
  );
}
