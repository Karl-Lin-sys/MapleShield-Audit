import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_NIST_CONTROLS,
  THREE_SOLUTIONS,
} from '../data/auditData';
import {
  computeNistSummary,
  filterNistControls,
  generateJsonReport,
  generateMarkdownReport,
  toggleControlStatus,
} from './auditLogic';

test('computeNistSummary calculates accurate totals and percentages', () => {
  const summary = computeNistSummary(INITIAL_NIST_CONTROLS);
  assert.equal(summary.total, INITIAL_NIST_CONTROLS.length);
  assert.equal(summary.completed + summary.pending, summary.total);
  assert.equal(summary.byFunction.length, 6);

  const allDone = INITIAL_NIST_CONTROLS.map((c) => ({ ...c, completed: true }));
  assert.equal(computeNistSummary(allDone).completionPct, 100);
  assert.equal(computeNistSummary([]).completionPct, 0);
});

test('filterNistControls filters by function, status, and search query', () => {
  const protectOnly = filterNistControls(INITIAL_NIST_CONTROLS, {
    fn: 'PR',
    status: 'all',
    query: '',
  });
  assert.ok(protectOnly.length > 0);
  assert.ok(protectOnly.every((c) => c.functionCode === 'PR'));

  const searchOpenCV = filterNistControls(INITIAL_NIST_CONTROLS, {
    fn: 'ALL',
    status: 'all',
    query: 'opencv',
  });
  assert.equal(searchOpenCV.length, 1);
  assert.equal(searchOpenCV[0].id, 'PR-01');

  const noMatch = filterNistControls(INITIAL_NIST_CONTROLS, {
    fn: 'ALL',
    status: 'all',
    query: 'nonexistent-xyz-token',
  });
  assert.equal(noMatch.length, 0);
});

test('toggleControlStatus flips only the targeted control', () => {
  const target = INITIAL_NIST_CONTROLS[3];
  const next = toggleControlStatus(INITIAL_NIST_CONTROLS, target.id);
  const updated = next.find((c) => c.id === target.id);
  assert.ok(updated);
  assert.equal(updated.completed, !target.completed);
  assert.equal(
    next.filter((c) => c.id !== target.id && c.completed).length,
    INITIAL_NIST_CONTROLS.filter((c) => c.id !== target.id && c.completed).length
  );
});

test('report generators produce valid Markdown and JSON', () => {
  const toddlerMd = generateMarkdownReport(
    INITIAL_NIST_CONTROLS,
    THREE_SOLUTIONS,
    'toddler'
  );
  assert.ok(toddlerMd.includes('Canadian English'));
  assert.ok(toddlerMd.includes('neighbour'));

  const engMd = generateMarkdownReport(
    INITIAL_NIST_CONTROLS,
    THREE_SOLUTIONS,
    'engineering'
  );
  assert.ok(engMd.includes('NIST CSF 2.0'));

  const json = JSON.parse(generateJsonReport(INITIAL_NIST_CONTROLS));
  assert.equal(json.framework, 'NIST CSF 2.0');
  assert.equal(json.controls.length, INITIAL_NIST_CONTROLS.length);
});
