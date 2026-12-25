import { clearMocks, mockIPC } from '@tauri-apps/api/mocks';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, expect, it } from 'vitest';
import { App } from './App';
import { loadUnit } from './curriculum/load';
import { parseRoute } from './platform/route';
import { DEFAULT_SETTINGS, useApp } from './platform/store';

type Args = Record<string, unknown>;
let calls: [string, Args][];
let respond: Record<string, (args: Args) => unknown>;
const called = (name: string) => calls.filter(([c]) => c === name).map(([, a]) => a);

// Loaded up front, so waiting for a view never means waiting for the compiler.
beforeAll(async () => { await import('./components/LessonView'); await loadUnit('calc1.u1'); });

const go = (hash: string) => act(async () => {
  window.location.hash = hash;
  window.dispatchEvent(new HashChangeEvent('hashchange'));
  await Promise.resolve();
});

globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} };

beforeEach(() => {
  calls = [];
  respond = { progress_list: () => [], notes_list: () => [], skills_list: () => [], lesson_results: () => [], exams_list: () => [], activity_list: () => [] };
  mockIPC((cmd, args) => {
    calls.push([cmd, (args ?? {}) as Args]);
    return respond[cmd]?.((args ?? {}) as Args);
  });
  useApp.setState({ settings: { ...DEFAULT_SETTINGS, booksDir: '/books', welcomeSeen: true, autoCheckUpdates: false }, progress: [], skills: [], notice: null });
  window.location.hash = '';
});
afterEach(() => { cleanup(); clearMocks(); });

it('falls back to home for unknown addresses', () => {
  for (const h of ['', '#/unit/nope', '#/lesson/calc1.u1.nope', '#/x']) expect(parseRoute(h)).toEqual({ view: 'home' });
  expect(parseRoute('#/lesson/calc1.u1.squeeze')).toMatchObject({ view: 'lesson', unit: { id: 'calc1.u1' } });
});

it('records an opened lesson and shows it in the tree', async () => {
  render(<App />);
  await go('#/lesson/calc1.u1.squeeze');
  await screen.findByRole('heading', { name: 'The Squeeze Theorem' });
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('The Squeeze Theorem');
  expect(screen.getByRole('link', { name: 'The Squeeze Theorem' }).getAttribute('aria-current')).toBe('page');
  await waitFor(() => expect(called('lesson_open')).toEqual([{ lessonId: 'calc1.u1.squeeze', unitId: 'calc1.u1' }]));
});

it('opens a book at its verified PDF page', async () => {
  render(<App />);
  await go('#/unit/calc1.u1');
  fireEvent.click((await screen.findAllByRole('button', { name: /2\.1 Rates of Change/ }))[0]!);
  await waitFor(() => expect(called('reader_open')).toEqual([{ bookId: 'THOMAS_ET15', page: 80 }]));
});

it('shows failures from the desktop shell', async () => {
  respond.reader_open = () => { throw new Error('No PDF in the folder'); };
  render(<App />);
  await go('#/unit/calc1.u1');
  fireEvent.click((await screen.findAllByRole('button', { name: /2\.1 Rates of Change/ }))[0]!);
  expect(await screen.findByText('No PDF in the folder')).toBeTruthy();
});

it('adds a note and asks before deleting one', async () => {
  let notes = [{ id: 1, lessonId: 'calc1.u1.squeeze', body: 'first', videoId: null, videoSeconds: null, createdAt: 1, updatedAt: 1 }];
  respond.notes_list = () => notes;
  respond.note_delete = () => { notes = []; };
  render(<App />);
  await go('#/lesson/calc1.u1.squeeze');
  fireEvent.click(screen.getByRole('tab', { name: 'Notes' }));
  fireEvent.change(screen.getByLabelText('New note'), { target: { value: 'pinch it' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add note' }));
  await waitFor(() => expect(called('note_add')).toEqual([{ lessonId: 'calc1.u1.squeeze', body: 'pinch it', videoId: null, videoSeconds: null }]));
  fireEvent.click(await screen.findByRole('button', { name: 'Delete' }));
  expect(called('note_delete')).toEqual([]);
  fireEvent.click(screen.getByRole('button', { name: 'Delete permanently' }));
  expect(await screen.findByText('No notes for this lesson yet.')).toBeTruthy();
});

it('toggles panels from the keyboard and undoes a setting that fails to save', async () => {
  render(<App />);
  fireEvent.keyDown(window, { key: 'b', ctrlKey: true });
  await waitFor(() => expect(screen.queryByRole('navigation', { name: 'Curriculum' })).toBeNull());
  respond.settings_set = () => { throw new Error('disk full'); };
  fireEvent.keyDown(window, { key: 'b', ctrlKey: true });
  expect(await screen.findByText('disk full')).toBeTruthy();
  expect(useApp.getState().settings.sidebarOpen).toBe(false);
});
