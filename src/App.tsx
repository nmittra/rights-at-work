import { useState } from 'react';
import { DeadlineCalculator } from './components/DeadlineCalculator';
import { IncidentDiary } from './components/IncidentDiary';
import { LegalFooter } from './components/LegalFooter';
import { LetterBuilder } from './components/LetterBuilder';
import { QuickExitHeader } from './components/QuickExitHeader';
import { TabNav, type AppTab } from './components/TabNav';
import { TriageFlow } from './components/TriageFlow';

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('deadlines');

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <QuickExitHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8">
        <div className="mb-6 space-y-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Know your workplace rights. Act before deadlines pass.
          </h1>
          <p className="text-base text-slate-600">
            Free, offline-capable toolkit for workers in England, Scotland, and
            Wales. Everything stays on your device.
          </p>
        </div>

        <TabNav activeTab={activeTab} onSelectTab={setActiveTab} />

        {activeTab === 'deadlines' && <DeadlineCalculator />}
        {activeTab === 'triage' && <TriageFlow />}
        {activeTab === 'diary' && <IncidentDiary />}
        {activeTab === 'letters' && <LetterBuilder />}
      </main>

      <LegalFooter />
    </div>
  );
}

export default App;
