import { act, fireEvent, render, screen } from '@testing-library/react';
import { StrictMode, Suspense, type ReactElement } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { loadUnit } from '../curriculum/load';
import { findUnit } from '../curriculum/outline';
import { ExamView } from './ExamView';
import { Studio } from './Studio';
import { testShell } from './testShell';

const shell = testShell();
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

it('Studio follows a typed function without React warnings', () => {
  const errors = vi.spyOn(console, 'error').mockImplementation(() => undefined);
  render(<StrictMode><Studio /></StrictMode>);
  const input = screen.getByLabelText<HTMLInputElement>('Function to explore');
  for (const value of ['sin(', 'sin(x)', '']) fireEvent.change(input, { target: { value } });
  expect(document.querySelector('.exhibit')).toBeTruthy();
  expect(errors.mock.calls.filter(([m]) => /Cannot update a component|Too many re-renders/.test(String(m)))).toEqual([]);
});

const show = async (view: ReactElement) => {
  let shown!: ReturnType<typeof render>;
  await act(async () => { shown = render(view); await vi.advanceTimersByTimeAsync(1); });
  return shown;
};
const flush = () => act(async () => { await vi.advanceTimersByTimeAsync(1500); });

it.each(['while the test is open', 'while another screen is open'])('hands in a timed test once when time runs out %s', async (where) => {
  await loadUnit('calc1.u1');
  vi.useFakeTimers();
  const view = <StrictMode><Suspense><ExamView unit={findUnit('calc1.u1')!} /></Suspense></StrictMode>;
  let shown = await show(view);
  fireEvent.click(screen.getByRole('button', { name: 'Start test' }));
  expect(screen.getByRole('timer')).toBeTruthy();
  if (where.includes('another')) shown.unmount();
  await act(async () => { await vi.advanceTimersByTimeAsync(3 * 3600_000); });
  if (where.includes('another')) {
    expect(shell.called('exam_submit')).toHaveLength(0);
    shown = await show(view);
  }
  await flush();
  expect(shell.called('exam_submit')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'Take another test' }));
  shown.unmount();
});
