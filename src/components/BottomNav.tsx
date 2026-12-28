import { CalendarDays, LayoutDashboard, Plus, type LucideIcon } from 'lucide-react';

export type Tab = 'overview' | 'calendar';

interface BottomNavProps {
  active: Tab;
  onChange: (tab: Tab) => void;
  onAdd: () => void;
}

const LEFT_TAB = { value: 'overview', label: 'Overview', icon: LayoutDashboard } as const;
const RIGHT_TAB = { value: 'calendar', label: 'Calendar', icon: CalendarDays } as const;

export default function BottomNav({ active, onChange, onAdd }: BottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center px-6 pb-2 pt-2">
        <NavTab tab={LEFT_TAB} active={active === LEFT_TAB.value} onSelect={() => onChange(LEFT_TAB.value)} />
        <button
          type="button"
          aria-label="Add entry"
          onClick={onAdd}
          className="-mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-teal-700 text-white shadow-lg shadow-teal-900/30 ring-4 ring-slate-50 transition duration-200 hover:scale-105 hover:bg-teal-800 active:scale-95 dark:ring-slate-950"
        >
          <Plus className="h-7 w-7" />
        </button>
        <NavTab tab={RIGHT_TAB} active={active === RIGHT_TAB.value} onSelect={() => onChange(RIGHT_TAB.value)} />
      </div>
    </nav>
  );
}

interface NavTabProps {
  tab: { label: string; icon: LucideIcon };
  active: boolean;
  onSelect: () => void;
}

function NavTab({ tab, active, onSelect }: NavTabProps) {
  const Icon = tab.icon;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active ? 'page' : undefined}
      className={`flex flex-col items-center justify-self-center gap-1 rounded-xl px-4 py-1 text-xs font-medium transition-colors duration-200 ${
        active
          ? 'text-teal-700 dark:text-teal-300'
          : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
      }`}
    >
      <Icon className={`h-5 w-5 transition-transform duration-200 ${active ? 'scale-110' : ''}`} />
      {tab.label}
    </button>
  );
}
