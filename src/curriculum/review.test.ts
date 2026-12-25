import { expect, it } from 'vitest';
import { parseTime } from '../components/Drawer';
import { streak } from '../components/StatsView';
import calc from './calc1/unit1';
import { disagreement } from './check';
import { diagnose } from './diagnose';
import { reviewQueue, REVIEW_SIZE } from './review';

const DAY = 86_400_000;
const skill = (skillId: string, lateDays: number, mastery = 0.5) => ({ skillId, lessonId: skillId, mastery, evidence: 1, dueAt: 100 * DAY - lateDays * DAY });

it('reviews the most overdue skills first, mixes units and leaves the rest alone', () => {
  const q = reviewQueue([skill('a.u1.x.1', 3), skill('a.u1.x.2', 3, 0.1), skill('b.u1.y.1', 2), skill('b.u1.z.1', -1)], 100 * DAY);
  expect(q.map((s) => s.skillId)).toEqual(['a.u1.x.2', 'b.u1.y.1', 'a.u1.x.1']);
  expect(reviewQueue(Array.from({ length: 40 }, (_, i) => skill(`a.u1.x.${i}`, 1)), 100 * DAY)).toHaveLength(REVIEW_SIZE);
});

it('plans only what was missed and ignores problems it could not grade', () => {
  const items = calc.test.items(3);
  const right = { status: 'correct', message: '' } as const;
  expect(diagnose(calc, items, items.map(() => right)).plan).toEqual([]);
  const d = diagnose(calc, items, items.map((_, i) => (i === 0 ? { status: 'incorrect', message: '' } : i === 1 ? { status: 'ungraded', message: '' } : right)));
  expect([d.graded, d.right, d.plan.length, d.plan[0]!.lesson.id]).toEqual([items.length - 1, items.length - 2, 1, items[0]!.lessonId]);
});

it('counts days in a row, forgiving a day that is not over', () => {
  expect(streak(new Set(['2026-03-01', '2026-02-28', '2026-02-26']), new Date(2026, 2, 2, 9))).toBe(2);
  expect(streak(new Set(['2026-02-20']), new Date(2026, 2, 2, 9))).toBe(0);
});

it('reads lecture times', () => {
  expect([parseTime('1:02:03'), parseTime('12:30'), parseTime('45'), parseTime('1:75'), parseTime('x')]).toEqual([3723, 750, 2700, null, null]);
});

it('the answer checker catches wrong answers', () => {
  const n = (canonical: string) => ({ kind: 'number', canonical }) as const;
  expect(disagreement(n('2'), ['limit', '(x^2-1)/(x-1)', '1'])).toBeNull();
  expect(disagreement(n('3'), ['limit', '(x^2-1)/(x-1)', '1'])).toBeTruthy();
  expect(disagreement(n('DNE'), ['limit', 'x', '1'])).toBeTruthy();
  expect(disagreement({ kind: 'solution-set', canonical: ['2'] }, ['zeros', 'x^2-4'])).toBeTruthy();
  expect(disagreement({ kind: 'solution-set', canonical: ['2', '-2'] }, ['zeros', 'x^2-4'])).toBeNull();
  expect(disagreement({ kind: 'expression', canonical: '2x', variables: ['x'] }, ['deriv', 'x^2'])).toBeNull();
  expect(disagreement({ kind: 'expression', canonical: 'x', variables: ['x'] }, ['deriv', 'x^2'])).toBeTruthy();
  expect(disagreement({ kind: 'expression', canonical: 'x^3', variables: ['x'], upToConstant: true }, ['anti', '3x^2'])).toBeNull();
  expect(disagreement({ kind: 'interval', canonical: '(-inf, 2)' }, ['where', (x) => x <= 2])).toBeTruthy();
  expect(disagreement(n('1/3'), ['integral', 'x^2', '0', '1'])).toBeNull();
});
