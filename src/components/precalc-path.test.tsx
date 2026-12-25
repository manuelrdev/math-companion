import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { diagnose } from '../curriculum/diagnose';
import { loadUnit, unitOf } from '../curriculum/load';
import { findLesson } from '../curriculum/outline';
import { MILESTONES, nextOnPath, PATH } from '../curriculum/precalcPath';
import { loadReadiness } from '../curriculum/readiness';
import { grade } from '../math/grader';
import { useApp } from '../platform/store';
import { findLessons } from './QuickJump';
import { testShell } from './testShell';

const shell = testShell();
const finish = (...ids: string[]) => useApp.setState({
  progress: ids.map((lessonId) => ({ lessonId, unitId: unitOf(lessonId), stage: 4, startedAt: 1, completedAt: 2, lastOpenedAt: 2 })),
});
const open = async (hash: string) => {
  window.location.hash = hash;
  // Lazy screens and lessons suspend, so React needs an awaited `act`.
  await act(async () => { render(<App />); await Promise.resolve(); });
};

describe('the path', () => {
  it('uses real lessons, each once', () => {
    for (const { id } of PATH) expect(findLesson(id)?.lesson.id, id).toBe(id);
    expect(new Set(PATH.map((s) => s.id)).size).toBe(PATH.length);
    expect(MILESTONES.map((m) => m.stops.length)).toEqual([8, 9, 5, 13]);
  });

  it('explains in every lesson why Calculus 1 needs it, with the OpenStax section', async () => {
    for (const { id } of PATH) {
      const unit = await loadUnit(unitOf(id));
      expect(unit.lessons.find((l) => l.id === id)?.guidedReading?.calc1Bridge, id).toBeTruthy();
      expect(unit.references.books.some((b) => b.bookId === 'OPENSTAX_AT2E' && b.lessonIds.includes(id)), `${id} has no OpenStax section`).toBe(true);
    }
  });

  it('goes on with the first lesson that is not finished, even if later ones are', () => {
    const ids = PATH.map((s) => s.id);
    expect(nextOnPath(new Set())?.id).toBe(ids[0]);
    expect(nextOnPath(new Set([ids[0]!, ids[2]!]))?.id).toBe(ids[1]);
    expect(nextOnPath(new Set(ids))).toBeUndefined();
  });
});

describe('the readiness test', () => {
  it('has 20 problems from all milestones that the app can grade', async () => {
    const paper = await loadReadiness();
    for (const seed of [1, 2, 3, 99, 4711, 900_001]) {
      const items = paper.test.items(seed);
      expect(items).toHaveLength(20);
      expect(new Set(items.map((e) => e.lessonId)).size).toBe(20);
      expect(paper.test.items(seed).map((e) => e.prompt)).toEqual(items.map((e) => e.prompt));
      expect(MILESTONES.map((m) => items.filter((e) => m.stops.some((s) => s.id === e.lessonId)).length)).toEqual([5, 5, 4, 6]);
      const results = items.map((e) => {
        expect(paper.skills.some((s) => s.id === e.skillId), e.skillId).toBe(true);
        const a = e.answer;
        return a.kind === 'choice' ? grade(a, a.correct) : a.kind === 'proof-order' ? grade(a, a.steps.map((_, i) => i))
          : grade(a, Array.isArray(a.canonical) ? (a.kind === 'tuple' ? `(${a.canonical.join(', ')})` : a.canonical.join(', ')) : String(a.canonical));
      });
      expect(results.filter((r) => r.status === 'invalid')).toEqual([]);
    }
  });

  it('lists exactly the lessons to repeat', async () => {
    const paper = await loadReadiness();
    const items = paper.test.items(5);
    const report = diagnose(paper, items, items.map((_, i) => ({ status: i === 3 ? 'incorrect' : 'correct', message: '' })));
    expect(report.score).toBe(0.95);
    expect(report.plan.map((p) => p.lesson.id)).toEqual([items[3]!.lessonId]);
    expect(report.plan[0]!.books.length).toBeGreaterThan(0);
  });

  it('opens without notes and hands in', async () => {
    const user = userEvent.setup();
    await open('#/precalc/test');
    await user.click(await screen.findByRole('button', { name: 'Start test' }, { timeout: 5000 }));
    expect(screen.getByRole('heading', { name: 'Problem 1 of 20' })).toBeTruthy();
    expect(useApp.getState().notesLocked).toBe(true);
    await user.click(screen.getByRole('button', { name: 'Submit test' }));
    await user.click(screen.getByRole('button', { name: 'Submit now' }));
    expect(await screen.findByText(/Not yet\. Repeat the lessons below/)).toBeTruthy();
    expect(shell.called('exam_submit')[0]).toMatchObject({ exam: { unitId: 'precalc', score: 0 } });
    expect(screen.getAllByRole('link', { name: 'Reread the concept' })).toHaveLength(20);
  });
});

describe('the screen', () => {
  it('shows shared progress, the next lesson and links to practice', async () => {
    finish('algebra.u1.real-numbers', 'algebra.u1.radicals');
    await open('#/precalc');
    expect(await screen.findByRole('heading', { name: 'Pre-Calculus Path' })).toBeTruthy();
    expect(screen.getByText(`2 of ${PATH.length}`)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Next up on your path/ }).getAttribute('href')).toBe('#/lesson/algebra.u1.exponents');
    const row = screen.getByRole('link', { name: 'Real Numbers and Intervals' }).closest('li')!;
    expect(within(row).getByRole('img', { name: 'Completed' })).toBeTruthy();
    expect(within(row).getByRole('link', { name: 'Practice Real Numbers and Intervals' }).getAttribute('href')).toBe('#/lesson/algebra.u1.real-numbers/4');
    expect(document.querySelectorAll('details.milestone[open]')).toHaveLength(1);
  });

  it('shows the readiness test as the next step when all lessons are done', async () => {
    finish(...PATH.map((s) => s.id));
    shell.respond.exams_list = () => [{ id: 1, unitId: 'precalc', submittedAt: 1, score: 0.9 }, { id: 2, unitId: 'algebra.u1', submittedAt: 1, score: 1 }];
    await open('#/precalc');
    expect((await screen.findByRole('link', { name: /Next up on your path/ })).getAttribute('href')).toBe('#/precalc/test');
    expect(await screen.findByText('Best score 90%')).toBeTruthy();
  });

  it('is on the home screen, in the sidebar and in the quick jump', async () => {
    useApp.setState((s) => ({ settings: { ...s.settings, preferredSubject: 'precalc', sidebarOpen: true } }));
    await open('');
    await waitFor(() => expect(screen.getAllByRole('link', { name: /Pre-Calculus Path/ })).toHaveLength(2));
    expect(screen.getByRole('link', { name: /First lesson/ }).getAttribute('href')).toBe('#/lesson/algebra.u1.real-numbers');
    expect(findLessons('trigonometry for calculus')[0]!.to).toBe('#/precalc/4');
    expect(findLessons('readiness test').map((p) => p.to)).toContain('#/precalc/5');
  });
});

it('a lesson shows the rule, the method and the link to calculus', async () => {
  await loadUnit('algebra.u1');
  await open('#/lesson/algebra.u1.radicals/2');
  expect(await screen.findByRole('heading', { name: 'Why Calculus 1 needs this' }, { timeout: 5000 })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'What must hold' })).toBeTruthy();
  expect(screen.getByText('In the spirit of Spivak.')).toBeTruthy();
  expect(screen.getByLabelText('Matching book sections').textContent).toBe('OpenStax 1.3');
});
