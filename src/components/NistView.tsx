import { useMemo, useState } from 'react';
import {
  type NistControl,
  type NistFunctionCode,
  type ReadingMode,
} from '../data/auditData';
import { filterNistControls, type NistSummary } from '../utils/auditLogic';

interface NistViewProps {
  mode: ReadingMode;
  controls: NistControl[];
  summary: NistSummary;
  onToggleControl: (id: string) => void;
  onResetControls: () => void;
}

const FUNCTION_FILTERS: Array<{ code: NistFunctionCode | 'ALL'; label: string; toddlerLabel: string }> = [
  { code: 'ALL', label: 'All Functions', toddlerLabel: 'All Rules' },
  { code: 'GV', label: 'Govern', toddlerLabel: 'House Rules' },
  { code: 'ID', label: 'Identify', toddlerLabel: 'Know Toys' },
  { code: 'PR', label: 'Protect', toddlerLabel: 'Lock Door' },
  { code: 'DE', label: 'Detect', toddlerLabel: 'Lookout' },
  { code: 'RS', label: 'Respond', toddlerLabel: 'Help Fast' },
  { code: 'RC', label: 'Recover', toddlerLabel: 'Bounce Back' },
];

export function NistView({
  mode,
  controls,
  summary,
  onToggleControl,
  onResetControls,
}: NistViewProps) {
  const [fnFilter, setFnFilter] = useState<NistFunctionCode | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'done' | 'pending'>('all');
  const [query, setQuery] = useState('');

  const isToddler = mode === 'toddler';

  const filtered = useMemo(
    () =>
      filterNistControls(controls, {
        fn: fnFilter,
        status: statusFilter,
        query,
      }),
    [controls, fnFilter, statusFilter, query]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900">
            {isToddler
              ? 'Six Safe Steps for Our Robot (NIST CSF 2.0)'
              : 'NIST Cybersecurity Framework 2.0 Control Matrix'}
          </h1>
          <p className="text-sm text-slate-600">
            {isToddler
              ? 'Tap any box to check off a rule as we tidy up the workshop, eh!'
              : 'Interactive compliance checklist mapped to industrial image-upload APIs, model weights, and factory inference hosts.'}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-700 tabular-nums">
            {summary.completed} of {summary.total} complete ({summary.completionPct}%)
          </span>
          <button
            type="button"
            onClick={onResetControls}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
          >
            Reset Defaults
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter by NIST function"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
        >
          {FUNCTION_FILTERS.map((f) => {
            const active = fnFilter === f.code;
            return (
              <button
                key={f.code}
                type="button"
                onClick={() => setFnFilter(f.code)}
                aria-pressed={active}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isToddler ? f.toddlerLabel : f.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(['all', 'done', 'pending'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                aria-pressed={statusFilter === status}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === status
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {status === 'all' ? 'All' : status === 'done' ? 'Done' : 'Pending'}
              </button>
            ))}
          </div>

          <div>
            <label htmlFor="nist-search" className="sr-only">
              Search NIST controls
            </label>
            <input
              id="nist-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isToddler ? 'Find a safety rule...' : 'Filter by control, OpenCV, API...'}
              className="w-64 px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-red-700"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">
            {isToddler ? 'No safety rules matched that search, sorry!' : 'No NIST controls match your filter'}
          </p>
          <p className="text-sm text-slate-600">
            {isToddler
              ? 'Try clearing your search box to see all nine rules again.'
              : 'Clear the search query or reset the status filter to inspect all controls.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setFnFilter('ALL');
              setStatusFilter('all');
              setQuery('');
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors"
          >
            Show All Controls
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {filtered.map((control) => (
            <div
              key={control.id}
              className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors"
            >
              <div className="flex items-start gap-4">
                <input
                  id={`chk-${control.id}`}
                  type="checkbox"
                  checked={control.completed}
                  onChange={() => onToggleControl(control.id)}
                  aria-label={`Mark ${control.id} ${control.title} as complete`}
                  className="mt-1 h-5 w-5 rounded border-slate-300 accent-red-700 cursor-pointer shrink-0"
                />
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-700">{control.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isToddler ? control.toddlerFunctionName : control.functionName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{control.category}</span>
                  </div>
                  <label
                    htmlFor={`chk-${control.id}`}
                    className="block text-base font-semibold text-slate-900 cursor-pointer"
                  >
                    {isToddler ? control.toddlerTitle : control.title}
                  </label>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                    {isToddler ? control.toddlerCanadianDetail : control.engineeringDetail}
                  </p>
                  <p className="text-xs font-mono text-slate-500">
                    Artifact: {control.artifact}
                  </p>
                </div>
              </div>

              <span
                className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                  control.completed ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {control.completed ? 'Implemented' : 'Action Needed'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
