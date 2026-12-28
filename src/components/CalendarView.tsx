import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatINR } from '@/lib/money';
import { formatLongDate, formatMonthLabel, getDaysInMonth, toISODate } from '@/lib/dates';
import { getDayTone, getDayTotals, getMonthEntries, totalsOf, type DayTone } from '@/lib/budgetMath';
import type { Entry } from '@/types';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const TONE_DOT: Record<DayTone, string> = {
  none: 'bg-transparent',
  low: 'bg-emerald-500',
  high: 'bg-rose-500',
  income: 'bg-sky-500',
};

const LEGEND: { tone: Exclude<DayTone, 'none'>; label: string }[] = [
  { tone: 'low', label: 'Within daily budget' },
  { tone: 'high', label: 'Over daily budget' },
  { tone: 'income', label: 'Income only' },
];

interface CalendarViewProps {
  entries: Entry[];
  allowance: number;
  onSelectDate: (iso: string) => void;
}

export default function CalendarView({ entries, allowance, onSelectDate }: CalendarViewProps) {
  const now = new Date();
  const todayISO = toISODate(now);
  const [cursor, setCursor] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const { year, month } = cursor;

  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
  const daysInMonth = getDaysInMonth(year, month);
  const leadingBlanks = (new Date(year, month, 1).getDay() + 6) % 7;
  const dailyBudget = allowance / daysInMonth;
  const dayTotals = getDayTotals(entries);
  const monthTotals = totalsOf(getMonthEntries(entries, monthKey));
  const dayNumbers = Array.from({ length: daysInMonth }, (_, index) => index + 1);

  function shiftMonth(delta: number) {
    setCursor(prev => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => shiftMonth(-1)}
          className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 active:scale-90 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="text-center">
          <p key={monthKey} className="animate-fade-in text-base font-semibold text-slate-900 dark:text-slate-100">
            {formatMonthLabel(year, month)}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {formatINR(monthTotals.spent)} spent · {formatINR(monthTotals.income)} received
          </p>
        </div>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => shiftMonth(1)}
          className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 active:scale-90 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
        {WEEKDAYS.map(day => (
          <span key={day} className="py-1">
            {day}
          </span>
        ))}
      </div>

      <div key={`grid-${monthKey}`} className="mt-1 grid grid-cols-7 gap-1 animate-fade-in">
        {Array.from({ length: leadingBlanks }, (_, index) => (
          <span key={`blank-${index}`} />
        ))}
        {dayNumbers.map(day => {
          const iso = `${monthKey}-${String(day).padStart(2, '0')}`;
          const isToday = iso === todayISO;
          const tone = getDayTone(dayTotals[iso], dailyBudget);
          return (
            <button
              key={iso}
              type="button"
              aria-label={formatLongDate(iso)}
              onClick={() => onSelectDate(iso)}
              className={`flex aspect-square flex-col items-center justify-center rounded-2xl text-sm font-medium tabular-nums transition duration-150 active:scale-90 ${
                isToday
                  ? 'bg-teal-700 text-white shadow-md shadow-teal-900/20 hover:bg-teal-800'
                  : 'text-slate-800 hover:bg-teal-50 dark:text-slate-200 dark:hover:bg-teal-500/10'
              }`}
            >
              {day}
              <span className={`mt-1 h-1.5 w-1.5 rounded-full ${TONE_DOT[tone]}`} />
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
        {LEGEND.map(item => (
          <span key={item.tone} className="inline-flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${TONE_DOT[item.tone]}`} />
            {item.label}
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        Daily budget for this month: {formatINR(dailyBudget)} (allowance divided by days)
      </p>
    </section>
  );
}
