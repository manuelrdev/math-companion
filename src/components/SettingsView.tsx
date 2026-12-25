import { useEffect, useState } from 'react';
import { BOOKS } from '../curriculum/books';
import { api, type BookStatus, type Theme } from '../platform/api';
import { href } from '../platform/route';
import { Attribution } from './Attribution';
import { errorText, run, useApp } from '../platform/store';

const THEMES: readonly [Theme, string][] = [['dark', 'Dark'], ['light', 'Light'], ['system', 'Match system']];

export function ThemeChoice() {
  const theme = useApp((s) => s.settings.theme);
  const setSetting = useApp((s) => s.setSetting);
  return (
    <fieldset className="choices">
      <legend className="sr-only">Theme</legend>
      {THEMES.map(([id, label]) => (
        <label key={id}>
          <input type="radio" name="theme" checked={theme === id} onChange={() => run(() => setSetting('theme', id))} />{label}
        </label>
      ))}
    </fieldset>
  );
}

export function SettingsView() {
  const { booksDir, autoCheckUpdates } = useApp((s) => s.settings);
  const checking = useApp((s) => s.update.status === 'checking');
  const { setSetting, dataReplaced, notify, checkForUpdates } = useApp.getState();
  const [version, setVersion] = useState('');
  useEffect(() => run(async () => setVersion(await api.appVersion())), []);
  return (
    <div className="page">
      <h1>Settings</h1>
      <section>
        <h2>Appearance</h2>
        <ThemeChoice />
      </section>
      <section>
        <h2>Books folder</h2>
        <div className="row">
          <button onClick={() => run(async () => {
            const dir = await api.pickFolder();
            if (dir) await setSetting('booksDir', dir);
          })}>{booksDir ? 'Change folder' : 'Choose folder'}</button>
          <code>{booksDir ?? 'No folder chosen'}</code>
        </div>
        {booksDir && <BookList key={booksDir} />}
      </section>
      <section>
        <h2>Progress data</h2>
        <p className="muted">Progress and notes are stored only on this computer. Export a file to back them up or move them.</p>
        <div className="row">
          <button onClick={() => run(async () => { if (await api.exportData()) notify('info', 'Progress exported.'); })}>Export progress</button>
          <button onClick={() => run(async () => {
            if (!(await api.importData())) return;
            await dataReplaced();
            notify('info', 'Progress imported.');
          })}>Import progress</button>
        </div>
      </section>
      <section>
        <h2>Updates</h2>
        {version && <p>You have version {version}.</p>}
        <label className="check">
          <input type="checkbox" checked={autoCheckUpdates} onChange={(e) => run(() => setSetting('autoCheckUpdates', e.target.checked))} />Look for a new version when the app starts
        </label>
        <p className="muted">This asks GitHub for the latest version number. Your progress and notes are never sent.</p>
        <div className="row"><button disabled={checking} onClick={() => run(() => checkForUpdates())}>Check now</button></div>
      </section>
      <Attribution />
      <section>
        <h2>Help</h2>
        <div className="row">
          <a className="button" href={href.guide}>Study guide</a>
          <a className="button" href={href.welcome}>Welcome screen</a>
        </div>
      </section>
    </div>
  );
}

function BookList() {
  const [state, setState] = useState<{ books?: BookStatus[]; error?: string }>({});
  useEffect(() => {
    api.booksStatus().then((books) => setState({ books }), (e: unknown) => setState({ error: errorText(e) }));
  }, []);
  if (state.error) return <p className="callout alert">{state.error}</p>;
  if (!state.books) return null;
  const found = state.books.filter((b) => b.fileName).length;
  return (
    <>
      <p>{found} of {state.books.length} books found</p>
      <ul className="book-list">
        {state.books.map((b) => (
          <li key={b.id}>
            <span>{BOOKS.find((x) => x.id === b.id)?.title}</span>
            {b.problem
              ? <small className="alert-text">{b.problem}</small>
              : <button onClick={() => run(() => api.openReader(b.id, 1))}>Open</button>}
          </li>
        ))}
      </ul>
    </>
  );
}
