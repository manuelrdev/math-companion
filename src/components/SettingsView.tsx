import { useEffect, useState } from 'react';
import { BOOKS } from '../curriculum/books';
import { api, type BookStatus, type Theme } from '../platform/api';
import { errorText, run, useApp } from '../platform/store';

const THEMES: readonly [Theme, string][] = [['dark', 'Dark'], ['light', 'Light'], ['system', 'Match system']];

export function SettingsView() {
  const { theme, booksDir } = useApp((s) => s.settings);
  const { setSetting, dataReplaced, notify } = useApp.getState();
  return (
    <div className="page">
      <h1>Settings</h1>
      <section>
        <h2>Appearance</h2>
        <fieldset className="choices">
          <legend className="sr-only">Theme</legend>
          {THEMES.map(([id, label]) => (
            <label key={id}>
              <input type="radio" name="theme" checked={theme === id} onChange={() => run(() => setSetting('theme', id))} />{label}
            </label>
          ))}
        </fieldset>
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
