import { useEffect } from 'react';
import { api } from '../platform/api';
import { run } from '../platform/store';

/** Records study time while a view is open and the window is visible. */
export function useStudySession(kind: 'lesson' | 'exam' | 'review') {
  useEffect(() => {
    let id: number | null = null;
    let live = true;
    const touch = () => { if (id !== null && !document.hidden) run(() => api.touchSession(id!)); };
    const begin = () => run(async () => {
      const next = await api.startSession(kind);
      if (live) id = next;
    });
    const onVisibility = () => {
      if (document.hidden) { if (id !== null) run(() => api.touchSession(id!)); id = null; }
      else if (id === null) begin();
    };
    begin();
    const timer = setInterval(touch, 30_000);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      touch();
      live = false;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [kind]);
}
