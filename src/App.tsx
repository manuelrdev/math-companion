import { lazy, Suspense, useEffect, useRef } from 'react';
import { Boundary } from './components/Boundary';
import { Drawer } from './components/Drawer';
import { Home } from './components/Home';
import { Navigation } from './components/Navigation';
import { Notice } from './components/Notice';
import { SettingsView } from './components/SettingsView';
import { UnitView } from './components/UnitView';
import { href, parseRoute, useHash, type Route } from './platform/route';
import { run, useApp } from './platform/store';

const LessonView = lazy(() => import('./components/LessonView').then((m) => ({ default: m.LessonView })));
const ExamView = lazy(() => import('./components/ExamView').then((m) => ({ default: m.ExamView })));
const ReviewView = lazy(() => import('./components/ReviewView').then((m) => ({ default: m.ReviewView })));
const StatsView = lazy(() => import('./components/StatsView').then((m) => ({ default: m.StatsView })));
const Studio = lazy(() => import('./components/Studio').then((m) => ({ default: m.Studio })));

export function App() {
  const hash = useHash();
  const route = parseRoute(hash);
  const { sidebarOpen, drawerOpen } = useApp((s) => s.settings);
  const setSetting = useApp((s) => s.setSetting);
  const main = useRef<HTMLElement>(null);
  const hasDrawer = 'unit' in route;

  useEffect(() => {
    main.current?.scrollTo?.(0, 0);
  }, [hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      const key = e.key === 'b' ? 'sidebarOpen' : e.key === 'j' ? 'drawerOpen' : null;
      if (!key) return;
      e.preventDefault();
      const app = useApp.getState();
      run(() => app.setSetting(key, !app.settings[key]));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <button aria-expanded={sidebarOpen} aria-controls="curriculum" title="Ctrl or ⌘ + B"
          onClick={() => run(() => setSetting('sidebarOpen', !sidebarOpen))}>Curriculum</button>
        <a className="brand" href={href.home}>Math Companion</a>
        <span className="spacer" />
        <a className="button" href={href.review} aria-current={route.view === 'review' ? 'page' : undefined}>Review</a>
        <a className="button" href={href.stats} aria-current={route.view === 'stats' ? 'page' : undefined}>Progress</a>
        <a className="button" href={href.studio} aria-current={route.view === 'studio' ? 'page' : undefined}>Studio</a>
        <a className="button" href={href.settings} aria-current={route.view === 'settings' ? 'page' : undefined}>Settings</a>
        {hasDrawer && (
          <button aria-expanded={drawerOpen} aria-controls="study-drawer" title="Ctrl or ⌘ + J"
            onClick={() => run(() => setSetting('drawerOpen', !drawerOpen))}>References and notes</button>
        )}
      </header>
      <div className="workspace">
        {sidebarOpen && <Navigation route={route} />}
        <main ref={main} tabIndex={-1}>
          <Boundary key={route.view + ('unit' in route ? route.unit.id : '')}><Suspense fallback={<p className="page muted" role="status">Loading…</p>}><View route={route} /></Suspense></Boundary>
        </main>
        {hasDrawer && drawerOpen && <Drawer unit={route.unit} lesson={route.view === 'lesson' ? route.lesson : null} />}
      </div>
      <Notice />
    </div>
  );
}

function View({ route }: { route: Route }) {
  switch (route.view) {
    case 'home': return <Home />;
    case 'settings': return <SettingsView />;
    case 'studio': return <Studio />;
    case 'review': return <ReviewView />;
    case 'stats': return <StatsView />;
    case 'test': return <ExamView key={route.unit.id} unit={route.unit} />;
    case 'unit': return <UnitView unit={route.unit} />;
    case 'lesson': return <LessonView key={route.lesson.id} unit={route.unit} lesson={route.lesson} stage={route.stage} />;
  }
}
