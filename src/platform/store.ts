import { create } from 'zustand';
import { api, type LessonProgress, type ReleaseInfo, type Settings, type SkillState, type UpdateProgress } from './api';

export const DEFAULT_SETTINGS: Settings = {
  theme: 'dark', booksDir: null, sidebarOpen: true, drawerOpen: true, welcomeSeen: false, preferredSubject: null, autoCheckUpdates: true,
};

export interface UpdateState {
  status: 'idle' | 'checking' | 'available' | 'up-to-date' | 'installing' | 'error';
  info: ReleaseInfo | null;
  progress: UpdateProgress | null;
  error: string | null;
}
export const NO_UPDATE: UpdateState = { status: 'idle', info: null, progress: null, error: null };

interface AppState {
  settings: Settings;
  progress: LessonProgress[];
  skills: SkillState[];
  /** While true, notes, references and formulas are out of reach. */
  notesLocked: boolean;
  /** Goes up after an import, so open views reload their data. */
  dataVersion: number;
  notice: { kind: 'error' | 'info'; text: string } | null;
  update: UpdateState;
  loadSettings: () => Promise<void>;
  loadProgress: () => Promise<void>;
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => Promise<void>;
  dataReplaced: () => Promise<void>;
  /** `quiet` leaves the result in `update` without a message. */
  checkForUpdates: (quiet?: boolean) => Promise<void>;
  installUpdate: () => Promise<void>;
  notify: (kind: 'error' | 'info', text: string) => void;
  dismiss: () => void;
}

export const useApp = create<AppState>()((set, get) => ({
  settings: DEFAULT_SETTINGS,
  progress: [],
  skills: [],
  notesLocked: false,
  dataVersion: 0,
  notice: null,
  update: NO_UPDATE,
  async loadSettings() {
    set({ settings: { ...DEFAULT_SETTINGS, ...(await api.getSettings()) } });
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
  async checkForUpdates(quiet = false) {
    const before = get().update;
    if (before.status === 'checking' || before.status === 'installing') return;
    set({ update: { ...before, status: 'checking', error: null } });
    try {
      const info = await api.checkForUpdate();
      set({ update: { ...NO_UPDATE, status: info.available ? 'available' : 'up-to-date', info } });
      if (!quiet) get().notify('info', info.available ? `Version ${info.latestVersion} is available. Open Updates to get it.` : `You have the latest version (${info.currentVersion}).`);
    } catch (e) {
      set({ update: { ...NO_UPDATE, status: 'error', error: errorText(e) } });
      if (!quiet) get().notify('error', errorText(e));
    }
  },
  async installUpdate() {
    const { info, status } = get().update;
    if (!info?.available || status === 'installing') return;
    if (!info.canAutoInstall) return api.openLink(info.releaseUrl);
    set({ update: { ...NO_UPDATE, status: 'installing', info } });
    try {
      await api.installUpdate((progress) => set({ update: { ...NO_UPDATE, status: 'installing', info, progress } }));
    } catch (e) {
      set({ update: { ...NO_UPDATE, status: 'error', info, error: errorText(e) } });
    }
  },
  notify: (kind, text) => set({ notice: { kind, text } }),
  dismiss: () => set({ notice: null }),
}));

export const errorText = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Runs an action and shows any failure to the student. */
export function run(action: () => Promise<unknown>) {
  action().catch((e: unknown) => useApp.getState().notify('error', errorText(e)));
}

export const completedLessons = (progress: readonly { lessonId: string; completedAt: number | null }[]): ReadonlySet<string> => new Set(progress.filter((p) => p.completedAt !== null).map((p) => p.lessonId));
