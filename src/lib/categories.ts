import { Banknote, Bus, MoreHorizontal, Printer, Users, Utensils, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { EntryType } from '@/types';

export interface Category {
  id: string;
  label: string;
  type: EntryType;
  icon: LucideIcon;
  bar: string;
  tint: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'transport',
    label: 'Transport/Auto',
    type: 'expense',
    icon: Bus,
    bar: 'bg-sky-500',
    tint: 'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300',
  },
  {
    id: 'canteen',
    label: 'Canteen/Food',
    type: 'expense',
    icon: Utensils,
    bar: 'bg-orange-500',
    tint: 'bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300',
  },
  {
    id: 'prints',
    label: 'Prints/Stationery',
    type: 'expense',
    icon: Printer,
    bar: 'bg-yellow-500',
    tint: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/15 dark:text-yellow-300',
  },
  {
    id: 'hangout',
    label: 'Hangout',
    type: 'expense',
    icon: Users,
    bar: 'bg-pink-500',
    tint: 'bg-pink-100 text-pink-800 dark:bg-pink-500/15 dark:text-pink-300',
  },
  {
    id: 'misc',
    label: 'Misc',
    type: 'expense',
    icon: MoreHorizontal,
    bar: 'bg-slate-500',
    tint: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
  },
  {
    id: 'pocket-money',
    label: 'Pocket Money',
    type: 'income',
    icon: Wallet,
    bar: 'bg-emerald-500',
    tint: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
  {
    id: 'extra-cash',
    label: 'Extra Cash',
    type: 'income',
    icon: Banknote,
    bar: 'bg-emerald-500',
    tint: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
];

export const EXPENSE_CATEGORIES = CATEGORIES.filter(c => c.type === 'expense');

const CATEGORY_BY_ID: Record<string, Category> = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

export function getCategory(id: string): Category {
  return CATEGORY_BY_ID[id] ?? CATEGORY_BY_ID.misc;
}
