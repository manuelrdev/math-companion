import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Suspense } from 'react';
import { expect, it } from 'vitest';
import { loadUnit } from '../curriculum/load';
import { useApp } from '../platform/store';
import type { Lesson } from '../types/curriculum';
import { Practice } from './Practice';
import { testShell } from './testShell';

const shell = testShell();

async function open(pick = 0): Promise<Lesson> {
  const lesson = (await loadUnit('algebra.u1')).lessons[pick]!;
  await act(async () => { render(<Suspense><Practice lesson={lesson} /></Suspense>); await Promise.resolve(); });
  return lesson;
}
const problem = (name: RegExp) => screen.getByRole('button', { name });

it('keeps a scratchpad for each problem and locks notes only in the last tier', async () => {
  const user = userEvent.setup();
  await open();
  await user.click(screen.getByRole('button', { name: 'Scratchpad' }));
  const pad = () => screen.getByLabelText<HTMLTextAreaElement>('Scratchpad for this problem');
  await user.type(pad(), 'step 1: 2x = 6');
  await user.click(problem(/^No notes problem 1/));
  expect(pad().value).toBe('');
  expect(useApp.getState().notesLocked).toBe(true);
  await user.click(problem(/^Warm-up problem 1/));
  expect(pad().value).toBe('step 1: 2x = 6');
  expect(useApp.getState().notesLocked).toBe(false);
  await user.click(screen.getByRole('button', { name: 'Clear' }));
  expect(pad().value).toBe('');
});

it('counts an answer given while an earlier one is still being saved', async () => {
  // Nine solved before; saving is slow, and the saved results arrive late.
  const lesson = (await loadUnit('algebra.u1')).lessons[4]!;
  const all = [...lesson.exercises.tier1, ...lesson.exercises.tier2, ...lesson.exercises.tier3];
  const typed = all.filter((e) => e.answer.kind === 'expression').slice(0, 2);
  expect(typed).toHaveLength(2);
  const before = all.filter((e) => !typed.includes(e)).slice(0, 8);
  shell.respond.lesson_results = () => before.map((e) => ({ exerciseId: e.id, correct: true, hintsUsed: 0 }));
  const release: (() => void)[] = [];
  shell.respond.attempt_add = () => new Promise<void>((done) => release.push(done));
  await open(4);
  const user = userEvent.setup();
  const buttons = screen.getByRole('navigation', { name: 'Problems' }).querySelectorAll('button');
  for (const e of typed) {
    await user.click(buttons[all.indexOf(e)]!);
    await user.click(screen.getByLabelText('Your answer'));
    await user.paste('canonical' in e.answer ? String(e.answer.canonical) : '');
    await user.click(screen.getByRole('button', { name: 'Check' }));
  }
  expect(release).toHaveLength(2);
  await act(async () => { release.forEach((done) => done()); await Promise.resolve(); });
  await waitFor(() => expect(shell.called('lesson_advance')).toHaveLength(1));
  expect(shell.called('lesson_advance')[0]).toMatchObject({ lessonId: lesson.id, completed: true });
});
