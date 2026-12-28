import { useState, type FormEvent } from 'react';
import AmountInput from '@/components/AmountInput';
import Sheet from '@/components/Sheet';
import { isValidAmount, roundMoney } from '@/lib/money';

interface AllowanceSheetProps {
  allowance: number;
  onClose: () => void;
  onSave: (amount: number) => void;
}

export default function AllowanceSheet({ allowance, onClose, onSave }: AllowanceSheetProps) {
  const [value, setValue] = useState(allowance > 0 ? String(allowance) : '');
  const amountValue = Number(value);
  const canSave = isValidAmount(amountValue);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;
    onSave(roundMoney(amountValue));
  }

  return (
    <Sheet title="Monthly allowance" onClose={onClose}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Enter the total pocket money you receive each month. Your daily safe limit is worked out from it.
        </p>
        <AmountInput value={value} onChange={setValue} />
        <button
          type="submit"
          disabled={!canSave}
          className="w-full rounded-2xl bg-teal-700 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-teal-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Save allowance
        </button>
      </form>
    </Sheet>
  );
}
