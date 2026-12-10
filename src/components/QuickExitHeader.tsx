import { LogOut, ShieldCheck } from 'lucide-react';

export function QuickExitHeader() {
  const handleQuickExit = () => {
    window.location.replace('https://www.bbc.co.uk/weather');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-slate-900 text-white">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/20 text-sky-300">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-base font-bold leading-tight text-white">
              Rights at Work
            </p>
            <p className="text-xs text-slate-300">
              Private &middot; On-device only
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleQuickExit}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-500"
          aria-label="Quick Exit: leave this site immediately to BBC Weather"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Quick Exit</span>
        </button>
      </div>
    </header>
  );
}
