import { useState } from 'react';
import {
  PYTHON_REFERENCE_CODE,
  THREE_SOLUTIONS,
  type NistControl,
  type ReadingMode,
} from '../data/auditData';
import {
  computeNistSummary,
  generateJsonReport,
  generateMarkdownReport,
} from '../utils/auditLogic';

interface ExportViewProps {
  mode: ReadingMode;
  controls: NistControl[];
}

const GIT_COMMANDS = `mkdir mapleshield-nist-vision && cd mapleshield-nist-vision
# Place downloaded ai_vision_pipeline.py and nist-csf-report.md here
git init
git add .
git commit -m "Add NIST CSF 2.0 vision AI audit and safe Python pipeline"
git branch -M main
git remote add origin https://github.com/<your-username>/mapleshield-nist-vision.git
git push -u origin main`;

export function ExportView({ mode, controls }: ExportViewProps) {
  const [copiedGit, setCopiedGit] = useState(false);
  const isToddler = mode === 'toddler';
  const summary = computeNistSummary(controls);

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyGit = async () => {
    try {
      await navigator.clipboard.writeText(GIT_COMMANDS);
      setCopiedGit(true);
      setTimeout(() => setCopiedGit(false), 2000);
    } catch {
      setCopiedGit(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2 border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-900">
          {isToddler
            ? 'Save Your Safety Backpack & Put It on GitHub Later'
            : 'Export Artifacts & GitHub Upload Handoff'}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          {isToddler
            ? 'Remember, we cannot connect straight to GitHub from inside this sandbox, sorry! Save your neat files right here first, then drop them onto GitHub from your own computer.'
            : 'This sandboxed runtime has no GitHub OAuth credentials or remote push access. Download the generated NIST CSF 2.0 artifacts and Python reference code below, then push from your local Git CLI.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">Markdown Summary</p>
            <h2 className="text-base font-semibold text-slate-900">
              {isToddler ? 'Storybook Safety Report (.md)' : 'NIST CSF & Architecture Report (.md)'}
            </h2>
            <p className="text-sm text-slate-600">
              {isToddler
                ? `Includes all ${summary.completed}/${summary.total} safety checkmarks in friendly Canadian English.`
                : `Exports ${summary.completed}/${summary.total} controls (${summary.completionPct}%) and 3 root-cause solutions in ${mode} prose.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadFile(
                generateMarkdownReport(controls, THREE_SOLUTIONS, mode),
                'nist-csf-report.md',
                'text/markdown'
              )
            }
            className="w-full px-4 py-2.5 text-sm font-medium text-white bg-red-700 rounded-lg hover:bg-red-800 transition-colors"
          >
            Download Report (.md)
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">Structured Compliance</p>
            <h2 className="text-base font-semibold text-slate-900">
              NIST CSF 2.0 JSON (.json)
            </h2>
            <p className="text-sm text-slate-600">
              {isToddler
                ? 'A tidy computer list of every safety box you ticked today.'
                : 'Machine-readable JSON state of all Govern, Identify, Protect, Detect, Respond, and Recover controls.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadFile(
                generateJsonReport(controls),
                'nist-csf-controls.json',
                'application/json'
              )
            }
            className="w-full px-4 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Download JSON (.json)
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">Reference Implementation</p>
            <h2 className="text-base font-semibold text-slate-900">
              Vision Pipeline (.py)
            </h2>
            <p className="text-sm text-slate-600">
              {isToddler
                ? 'The clean PyTorch & OpenCV robot helper code with Big-O speed notes.'
                : 'Leak-free OpenCV decode, PyTorch inference_mode pipeline, and imbalance-safe metrics.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadFile(
                PYTHON_REFERENCE_CODE,
                'ai_vision_pipeline.py',
                'text/x-python'
              )
            }
            className="w-full px-4 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Download Python (.py)
          </button>
        </div>
      </div>

      <section className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-slate-300">
            {isToddler
              ? 'Commands for a grown-up to upload to GitHub'
              : 'Local Git CLI Commands to Push to Your GitHub Repository'}
          </span>
          <button
            type="button"
            onClick={handleCopyGit}
            className="px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 rounded-md hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedGit ? 'Copied' : 'Copy Commands'}
          </button>
        </div>
        <pre className="p-4 text-xs text-slate-100 font-mono overflow-x-auto leading-relaxed">
          <code>{GIT_COMMANDS}</code>
        </pre>
      </section>
    </div>
  );
}
