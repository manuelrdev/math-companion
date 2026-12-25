import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { ask, open, save } from '@tauri-apps/plugin-dialog';
import { openUrl } from '@tauri-apps/plugin-opener';

export type Theme = 'dark' | 'light' | 'system';
export interface Settings { theme: Theme; booksDir: string | null; sidebarOpen: boolean; drawerOpen: boolean }
export interface LessonProgress {
  lessonId: string; unitId: string; stage: number; startedAt: number; completedAt: number | null; lastOpenedAt: number;
}
export interface Attempt {
  exerciseId: string; lessonId: string; seed: number | null; answer: string; correct: boolean;
  /** 3 means the full solution was open. */
  hintsUsed: number;
  durationMs: number; skillIds: string[];
}
export interface ExerciseResult { exerciseId: string; correct: boolean; hintsUsed: number }
export interface SkillState { skillId: string; lessonId: string; mastery: number; evidence: number; dueAt: number | null }
export interface ExamSubmission {
  unitId: string; seed: number; timeLimitMs: number | null; startedAt: number; score: number; diagnosis: unknown; items: Attempt[];
}
export interface ExamSummary { id: number; unitId: string; submittedAt: number; score: number }
export interface DayActivity { day: string; answered: number; correct: number; minutes: number }
export interface Note { id: number; lessonId: string; body: string; videoId: string | null; videoSeconds: number | null; createdAt: number; updatedAt: number }
export interface BookStatus { id: string; fileName: string | null; problem: string | null }
export interface ReaderTarget { bookId: string; page: number }

const JSON_FILTER = [{ name: 'Math Companion progress', extensions: ['json'] }];

/** Every call into the desktop shell goes through here. */
export const api = {
  getSettings: () => invoke<Partial<Settings>>('settings_get'),
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => invoke<void>('settings_set', { key, value }),
  onSettingsChanged: (fn: () => void) => listen('settings-changed', fn),

  progress: () => invoke<LessonProgress[]>('progress_list'),
  openLesson: (lessonId: string, unitId: string) => invoke<void>('lesson_open', { lessonId, unitId }),

  advanceLesson: (lessonId: string, stage: number, completed: boolean, skillIds: string[]) =>
    invoke<void>('lesson_advance', { lessonId, stage, completed, skillIds }),
  lessonResults: (lessonId: string) => invoke<ExerciseResult[]>('lesson_results', { lessonId }),
  addAttempt: (attempt: Attempt, context: 'lesson' | 'review') => invoke<void>('attempt_add', { attempt, context }),
  skills: () => invoke<SkillState[]>('skills_list'),
  submitExam: (exam: ExamSubmission) => invoke<number>('exam_submit', { exam }),
  exams: () => invoke<ExamSummary[]>('exams_list'),
  startSession: (kind: 'lesson' | 'exam' | 'review') => invoke<number>('session_start', { kind }),
  touchSession: (id: number) => invoke<void>('session_touch', { id }),
  activity: (days: number) => invoke<DayActivity[]>('activity_list', { days }),

  notes: (lessonIds: string[]) => invoke<Note[]>('notes_list', { lessonIds }),
  addNote: (lessonId: string, body: string, video?: { id: string; seconds: number }) =>
    invoke<number>('note_add', { lessonId, body, videoId: video?.id ?? null, videoSeconds: video?.seconds ?? null }),
  updateNote: (id: number, body: string) => invoke<void>('note_update', { id, body }),
  deleteNote: (id: number) => invoke<void>('note_delete', { id }),

  booksStatus: () => invoke<BookStatus[]>('books_status'),
  bookSize: (bookId: string) => invoke<number>('book_size', { bookId }),
  readBook: (bookId: string, start: number, end: number) => invoke<ArrayBuffer>('book_read', { bookId, start, end }),
  openReader: (bookId: string, page: number) => invoke<void>('reader_open', { bookId, page }),
  openExternally: (bookId: string) => invoke<void>('book_open_external', { bookId }),
  onReaderGoto: (fn: (target: ReaderTarget) => void) => listen<ReaderTarget>('reader-goto', (e) => fn(e.payload)),

  openLink: (url: string) => openUrl(url),
  pickFolder: () => open({ directory: true, title: 'Choose your books folder' }),

  /** Resolves to false if the student cancels. */
  async exportData() {
    const path = await save({ title: 'Export progress', defaultPath: 'math-companion-progress.json', filters: JSON_FILTER });
    if (!path) return false;
    await invoke<void>('data_export', { path });
    return true;
  },
  async importData() {
    const path = await open({ title: 'Import progress', filters: JSON_FILTER });
    if (!path) return false;
    const sure = await ask('This replaces all progress and notes on this computer. It cannot be undone.', {
      title: 'Import progress?', kind: 'warning', okLabel: 'Replace', cancelLabel: 'Cancel',
    });
    if (!sure) return false;
    await invoke<void>('data_import', { path });
    return true;
  },
};
