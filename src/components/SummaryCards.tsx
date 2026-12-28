import { Pencil, TrendingDown, Wallet } from 'lucide-react';
import { formatINR } from '@/lib/money';
import type { MonthSummary } from '@/lib/budgetMath';

interface SummaryCardsProps {
  summary: MonthSummary;
  onEditAllowance: () => void;
}

export default function SummaryCards({ summary, onEditAllowance }: SummaryCardsProps) {
  const { allowance, income, spent, remaining, dailySafeLimit, daysLeft, spentToday } = summary;
  const funds = allowance + income;
  const usedPercent = funds > 0 ? Math.min(100, (spent / funds) * 100) : 0;
  const isOverBudget = remaining < 0;

  return (
    <div className="flex flex-col gap-3">
      <section className="relative overflow-hidden rounded-3xl bg-teal-700 p-6 text-white shadow-lg shadow-teal-900/20">
        <p className="text-sm font-medium text-teal-100">Net remaining balance</p>
        <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">{formatINR(remaining)}</p>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-white transition-all duration-700 ease-out"
            style={{ width: `${usedPercent}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-teal-100">
          {formatINR(spent)} used of {formatINR(funds)} available
        </p>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onEditAllowance}
          className="group flex flex-col items-start rounded-3xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-teal-600/40 hover:shadow-md active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/40"
        >
          <span className="flex w-full items-center justify-between text-slate-500 dark:text-slate-400">
            <Wallet className="h-4 w-4" />
            <Pencil className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
          </span>
          <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">Monthly allowance</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {allowance > 0 ? formatINR(allowance) : 'Set amount'}
          </p>
        </button>

        <section className="flex flex-col rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <span className="text-rose-700 dark:text-rose-400">
            <TrendingDown className="h-4 w-4" />
          </span>
          <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">Spent this month</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-rose-700 dark:text-rose-400">
            {formatINR(spent)}
          </p>
        </section>
      </div>

      <section className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-500/20 dark:bg-emerald-500/10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
              Daily safe limit
            </p>
            <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums text-emerald-900 dark:text-emerald-200">
              {formatINR(Math.floor(dailySafeLimit))}
            </p>
          </div>
          <div className="rounded-2xl bg-white/70 px-3 py-2 text-right dark:bg-slate-900/60">
            <p className="text-xs text-slate-600 dark:text-slate-300">{daysLeft} days left</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Today: {formatINR(spentToday)}
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-emerald-900/80 dark:text-emerald-100/80">
          {isOverBudget
            ? 'You are over your balance this month. Hold off on extra spending until more money comes in.'
            : 'Remaining balance divided by the days left in this month, so you know what you can spend today.'}
        </p>
      </section>
    </div>
  );
}
