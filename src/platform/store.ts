import { create } from 'zustand';
import { api, type LessonProgress, type Settings, type SkillState } from './api';

const DEFAULTS: Settings = { theme: 'dark', booksDir: null, sidebarOpen: true, drawerOpen: true };

interface AppState {
  settings: Settings;
  progress: LessonProgress[];
  skills: SkillState[];
  /** While true, notes, references and formulas are out of reach. */
  notesLocked: boolean;
  /** Goes up after an import, so open views reload their data. */
  dataVersion: number;
  notice: { kind: 'error' | 'info'; text: string } | null;
  loadSettings: () => Promise<void>;
  loadProgress: () => Promise<void>;
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => Promise<void>;
  dataReplaced: () => Promise<void>;
  notify: (kind: 'error' | 'info', text: string) => void;
  dismiss: () => void;
}

export const useApp = create<AppState>()((set, get) => ({
  settings: DEFAULTS,
  progress: [],
  skills: [],
  notesLocked: false,
  dataVersion: 0,
  notice: null,
  async loadSettings() {
    set({ settings: { ...DEFAULTS, ...(await api.getSettings()) } });
  },
  async loadProgress() {
    const [progress, skills] = await Promise.all([api.progress(), api.skills()]);
    set({ progress, skills });
  },
  async setSetting(key, value) {
    const previous = get().settings;
    set({ settings: { ...previous, [key]: value } });
    try {
      await api.setSetting(key, value);
    } catch (e) {
      set({ settings: { ...get().settings, [key]: previous[key] } });
      throw e;
    }
  },
  async dataReplaced() {
    await Promise.all([get().loadSettings(), get().loadProgress()]);
    set({ dataVersion: get().dataVersion + 1 });
  },
  notify: (kind, text) => set({ notice: { kind, text } }),
  dismiss: () => set({ notice: null }),
}));

export const errorText = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Runs an action and shows any failure to the student. */
export function run(action: () => Promise<unknown>) {
  action().catch((e: unknown) => useApp.getState().notify('error', errorText(e)));
}
