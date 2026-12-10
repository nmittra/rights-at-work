import { BookOpen, CalendarClock, Compass, FileText } from 'lucide-react';

export type AppTab = 'deadlines' | 'triage' | 'diary' | 'letters';

interface TabNavProps {
  readonly activeTab: AppTab;
  readonly onSelectTab: (tab: AppTab) => void;
}

const TABS: ReadonlyArray<{
  readonly id: AppTab;
  readonly label: string;
  readonly Icon: typeof CalendarClock;
}> = [
  { id: 'deadlines', label: 'Deadlines', Icon: CalendarClock },
  { id: 'triage', label: 'Triage', Icon: Compass },
  { id: 'diary', label: 'Diary', Icon: BookOpen },
  { id: 'letters', label: 'Letters', Icon: FileText },
];

export function TabNav({ activeTab, onSelectTab }: TabNavProps) {
  return (
    <nav
      aria-label="Primary sections"
      className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4"
    >
      {TABS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelectTab(id)}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
