import { useState } from 'react';
import {
  FUNCTION_COMPLEXITIES,
  PYTHON_REFERENCE_CODE,
  TECH_STACK_COMPARISONS,
  type ReadingMode,
} from '../data/auditData';

interface PythonBigOViewProps {
  mode: ReadingMode;
}

export function PythonBigOView({ mode }: PythonBigOViewProps) {
  const [selectedFnName, setSelectedFnName] = useState(FUNCTION_COMPLEXITIES[0].name);
  const [copied, setCopied] = useState(false);

  const isToddler = mode === 'toddler';
  const activeFn =
    FUNCTION_COMPLEXITIES.find((f) => f.name === selectedFnName) ??
    FUNCTION_COMPLEXITIES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PYTHON_REFERENCE_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadPy = () => {
    const blob = new Blob([PYTHON_REFERENCE_CODE], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ai_vision_pipeline.py';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900">
            {isToddler
              ? 'Picking the Best Robot Tools & Counting How Fast They Work'
              : 'Technology Selection & Leak-Free Python Reference (Big-O)'}
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            {isToddler
              ? 'Here is why we pick one tidy toolbox instead of carrying five heavy bags, plus safe Python code that cleans up after itself!'
              : 'Comparison of the technologies named in the 104 listing grounded in official PyTorch, TensorFlow, and OpenCV patterns, paired with bounded-memory Python code.'}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Technology</th>
                <th className="py-3 px-4">Job Listing Role</th>
                <th className="py-3 px-4">
                  {isToddler ? 'Simple Explanation' : 'Official Pattern & Memory Pitfall'}
                </th>
                <th className="py-3 px-4">Recommended Architecture</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {TECH_STACK_COMPARISONS.map((row) => (
                <tr key={row.technology} className="hover:bg-slate-50/70 align-top">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                    {row.technology}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{row.roleInJobAd}</td>
                  <td className="py-3.5 px-4 text-slate-700 leading-relaxed max-w-md">
                    {isToddler ? (
                      row.toddlerNote
                    ) : (
                      <div className="space-y-1">
                        <p>{row.officialDocStrength}</p>
                        <p className="text-xs text-red-700">
                          Pitfall: {row.memoryLeakOrPitfall}
                        </p>
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-slate-800">{row.recommendedRole}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="bigo-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1">
            <h2 id="bigo-heading" className="text-lg font-bold text-slate-900">
              {isToddler
                ? 'How Fast Is Each Robot Step? (Big-O)'
                : 'Per-Function Big-O Time & Space Analysis'}
            </h2>
            <p className="text-sm text-slate-600">
              {isToddler
                ? 'Click a step name to see how much time and desk space it uses.'
                : 'Select a function to inspect asymptotic complexity and leak-prevention guarantees.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {FUNCTION_COMPLEXITIES.map((fn) => {
              const selected = fn.name === activeFn.name;
              return (
                <button
                  key={fn.name}
                  type="button"
                  onClick={() => setSelectedFnName(fn.name)}
                  aria-pressed={selected}
                  className={`w-full text-left p-4 transition-colors focus-visible:outline-2 focus-visible:outline-red-700 ${
                    selected ? 'bg-slate-900 text-white' : 'hover:bg-slate-50 text-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold truncate">
                      {fn.name}
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        selected ? 'text-slate-200' : 'text-slate-500'
                      }`}
                    >
                      {fn.timeComplexity}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="font-mono text-sm font-semibold text-slate-900 break-all">
              {activeFn.signature}
            </h3>
            <dl className="grid grid-cols-2 gap-3 text-xs border-y border-slate-200 py-3">
              <div>
                <dt className="text-slate-500">Time Complexity</dt>
                <dd className="font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">
                  {activeFn.timeComplexity}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Space Complexity</dt>
                <dd className="font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">
                  {activeFn.spaceComplexity}
                </dd>
              </div>
            </dl>
            <p className="text-sm text-slate-700 leading-relaxed">
              {isToddler ? activeFn.toddlerExplanation : activeFn.officialPattern}
            </p>
            <p className="text-xs text-slate-500">
              Bad practice avoided: {activeFn.pitfallAvoided}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-slate-300">
              ai_vision_pipeline.py
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 rounded-md hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? 'Copied' : 'Copy Code'}
              </button>
              <button
                type="button"
                onClick={handleDownloadPy}
                className="px-3 py-1.5 text-xs font-medium text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors whitespace-nowrap shrink-0"
              >
                Download .py
              </button>
            </div>
          </div>
          <pre className="p-4 text-xs text-slate-100 font-mono overflow-x-auto leading-relaxed max-h-[620px]">
            <code>{PYTHON_REFERENCE_CODE}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
