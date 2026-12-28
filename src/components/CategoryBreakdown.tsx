import { getCategory } from '@/lib/categories';
import { formatINR } from '@/lib/money';
import type { CategoryTotal } from '@/lib/budgetMath';

interface CategoryBreakdownProps {
  totals: CategoryTotal[];
  spent: number;
}

export default function CategoryBreakdown({ totals, spent }: CategoryBreakdownProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Where it went</h2>
        <span className="text-xs text-slate-500 dark:text-slate-400">{formatINR(spent)} total</span>
      </div>

      {spent === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
          No expenses yet this month.
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-4">
          {totals.map(row => {
            const category = getCategory(row.id);
            const Icon = category.icon;
            return (
              <li key={row.id}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                  <span className="flex min-w-0 items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                    <Icon className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                    <span className="truncate">{category.label}</span>
                  </span>
                  <span className="shrink-0 tabular-nums text-slate-900 dark:text-slate-100">
                    {formatINR(row.total)}
                    <span className="ml-1.5 text-xs text-slate-500 dark:text-slate-400">
                      {Math.round(row.share * 100)}%
                    </span>
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${category.bar} transition-all duration-700 ease-out`}
                    style={{ width: `${row.share * 100}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
