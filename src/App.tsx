import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Boundary } from './components/Boundary';
import { Drawer } from './components/Drawer';
import { Home } from './components/Home';
import { Navigation } from './components/Navigation';
import { Notice } from './components/Notice';
import { QuickJump } from './components/QuickJump';
import { SettingsView } from './components/SettingsView';
import { UnitView } from './components/UnitView';
import { UpdateButton } from './components/UpdateButton';
import { href, parseRoute, useHash, type Route } from './platform/route';
import { run, useApp } from './platform/store';

const WelcomeView = lazy(() => import('./components/WelcomeView').then((m) => ({ default: m.WelcomeView })));
const GuideView = lazy(() => import('./components/GuideView').then((m) => ({ default: m.GuideView })));
const LessonView = lazy(() => import('./components/LessonView').then((m) => ({ default: m.LessonView })));
const ExamView = lazy(() => import('./components/ExamView').then((m) => ({ default: m.ExamView })));
const ReadinessView = lazy(() => import('./components/ExamView').then((m) => ({ default: m.ReadinessView })));
const PreCalcPathView = lazy(() => import('./components/PreCalcPathView').then((m) => ({ default: m.PreCalcPathView })));
const ReviewView = lazy(() => import('./components/ReviewView').then((m) => ({ default: m.ReviewView })));
const StatsView = lazy(() => import('./components/StatsView').then((m) => ({ default: m.StatsView })));
const Studio = lazy(() => import('./components/Studio').then((m) => ({ default: m.Studio })));

const JUMP_KEYS = navigator.platform.startsWith('Mac') ? '⌘K' : 'Ctrl K';

export function App() {
  const hash = useHash();
  const { sidebarOpen, drawerOpen, welcomeSeen, autoCheckUpdates } = useApp((s) => s.settings);
  const route: Route = !welcomeSeen && !hash ? { view: 'welcome' } : parseRoute(hash);
  const setSetting = useApp((s) => s.setSetting);
  const [jumping, setJumping] = useState(false);
  const main = useRef<HTMLElement>(null);
  const hasDrawer = 'unit' in route;

  useEffect(() => {
    main.current?.scrollTo?.(0, 0);
  }, [hash]);

  useEffect(() => {
    if (autoCheckUpdates) run(() => useApp.getState().checkForUpdates(true));
  }, [autoCheckUpdates]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      if (e.key === 'k') {
        e.preventDefault();
        setJumping((v) => !v);
        return;
      }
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
        {route.view !== 'welcome' && (
          <button aria-expanded={sidebarOpen} aria-controls="curriculum" title="Ctrl or ⌘ + B"
            onClick={() => run(() => setSetting('sidebarOpen', !sidebarOpen))}>Curriculum</button>
        )}
        <a className="brand" href={href.home}><span className="brand-long">Math Companion</span><span className="brand-short">Home</span></a>
        <button className="jump" aria-label="Jump to a lesson" title="Ctrl or ⌘ + K" onClick={() => setJumping(true)}><span>Jump to a lesson</span> <kbd>{JUMP_KEYS}</kbd></button>
        <span className="spacer" />
        <a className="button" href={href.guide} aria-current={route.view === 'guide' ? 'page' : undefined}>Guide</a>
        <a className="button" href={href.review} aria-current={route.view === 'review' ? 'page' : undefined}>Review</a>
        <a className="button" href={href.stats} aria-current={route.view === 'stats' ? 'page' : undefined}>Progress</a>
        <a className="button" href={href.studio} aria-current={route.view === 'studio' ? 'page' : undefined}>Studio</a>
        <UpdateButton />
        <a className="button" href={href.settings} aria-current={route.view === 'settings' ? 'page' : undefined}>Settings</a>
        {hasDrawer && (
          <button aria-label="References and notes" aria-expanded={drawerOpen} aria-controls="study-drawer" title="Ctrl or ⌘ + J"
            onClick={() => run(() => setSetting('drawerOpen', !drawerOpen))}><span className="label-long">References and notes</span><span className="label-short">Notes</span></button>
        )}
      </header>
      <div className="workspace">
        {sidebarOpen && route.view !== 'welcome' && <Navigation route={route} />}
        <main ref={main} tabIndex={-1}>
          <Boundary key={route.view + ('unit' in route ? route.unit.id : '')}><Suspense fallback={<p className="page muted" role="status">Loading…</p>}><View route={route} /></Suspense></Boundary>
        </main>
        {hasDrawer && drawerOpen && <Drawer unit={route.unit} lesson={route.view === 'lesson' ? route.lesson : null} />}
      </div>
      {jumping && <QuickJump onClose={() => setJumping(false)} />}
      <Notice />
    </div>
  );
}

function View({ route }: { route: Route }) {
  switch (route.view) {
    case 'home': return <Home />;
    case 'welcome': return <WelcomeView />;
    case 'guide': return <GuideView />;
    case 'settings': return <SettingsView />;
    case 'studio': return <Studio />;
    case 'review': return <ReviewView />;
    case 'precalc': return <PreCalcPathView key={route.milestone} milestone={route.milestone} />;
    case 'readiness': return <ReadinessView />;
    case 'stats': return <StatsView />;
    case 'test': return <ExamView key={route.unit.id} unit={route.unit} />;
    case 'unit': return <UnitView unit={route.unit} />;
    case 'lesson': return <LessonView key={route.lesson.id} unit={route.unit} lesson={route.lesson} stage={route.stage} />;
  }
}
