import { EXPENSE_CATEGORIES } from '@/lib/categories';
import { getDaysInMonth, getDaysLeftInMonth, toISODate } from '@/lib/dates';
import type { Entry } from '@/types';

export interface DayTotals {
  spent: number;
  income: number;
}

export interface MonthSummary extends DayTotals {
  allowance: number;
  remaining: number;
  daysLeft: number;
  dailySafeLimit: number;
  dailyBudget: number;
  spentToday: number;
}

export interface CategoryTotal {
  id: string;
  total: number;
  share: number;
}

export type DayTone = 'none' | 'low' | 'high' | 'income';

export function totalsOf(entries: Entry[]): DayTotals {
  return entries.reduce<DayTotals>(
    (acc, entry) => {
      if (entry.type === 'expense') acc.spent += entry.amount;
      else acc.income += entry.amount;
      return acc;
    },
    { spent: 0, income: 0 },
  );
}

export function getMonthEntries(entries: Entry[], monthKey: string): Entry[] {
  return entries.filter(entry => entry.date.startsWith(monthKey));
}

export function sortEntries(entries: Entry[]): Entry[] {
  return [...entries].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);
}

export function summarizeMonth(allowance: number, monthEntries: Entry[], today: Date): MonthSummary {
  const todayISO = toISODate(today);
  const totals = totalsOf(monthEntries);
  const remaining = allowance + totals.income - totals.spent;
  const daysLeft = getDaysLeftInMonth(today);
  return {
    allowance,
    ...totals,
    remaining,
    daysLeft,
    dailySafeLimit: Math.max(remaining, 0) / daysLeft,
    dailyBudget: allowance / getDaysInMonth(today.getFullYear(), today.getMonth()),
    spentToday: totalsOf(monthEntries.filter(entry => entry.date === todayISO)).spent,
  };
}

export function getCategoryTotals(monthEntries: Entry[]): CategoryTotal[] {
  const expenses = monthEntries.filter(entry => entry.type === 'expense');
  const spent = totalsOf(expenses).spent;
  return EXPENSE_CATEGORIES.map(category => {
    const total = totalsOf(expenses.filter(entry => entry.category === category.id)).spent;
    return { id: category.id, total, share: spent > 0 ? total / spent : 0 };
  }).sort((a, b) => b.total - a.total);
}

export function getDayTotals(entries: Entry[]): Record<string, DayTotals> {
  const byDay: Record<string, DayTotals> = {};
  for (const entry of entries) {
    const day = (byDay[entry.date] ??= { spent: 0, income: 0 });
    if (entry.type === 'expense') day.spent += entry.amount;
    else day.income += entry.amount;
  }
  return byDay;
}

export function getDayTone(totals: DayTotals | undefined, dailyBudget: number): DayTone {
  if (!totals) return 'none';
  if (totals.spent > 0) return totals.spent > dailyBudget ? 'high' : 'low';
  return totals.income > 0 ? 'income' : 'none';
}
