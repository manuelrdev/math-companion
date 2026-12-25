import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { App } from '../App';
import { previewTex } from '../math/preview';
import { CUES } from '../theme/cues';
import { GuideView, SYNTAX } from './GuideView';
import { findLessons } from './QuickJump';
import { testShell } from './testShell';

testShell();

it('explains every color and lets the student try typing math', async () => {
  const user = userEvent.setup();
  render(<GuideView />);
  for (const { meaning } of Object.values(CUES)) expect(screen.getByText(meaning)).toBeTruthy();
  const input = screen.getByLabelText<HTMLInputElement>('Type a formula');
  await user.clear(input);
  await user.type(input, 'sqrt(x + 1)');
  expect(input.value).toBe('sqrt(x + 1)');
  expect(document.querySelector('.preview .katex')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'cbrt(8)' }));
  expect(input.value).toBe('cbrt(8)');
});

it('compares the two ways, sums up careful solving, and credits the free textbook', () => {
  render(<GuideView />);
  expect(screen.getByRole('link', { name: /Pre-Calculus Path/ }).getAttribute('href')).toBe('#/precalc');
  expect(screen.getByRole('heading', { name: 'How to solve like Spivak' })).toBeTruthy();
  expect(document.querySelectorAll('.habits li')).toHaveLength(5);
  expect(document.body.textContent).toContain('Access for free at openstax.org — Algebra and Trigonometry 2e, OpenStax, CC BY 4.0');
});

it.each(SYNTAX.flatMap(([, examples]) => examples))('the app reads the example %s', (example) => {
  expect(previewTex(example)).toBeTruthy();
});

it('finds lessons by title, topic or unit', () => {
  expect(findLessons('chain rule')[0]!.id).toBe('calc1.u3.chain-rule');
  expect(findLessons('cardioids').map((l) => l.id)).toEqual(['trig.u5.polar']);
  expect(findLessons('unit circle')[0]!.id).toBe('trig.u2.unit-circle');
  expect(findLessons('zzz')).toEqual([]);
});

it('jumps to a lesson from the keyboard', async () => {
  render(<App />);
  fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
  await userEvent.type(await screen.findByLabelText('Lesson or topic'), 'squeeze{Enter}');
  expect(window.location.hash).toBe('#/lesson/calc1.u1.squeeze');
  expect(screen.queryByLabelText('Lesson or topic')).toBeNull();
});
