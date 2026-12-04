import {
  CONSTRAINT_DISCLOSURES,
  JOB_POSTING_FACTS,
  THREE_SOLUTIONS,
  type ReadingMode,
} from '../data/auditData';
import type { NistSummary } from '../utils/auditLogic';

interface OverviewViewProps {
  mode: ReadingMode;
  summary: NistSummary;
  onNavigateNist: () => void;
  onNavigatePython: () => void;
}

export function OverviewView({
  mode,
  summary,
  onNavigateNist,
  onNavigatePython,
}: OverviewViewProps) {
  const isToddler = mode === 'toddler';

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <p className="text-xs font-medium text-red-700">
            {isToddler
              ? 'Canadian English Story Mode · Easy Words for Little Neighbours'
              : 'Objective Technical Audit · NIST CSF 2.0 & Industrial Vision Pipeline'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            {isToddler
              ? 'Keeping our factory camera robot safe, fair, and tidy, eh!'
              : 'Industrial Vision AI Architecture & Job-Spec Risk Analysis'}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
            {isToddler
              ? 'You shared a big computer job poster from Taipei. Let us check how to build the photo-checking robot cleanly, keep sneaky photos out, and follow six simple safety steps—no fancy jargon!'
              : 'An objective engineering review of the 104 Job Bank AI Software Engineer specification for Ezekiel Automation Co., Ltd., paired with a leak-free PyTorch/OpenCV pipeline and NIST Cybersecurity Framework 2.0 controls.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onNavigateNist}
              className="px-4 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              {isToddler ? 'Open Safety Checklist' : 'Inspect NIST Controls'}
            </button>
            <button
              type="button"
              onClick={onNavigatePython}
              className="px-4 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              {isToddler ? 'Look at Robot Code' : 'View Python & Big-O'}
            </button>
          </div>
        </div>

        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">
            {isToddler ? 'Our Safety Progress' : 'NIST CSF 2.0 Readiness'}
          </h2>
          <div className="flex items-baseline justify-between border-b border-slate-200 pb-4">
            <span className="text-3xl font-bold text-slate-900 tabular-nums">
              {summary.completed}/{summary.total}
            </span>
            <span className="text-sm font-medium text-slate-600 tabular-nums">
              {summary.completionPct}% complete
            </span>
          </div>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            {summary.byFunction.map((fn) => (
              <div
                key={fn.code}
                className="flex items-center justify-between py-1 border-b border-slate-100"
              >
                <dt className="text-slate-600">{fn.name}</dt>
                <dd className="font-mono text-slate-900 tabular-nums">
                  {fn.completed}/{fn.total}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section
        aria-labelledby="constraints-heading"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <h2 id="constraints-heading" className="text-base font-semibold text-slate-900">
            {isToddler
              ? CONSTRAINT_DISCLOSURES.categoryMismatch.toddlerTitle
              : CONSTRAINT_DISCLOSURES.categoryMismatch.engineeringTitle}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isToddler
              ? CONSTRAINT_DISCLOSURES.categoryMismatch.toddlerBody
              : CONSTRAINT_DISCLOSURES.categoryMismatch.engineeringBody}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            {isToddler
              ? CONSTRAINT_DISCLOSURES.githubLimitation.toddlerTitle
              : CONSTRAINT_DISCLOSURES.githubLimitation.engineeringTitle}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isToddler
              ? CONSTRAINT_DISCLOSURES.githubLimitation.toddlerBody
              : CONSTRAINT_DISCLOSURES.githubLimitation.engineeringBody}
          </p>
        </div>
      </section>

      <section aria-labelledby="job-facts-heading" className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
          <h2 id="job-facts-heading" className="text-base font-semibold text-slate-900">
            {isToddler
              ? 'What the Taipei Job Poster Asked For'
              : 'Extracted Specification: 104 Job Bank Listing'}
          </h2>
          <span className="text-xs text-slate-500">
            {JOB_POSTING_FACTS.company} · {JOB_POSTING_FACTS.compensation}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500">
              {isToddler ? 'Job Name & Place' : 'Role & Location'}
            </p>
            <p className="text-slate-900 font-medium">{JOB_POSTING_FACTS.role}</p>
            <p className="text-slate-600">{JOB_POSTING_FACTS.location}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500">
              {isToddler ? 'Tools Listed' : 'Requested Technical Stack'}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {JOB_POSTING_FACTS.requestedStack.join(' · ')}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500">
              {isToddler ? 'Schedule' : 'Experience & Terms'}
            </p>
            <p className="text-slate-900">{JOB_POSTING_FACTS.experience}</p>
            <p className="text-slate-600">{JOB_POSTING_FACTS.workConditions}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="solutions-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="solutions-heading" className="text-xl font-bold text-slate-900">
            {isToddler
              ? 'Three Smart Ways to Stop Robot Mistakes'
              : 'Three Root-Cause Risks & Theoretically Grounded Solutions'}
          </h2>
          <p className="text-sm text-slate-600">
            {isToddler
              ? 'Simple habits that stop data peeking, missed scratches, and messy computer bags.'
              : 'Addressing data leakage, class-imbalance metric bias, and multi-framework runtime bloat.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {THREE_SOLUTIONS.map((sol) => (
            <article
              key={sol.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <h3 className="text-base font-semibold text-slate-900">
                  {isToddler ? sol.toddlerRootCauseTitle : sol.rootCauseTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {isToddler ? sol.toddlerRiskSummary : sol.riskSummary}
                </p>
                <div className="pt-3 border-t border-slate-200 space-y-1.5">
                  <p className="text-xs font-semibold text-red-700">
                    {isToddler ? sol.toddlerSolutionTitle : sol.solutionTitle}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {isToddler ? sol.toddlerExplanation : sol.theoreticalBasis}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                Metric: {sol.verificationMetric}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
