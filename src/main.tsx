import { lazy, StrictMode, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { api } from './platform/api';
import { errorText, run, useApp } from './platform/store';
import { applyTheme } from './theme/applyTheme';
import './styles.css';

// pdf.js is large and only the reader window needs it.
const Reader = lazy(() => import('./components/Reader').then((m) => ({ default: m.Reader })));

const query = new URLSearchParams(window.location.search);
const bookId = query.get('book');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

const paint = () => applyTheme(useApp.getState().settings.theme, systemDark.matches);
systemDark.addEventListener('change', paint);
useApp.subscribe(paint);
paint();

function Root() {
  useEffect(() => {
    const stop = api.onSettingsChanged(() => run(() => useApp.getState().loadSettings()));
    return () => void stop.then((off) => off());
  }, []);
  return bookId
    ? <Suspense><Reader initial={{ bookId, page: Number(query.get('page')) || 1 }} /></Suspense>
    : <App />;
}

// Load first, so the window never flashes the wrong theme or layout.
const { loadSettings, loadProgress, notify } = useApp.getState();
Promise.all([loadSettings(), loadProgress()])
  .catch((e: unknown) => notify('error', errorText(e)))
  .finally(() => createRoot(document.getElementById('root')!).render(<StrictMode><Root /></StrictMode>));
