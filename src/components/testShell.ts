import { clearMocks, mockIPC } from '@tauri-apps/api/mocks';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { DEFAULT_SETTINGS, NO_UPDATE, useApp } from '../platform/store';

type Args = Record<string, unknown>;

/** Stands in for the desktop shell in component tests: records every call and answers with `respond`. */
export function testShell() {
  const shell = {
    calls: [] as [string, Args][],
    respond: {} as Record<string, (args: Args) => unknown>,
    called: (name: string) => shell.calls.filter(([c]) => c === name).map(([, a]) => a),
  };
  beforeEach(() => {
    globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} };
    // jsdom has no dialogs; e2e/screens.spec.ts tests the real ones.
    if (!('showModal' in HTMLDialogElement.prototype)) {
      Object.assign(HTMLDialogElement.prototype, {
        showModal(this: HTMLDialogElement) { this.open = true; },
        close(this: HTMLDialogElement) { this.open = false; },
      });
    }
    shell.calls = [];
    shell.respond = {
      progress_list: () => [], skills_list: () => [], notes_list: () => [], lesson_results: () => [], exams_list: () => [], activity_list: () => [],
      'plugin:app|version': () => '0.2.0', github_releases_url: () => 'https://github.com/manuelrdev/math-companion/releases/latest',
    };
    mockIPC((cmd, args) => {
      shell.calls.push([cmd, (args ?? {}) as Args]);
      return shell.respond[cmd]?.((args ?? {}) as Args);
    });
    useApp.setState({
      settings: { ...DEFAULT_SETTINGS, welcomeSeen: true, autoCheckUpdates: false }, progress: [], skills: [], notesLocked: false, notice: null, update: NO_UPDATE,
    });
    window.location.hash = '';
  });
  afterEach(() => { cleanup(); clearMocks(); });
  return shell;
}
