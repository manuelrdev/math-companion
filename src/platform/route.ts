import { useSyncExternalStore } from 'react';
import { findLesson, findUnit, type LessonOutline, type UnitOutline } from '../curriculum/outline';

export type Route =
  | { view: 'home' }
  | { view: 'welcome' }
  | { view: 'guide' }
  | { view: 'settings' }
  | { view: 'studio' }
  | { view: 'review' }
  | { view: 'stats' }
  | { view: 'precalc'; milestone: number | null }
  | { view: 'readiness' }
  | { view: 'test'; unit: UnitOutline }
  | { view: 'unit'; unit: UnitOutline }
  | { view: 'lesson'; unit: UnitOutline; lesson: LessonOutline; stage: Stage };

export type Stage = 1 | 2 | 3 | 4;

const PLAIN = ['welcome', 'guide', 'settings', 'studio', 'review', 'stats'] as const;

export function parseRoute(hash: string): Route {
  const [, view, id = '', part] = hash.split('/');
  const plain = PLAIN.find((v) => v === view);
  if (plain) return { view: plain };
  if (view === 'precalc') return id === 'test' ? { view: 'readiness' } : { view: 'precalc', milestone: /^[1-5]$/.test(id) ? Number(id) : null };
  const unit = view === 'unit' || view === 'test' ? findUnit(id) : undefined;
  if (unit) return { view: view === 'test' ? 'test' : 'unit', unit };
  const hit = view === 'lesson' ? findLesson(id) : undefined;
  if (hit) return { view: 'lesson', ...hit, stage: part === '2' ? 2 : part === '3' ? 3 : part === '4' ? 4 : 1 };
  return { view: 'home' };
}

export const href = {
  home: '#/',
  welcome: '#/welcome',
  guide: '#/guide',
  settings: '#/settings',
  studio: '#/studio',
  precalc: (milestone?: number) => `#/precalc${milestone ? `/${milestone}` : ''}`,
  readiness: '#/precalc/test',
  unit: (id: string) => `#/unit/${id}`,
  review: '#/review',
  stats: '#/stats',
  test: (id: string) => `#/test/${id}`,
  lesson: (id: string, stage?: Stage) => `#/lesson/${id}${stage && stage > 1 ? `/${stage}` : ''}`,
};

function subscribe(fn: () => void) {
  window.addEventListener('hashchange', fn);
  return () => window.removeEventListener('hashchange', fn);
}

export const useHash = () => useSyncExternalStore(subscribe, () => window.location.hash);
