import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { App } from '../App';
import { useApp } from '../platform/store';
import { testShell } from './testShell';

const shell = testShell();
const firstRun = () => useApp.setState((s) => ({ settings: { ...s.settings, welcomeSeen: false } }));

it('welcomes a new student and starts the subject they choose', async () => {
  firstRun();
  const user = userEvent.setup();
  render(<App />);
  expect(await screen.findByRole('heading', { name: 'Welcome to Math Companion' })).toBeTruthy();
  expect(screen.queryByRole('navigation', { name: 'Curriculum' })).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Set up my study space' }));
  await user.click(screen.getByRole('radio', { name: /^Calculus 1/ }));
  await user.click(screen.getByRole('radio', { name: 'Light' }));
  await user.click(screen.getByRole('button', { name: 'Start Calculus 1 lesson 1' }));
  expect(window.location.hash).toBe('#/lesson/calc1.u1.intuitive-limits');
  await waitFor(() => expect(shell.called('settings_set')).toEqual([
    { key: 'theme', value: 'light' }, { key: 'preferredSubject', value: 'calc1' }, { key: 'welcomeSeen', value: true },
  ]));
});

it('recommends the Pre-Calculus Path', async () => {
  firstRun();
  const user = userEvent.setup();
  render(<App />);
  await user.click(await screen.findByRole('button', { name: 'Set up my study space' }));
  expect(screen.getAllByRole('radio', { name: /lessons, recommended|units/ })).toHaveLength(4);
  expect(screen.getByRole<HTMLInputElement>('radio', { name: /^Pre-Calculus Path/ }).checked).toBe(true);
  await user.click(screen.getByRole('button', { name: 'Start the Pre-Calculus Path' }));
  expect(window.location.hash).toBe('#/lesson/algebra.u1.real-numbers');
  await waitFor(() => expect(shell.called('settings_set')).toEqual([{ key: 'preferredSubject', value: 'precalc' }, { key: 'welcomeSeen', value: true }]));
});

it('skipping saves no subject, and home follows', async () => {
  firstRun();
  render(<App />);
  await userEvent.click(await screen.findByRole('button', { name: 'Skip to the lessons' }));
  expect(await screen.findByRole('heading', { name: 'Ready to start' })).toBeTruthy();
  await waitFor(() => expect(shell.called('settings_set')).toEqual([{ key: 'welcomeSeen', value: true }]));
});

it('opens home for a returning student, with their subject first', async () => {
  useApp.setState((s) => ({ settings: { ...s.settings, preferredSubject: 'calc1' } }));
  render(<App />);
  expect(await screen.findByRole('heading', { name: 'Ready to start' })).toBeTruthy();
  expect(screen.getByRole('link', { name: /First lesson/ }).getAttribute('href')).toBe('#/lesson/calc1.u1.intuitive-limits');
  expect(document.querySelector('.subjects h2')!.textContent).toContain('Calculus 1');
});
