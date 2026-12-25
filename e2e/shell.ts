import type { Page } from '@playwright/test';

/** A working stand-in for the desktop shell that remembers study data in memory. The Rust commands have their own tests. */
export async function shell(page: Page, { theme = 'dark', drawer = false, sidebar = false, dueNow = false } = {}) {
  await page.addInitScript(({ theme, drawer, sidebar, dueNow }) => {
    type Row = Record<string, unknown>;
    const w = window as unknown as Record<string, unknown>;
    let next = 1;
    const progress = new Map<string, Row>();
    const attempts: Row[] = [];
    const notes: Row[] = [];
    const exams: Row[] = [];
    const skills = new Map<string, Row>();
    const commands: Record<string, (a: Row) => unknown> = {
      settings_get: () => ({ theme, booksDir: '/books', sidebarOpen: sidebar, drawerOpen: drawer }),
      progress_list: () => [...progress.values()],
      lesson_open: (a) => { progress.set(a.lessonId as string, progress.get(a.lessonId as string) ?? { ...a, stage: 1, startedAt: 1, completedAt: null, lastOpenedAt: 1 }); },
      lesson_advance: (a) => {
        if (!a.completed) return;
        progress.set(a.lessonId as string, { ...progress.get(a.lessonId as string), completedAt: 1 });
        for (const id of a.skillIds as string[]) skills.set(id, { mastery: 0, evidence: 0, lessonId: a.lessonId, ...skills.get(id), skillId: id, dueAt: dueNow ? 1 : Date.now() + 864e5 });
      },
      attempt_add: ({ attempt }) => {
        const a = attempt as { skillIds: string[]; lessonId: string; correct: boolean };
        attempts.push(a);
        for (const id of a.skillIds) skills.set(id, { dueAt: null, ...skills.get(id), skillId: id, lessonId: a.lessonId, mastery: Number(a.correct), evidence: 1 });
      },
      lesson_results: (a) => attempts.filter((x) => x.lessonId === a.lessonId && x.seed === null),
      skills_list: () => [...skills.values()],
      exam_submit: ({ exam }) => exams.push({ ...(exam as Row), id: next++, submittedAt: Date.now() }),
      exams_list: () => exams,
      session_start: () => next++,
      activity_list: () => (attempts.length ? [{ day: new Date().toLocaleDateString('sv'), answered: attempts.length, correct: attempts.filter((a) => a.correct).length, minutes: 12 }] : []),
      notes_list: () => notes,
      note_add: (a) => { notes.push({ ...a, id: next++, createdAt: Date.now(), updatedAt: Date.now() }); },
    };
    w.__calls = { attempts, exams, progress, notes };
    w.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener() {} };
    w.__TAURI_INTERNALS__ = { transformCallback: () => next++, invoke: (cmd: string, a: Row) => Promise.resolve(commands[cmd]?.(a ?? {}) ?? null) };
  }, { theme, drawer, sidebar, dueNow });
}
