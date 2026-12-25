import { Suspense, use, useState, type FormEvent } from 'react';
import { findBook, READINGS, type Reading } from '../curriculum/books';
import { loadUnit } from '../curriculum/load';
import { findLesson, type LessonOutline, type UnitOutline } from '../curriculum/outline';
import { api } from '../platform/api';
import { href } from '../platform/route';
import { run, useApp } from '../platform/store';
import { PLAYLIST_URLS, type BookReference, type PlaylistId, type VideoReference } from '../types/references';
import { Formula } from './Formula';
import { Notes } from './Notes';

const PLAYLIST_TITLES: Record<PlaylistId, string> = {
  PL_TTP: 'Algebra 1 / To The Point Math',
  PL_INT: 'Intermediate Algebra',
  PL_PRE: 'Precalculus',
  PL_CALC1: 'Calculus 1',
};
const ROLES: Record<BookReference['role'], string> = {
  primary: 'Start here', visual_intuition: 'For the picture', worked_examples: 'Worked examples', drill_ladder: 'Extra practice', honors_challenge: 'Challenge', proof_methodology: 'How to write proofs',
};
const TABS = [['references', 'References'], ['formulas', 'Formulas'], ['notes', 'Notes']] as const;
type Tab = (typeof TABS)[number][0];

export function Drawer({ unit, lesson }: { unit: UnitOutline; lesson: LessonOutline | null }) {
  const [tab, setTab] = useState<Tab>('references');
  const locked = useApp((s) => s.notesLocked);
  return (
    <aside id="study-drawer" className="drawer" aria-label="References and notes">
      <div role="tablist" className="tabs" onKeyDown={(e) => {
        const by = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
        if (!by) return;
        const next = TABS[(TABS.findIndex(([id]) => id === tab) + by + TABS.length) % TABS.length]![0];
        setTab(next);
        document.getElementById(`tab-${next}`)?.focus();
      }}>
        {TABS.map(([id, label]) => (
          <button key={id} role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls="drawer-panel"
            tabIndex={tab === id ? 0 : -1} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      <div role="tabpanel" id="drawer-panel" aria-labelledby={`tab-${tab}`} className="drawer-body">
        {locked ? <p className="callout">Locked while you work without notes. They come back when you finish or leave.</p>
          : tab === 'notes' ? <Notes key={lesson?.id ?? unit.id} unit={unit} lesson={lesson} />
            : (
              <Suspense fallback={<p className="muted" role="status">Loading…</p>}>
                {tab === 'formulas' ? <Formulas unit={unit} lesson={lesson} /> : <References key={lesson?.id ?? unit.id} unit={unit} lesson={lesson} />}
              </Suspense>
            )}
      </div>
    </aside>
  );
}

function Formulas({ unit, lesson }: { unit: UnitOutline; lesson: LessonOutline | null }) {
  const { lessons } = use(loadUnit(unit.id));
  // The open lesson's formulas come first.
  const sorted = [...lessons].sort((a, b) => Number(b.id === lesson?.id) - Number(a.id === lesson?.id));
  return sorted.filter((l) => l.formulas.length).map((l) => (
    <section key={l.id} className="formula-sheet">
      <h3>{l.title}</h3>
      <dl>{l.formulas.map((f) => <div key={f.name}><dt>{f.name}</dt><dd><Formula tex={f.tex} block /></dd></div>)}</dl>
    </section>
  ));
}

function References({ unit, lesson }: { unit: UnitOutline; lesson: LessonOutline | null }) {
  const { references } = use(loadUnit(unit.id));
  const booksDir = useApp((s) => s.settings.booksDir);
  const here = <T extends { lessonIds: string[] }>(list: T[]) => (lesson ? list.filter((r) => r.lessonIds.includes(lesson.id)) : list);
  const byBook = new Map<string, Reading[]>();
  for (const r of READINGS[unit.id] ?? []) byBook.set(r.bookId, [...(byBook.get(r.bookId) ?? []), r]);
  return (
    <>
      {!booksDir && <p className="callout">To open these pages, <a href={href.settings}>choose your books folder</a>.</p>}
      <section className="ref-book">
        <h3>{lesson ? 'Read for this lesson' : 'Recommended reading'}</h3>
        <ul className="guided">
          {here(references.books).map((r) => (
            <li key={r.id}>
              <button className="ref" disabled={!booksDir} onClick={() => run(() => api.openReader(r.bookId, r.pdfPageStart))}>
                <span><strong>{findBook(r.bookId)?.short}</strong> {r.section}</span><small>{ROLES[r.role]}</small>
              </button>
              <p className="muted small">{r.studyTip}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="ref-book">
        <h3>Watch Professor Leonard</h3>
        <ul className="guided">{here(references.videos).map((v) => <Lecture key={v.id} video={v} lesson={lesson} />)}</ul>
      </section>
      <details className="ref-book">
        <summary>All sections for this unit</summary>
        {[...byBook].map(([bookId, sections]) => (
          <section key={bookId}>
            <h3 title={findBook(bookId)?.title}>{findBook(bookId)?.short}</h3>
            <ul>
              {sections.map((r) => (
                <li key={r.section}>
                  <button className="ref" disabled={!booksDir} onClick={() => run(() => api.openReader(r.bookId, r.pdfPageStart))}>
                    <span>{r.section}</span>
                    {r.printedStart && <small>p. {r.printedStart}</small>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </details>
    </>
  );
}

/** Reads 1:02:03, 12:30 or 45 (minutes). */
export function parseTime(text: string): number | null {
  if (!/^\d+(:[0-5]?\d){0,2}$/.test(text.trim())) return null;
  const parts = text.trim().split(':').map(Number);
  return parts.length === 1 ? parts[0]! * 60 : parts.reduce((s, p) => s * 60 + p, 0);
}

function Lecture({ video, lesson }: { video: VideoReference; lesson: LessonOutline | null }) {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState('');
  const [note, setNote] = useState('');
  const seconds = parseTime(time);
  const save = (e: FormEvent) => {
    e.preventDefault();
    if (seconds === null || !lesson) return;
    run(async () => {
      await api.addNote(lesson.id, note.trim() || video.recommendedLectureTitle, { id: video.playlistId, seconds });
      setOpen(false);
      setTime('');
      setNote('');
      useApp.setState((s) => ({ dataVersion: s.dataVersion + 1 }));
      useApp.getState().notify('info', 'Bookmark saved in Notes.');
    });
  };
  return (
    <li>
      <strong>{video.recommendedLectureTitle}</strong>
      <p className="muted small">{video.whyWatch}</p>
      <div className="row">
        <button onClick={() => run(() => api.openLink(PLAYLIST_URLS[video.playlistId]))}>Open {PLAYLIST_TITLES[video.playlistId]} playlist</button>
        <button onClick={() => run(() => api.openLink(`https://www.youtube.com/results?search_query=${encodeURIComponent(video.searchQueryFallback)}`))}>Search for it</button>
        {lesson && findLesson(lesson.id) && !open && <button onClick={() => setOpen(true)}>Bookmark a moment</button>}
      </div>
      {open && (
        <form className="composer" onSubmit={save}>
          <label htmlFor={`time-${video.id}`}>Time in the video</label>
          <input id={`time-${video.id}`} placeholder="12:30" value={time} onChange={(e) => setTime(e.target.value)} />
          <label htmlFor={`what-${video.id}`}>What happens there</label>
          <input id={`what-${video.id}`} value={note} onChange={(e) => setNote(e.target.value)} />
          <div className="row"><button type="submit" disabled={seconds === null}>Save bookmark</button><button type="button" onClick={() => setOpen(false)}>Cancel</button></div>
        </form>
      )}
    </li>
  );
}
