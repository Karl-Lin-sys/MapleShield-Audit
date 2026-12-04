import { useMemo, useState } from 'react';
import { ExportView } from './components/ExportView';
import { Header, type ActiveTab } from './components/Header';
import { NistView } from './components/NistView';
import { OverviewView } from './components/OverviewView';
import { PythonBigOView } from './components/PythonBigOView';
import {
  INITIAL_NIST_CONTROLS,
  type NistControl,
  type ReadingMode,
} from './data/auditData';
import { computeNistSummary, toggleControlStatus } from './utils/auditLogic';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [mode, setMode] = useState<ReadingMode>('toddler');
  const [controls, setControls] = useState<NistControl[]>(INITIAL_NIST_CONTROLS);

  const summary = useMemo(() => computeNistSummary(controls), [controls]);

  const handleToggleControl = (id: string) => {
    setControls((prev) => toggleControlStatus(prev, id));
  };

  const handleResetControls = () => {
    setControls(INITIAL_NIST_CONTROLS);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header activeTab={activeTab} onSelectTab={setActiveTab} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>NIST CSF 2.0 Workbench</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {summary.completed}/{summary.total} Controls Ready
            </span>
          </div>

          <div
            role="group"
            aria-label="Explanation reading level"
            className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setMode('toddler')}
              aria-pressed={mode === 'toddler'}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'toddler'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Toddler Canadian English
            </button>
            <button
              type="button"
              onClick={() => setMode('engineering')}
              aria-pressed={mode === 'engineering'}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'engineering'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Engineering Reference
            </button>
          </div>
        </div>

        {activeTab === 'overview' && (
          <OverviewView
            mode={mode}
            summary={summary}
            onNavigateNist={() => setActiveTab('nist')}
            onNavigatePython={() => setActiveTab('python')}
          />
        )}

        {activeTab === 'nist' && (
          <NistView
            mode={mode}
            controls={controls}
            summary={summary}
            onToggleControl={handleToggleControl}
            onResetControls={handleResetControls}
          />
        )}

        {activeTab === 'python' && <PythonBigOView mode={mode} />}

        {activeTab === 'export' && <ExportView mode={mode} controls={controls} />}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>MapleShield Audit · NIST CSF 2.0 & Industrial Vision Reference</span>
          <span>Canadian English & Engineering Modes · Local Browser Export</span>
        </div>
      </footer>
    </div>
  );
}
