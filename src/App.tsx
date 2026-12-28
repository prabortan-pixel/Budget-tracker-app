import { useState } from 'react';
import { Wallet } from 'lucide-react';
import AddEntrySheet from '@/components/AddEntrySheet';
import AllowanceSheet from '@/components/AllowanceSheet';
import BottomNav, { type Tab } from '@/components/BottomNav';
import CalendarView from '@/components/CalendarView';
import CategoryBreakdown from '@/components/CategoryBreakdown';
import DaySheet from '@/components/DaySheet';
import SummaryCards from '@/components/SummaryCards';
import TransactionList from '@/components/TransactionList';
import { useBudget } from '@/hooks/useBudget';
import { getCategoryTotals, getMonthEntries, sortEntries, summarizeMonth } from '@/lib/budgetMath';
import { formatLongDate, getMonthKey, toISODate } from '@/lib/dates';
import type { NewEntryInput } from '@/types';

type SheetState = { kind: 'add'; date: string } | { kind: 'day'; date: string } | { kind: 'allowance' } | null;

const RECENT_LIMIT = 10;

export default function App() {
  const { allowance, entries, addEntry, deleteEntry, setAllowance } = useBudget();
  const [tab, setTab] = useState<Tab>('overview');
  const [sheet, setSheet] = useState<SheetState>(null);

  const today = new Date();
  const todayISO = toISODate(today);
  const monthEntries = getMonthEntries(entries, getMonthKey(today));
  const summary = summarizeMonth(allowance, monthEntries, today);
  const categoryTotals = getCategoryTotals(monthEntries);
  const recent = sortEntries(monthEntries).slice(0, RECENT_LIMIT);

  const closeSheet = () => setSheet(null);

  const handleSaveEntry = (entry: NewEntryInput) => {
    addEntry(entry);
    setSheet(null);
  };

  const handleSaveAllowance = (amount: number) => {
    setAllowance(amount);
    setSheet(null);
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main className="flex-1 px-4 pb-32 pt-6">
        {tab === 'overview' ? (
          <div key="overview" className="flex animate-fade-in flex-col gap-5">
            <header className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-sm text-slate-500 dark:text-slate-400">{formatLongDate(todayISO)}</p>
                <h1 className="text-2xl font-semibold tracking-tight">Pocket Budget</h1>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-md shadow-teal-900/20">
                <Wallet className="h-5 w-5" />
              </div>
            </header>

            <SummaryCards summary={summary} onEditAllowance={() => setSheet({ kind: 'allowance' })} />

            <CategoryBreakdown totals={categoryTotals} spent={summary.spent} />

            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Recent this month</h2>
              <div className="mt-1">
                <TransactionList
                  entries={recent}
                  showDate
                  onDelete={deleteEntry}
                  emptyMessage="No entries this month yet. Tap + to add your first one."
                />
              </div>
            </section>
          </div>
        ) : (
          <div key="calendar" className="flex animate-fade-in flex-col gap-5">
            <header>
              <p className="text-sm text-slate-500 dark:text-slate-400">Tap any day to see its breakdown</p>
              <h1 className="text-2xl font-semibold tracking-tight">Calendar</h1>
            </header>
            <CalendarView
              entries={entries}
              allowance={allowance}
              onSelectDate={date => setSheet({ kind: 'day', date })}
            />
          </div>
        )}
      </main>

      <BottomNav active={tab} onChange={setTab} onAdd={() => setSheet({ kind: 'add', date: todayISO })} />

      {sheet?.kind === 'add' && (
        <AddEntrySheet defaultDate={sheet.date} onClose={closeSheet} onSave={handleSaveEntry} />
      )}
      {sheet?.kind === 'day' && (
        <DaySheet
          date={sheet.date}
          entries={entries.filter(entry => entry.date === sheet.date)}
          onAdd={() => setSheet({ kind: 'add', date: sheet.date })}
          onDelete={deleteEntry}
          onClose={closeSheet}
        />
      )}
      {sheet?.kind === 'allowance' && (
        <AllowanceSheet allowance={allowance} onClose={closeSheet} onSave={handleSaveAllowance} />
      )}
    </div>
  );
}
