import type {
  NistControl,
  NistFunctionCode,
  ReadingMode,
  SolutionItem,
} from '../data/auditData';

export interface NistFilterOptions {
  fn: NistFunctionCode | 'ALL';
  status: 'all' | 'done' | 'pending';
  query: string;
}

export interface FunctionReadiness {
  code: NistFunctionCode;
  name: string;
  total: number;
  completed: number;
}

export interface NistSummary {
  total: number;
  completed: number;
  pending: number;
  completionPct: number;
  byFunction: FunctionReadiness[];
}

const FUNCTION_ORDER: Array<{ code: NistFunctionCode; name: string }> = [
  { code: 'GV', name: 'Govern' },
  { code: 'ID', name: 'Identify' },
  { code: 'PR', name: 'Protect' },
  { code: 'DE', name: 'Detect' },
  { code: 'RS', name: 'Respond' },
  { code: 'RC', name: 'Recover' },
];

export function filterNistControls(
  controls: NistControl[],
  options: NistFilterOptions
): NistControl[] {
  const q = options.query.trim().toLowerCase();

  return controls.filter((item) => {
    if (options.fn !== 'ALL' && item.functionCode !== options.fn) {
      return false;
    }
    if (options.status === 'done' && !item.completed) {
      return false;
    }
    if (options.status === 'pending' && item.completed) {
      return false;
    }
    if (!q) {
      return true;
    }
    const haystack = [
      item.id,
      item.functionName,
      item.category,
      item.title,
      item.toddlerTitle,
      item.engineeringDetail,
      item.toddlerCanadianDetail,
      item.artifact,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function computeNistSummary(controls: NistControl[]): NistSummary {
  const total = controls.length;
  const completed = controls.filter((c) => c.completed).length;
  const pending = total - completed;
  const completionPct = total === 0 ? 0 : Math.round((completed / total) * 100);

  const byFunction = FUNCTION_ORDER.map(({ code, name }) => {
    const group = controls.filter((c) => c.functionCode === code);
    return {
      code,
      name,
      total: group.length,
      completed: group.filter((c) => c.completed).length,
    };
  });

  return {
    total,
    completed,
    pending,
    completionPct,
    byFunction,
  };
}

export function toggleControlStatus(
  controls: NistControl[],
  id: string
): NistControl[] {
  return controls.map((control) =>
    control.id === id ? { ...control, completed: !control.completed } : control
  );
}

export function generateMarkdownReport(
  controls: NistControl[],
  solutions: SolutionItem[],
  mode: ReadingMode
): string {
  const summary = computeNistSummary(controls);
  const lines: string[] = [];

  if (mode === 'toddler') {
    lines.push('# MapleShield Audit — Picture-Book Safety Report (Canadian English)');
    lines.push('');
    lines.push(
      `Hello little neighbour! We checked ${summary.completed} out of ${summary.total} safety rules (${summary.completionPct}%), eh.`
    );
    lines.push('');
    lines.push('## Honest Reminder');
    lines.push(
      '- The pasted text is a Taiwanese job poster, not a broken math problem, so science papers cannot grade the job poster as wrong.'
    );
    lines.push(
      '- Direct GitHub upload is not available from this browser sandbox; push these downloaded files using your own GitHub account.'
    );
    lines.push('');
    lines.push('## Three Smart Robot Fixes');
    for (const sol of solutions) {
      lines.push(`### ${sol.toddlerSolutionTitle}`);
      lines.push(`- Why it matters: ${sol.toddlerRiskSummary}`);
      lines.push(`- How we fix it: ${sol.toddlerExplanation}`);
      lines.push('');
    }
    lines.push('## NIST Safety Checklist');
    for (const c of controls) {
      const box = c.completed ? '[x]' : '[ ]';
      lines.push(`- ${box} **${c.id} (${c.toddlerFunctionName})**: ${c.toddlerTitle}`);
      lines.push(`  - ${c.toddlerCanadianDetail}`);
    }
  } else {
    lines.push('# MapleShield Audit — NIST CSF 2.0 & Industrial Vision AI Report');
    lines.push('');
    lines.push(
      `Readiness: ${summary.completed}/${summary.total} controls implemented (${summary.completionPct}%).`
    );
    lines.push('');
    lines.push('## Scope & Constraint Disclosure');
    lines.push(
      '- Category mismatch: The provided input is a 104 Job Bank recruitment listing (Ezekiel Automation Co., Ltd.), not an ML benchmark or software defect.'
    );
    lines.push(
      '- GitHub upload: Unavailable in sandboxed browser runtime without user GitHub credentials.'
    );
    lines.push('');
    lines.push('## Three Root-Cause Risks & Architectural Solutions');
    for (const sol of solutions) {
      lines.push(`### ${sol.solutionTitle}`);
      lines.push(`- Root Cause: ${sol.rootCauseTitle} — ${sol.riskSummary}`);
      lines.push(`- Engineering Basis: ${sol.theoreticalBasis}`);
      lines.push(`- Verification Metric: ${sol.verificationMetric}`);
      lines.push('');
    }
    lines.push('## NIST CSF 2.0 Controls');
    for (const c of controls) {
      const box = c.completed ? '[x]' : '[ ]';
      lines.push(`- ${box} **${c.id} (${c.functionName} · ${c.category})**: ${c.title}`);
      lines.push(`  - Control: ${c.engineeringDetail}`);
      lines.push(`  - Artifact: \`${c.artifact}\``);
    }
  }

  return lines.join('\n');
}

export function generateJsonReport(controls: NistControl[]): string {
  const summary = computeNistSummary(controls);
  return JSON.stringify(
    {
      project: 'MapleShield Audit',
      framework: 'NIST CSF 2.0',
      summary: {
        totalControls: summary.total,
        completedControls: summary.completed,
        pendingControls: summary.pending,
        completionPct: summary.completionPct,
      },
      controls: controls.map((c) => ({
        id: c.id,
        functionCode: c.functionCode,
        functionName: c.functionName,
        category: c.category,
        title: c.title,
        completed: c.completed,
        artifact: c.artifact,
      })),
    },
    null,
    2
  );
}
