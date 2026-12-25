import { useCallback, useEffect, useState } from 'react';
import { findLesson, type LessonOutline, type UnitOutline } from '../curriculum/outline';
import { api, type Note } from '../platform/api';
import { run, useApp } from '../platform/store';

export function Notes({ unit, lesson }: { unit: UnitOutline; lesson: LessonOutline | null }) {
  const version = useApp((s) => s.dataVersion);
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [draft, setDraft] = useState('');

  const reload = useCallback(async () => {
    setNotes(await api.notes(lesson ? [lesson.id] : unit.lessons.map((l) => l.id)));
  }, [unit, lesson]);
  useEffect(() => run(reload), [reload, version]);

  return (
    <>
      {lesson ? (
        <form className="composer" onSubmit={(e) => {
          e.preventDefault();
          run(async () => {
            await api.addNote(lesson.id, draft);
            setDraft('');
            await reload();
          });
        }}>
          <label htmlFor="new-note">New note</label>
          <textarea id="new-note" rows={4} value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" disabled={!draft.trim()}>Add note</button>
        </form>
      ) : <p className="muted">Notes from every lesson in this unit. Open a lesson to add one.</p>}
      {notes?.length === 0 && <p className="muted">{lesson ? 'No notes for this lesson yet.' : 'No notes in this unit yet.'}</p>}
      <ul className="notes">
        {notes?.map((n) => <NoteItem key={n.id} note={n} showLesson={!lesson} onChange={reload} />)}
      </ul>
    </>
  );
}

const timecode = (s: number) => [...(s >= 3600 ? [Math.floor(s / 3600)] : []), Math.floor(s / 60) % 60, Math.floor(s % 60)]
  .map((n, i) => (i ? String(n).padStart(2, '0') : n)).join(':');

function NoteItem({ note, showLesson, onChange }: { note: Note; showLesson: boolean; onChange: () => Promise<void> }) {
  const [mode, setMode] = useState<'read' | 'edit' | 'delete'>('read');
  const [body, setBody] = useState(note.body);
  const done = async () => {
    setMode('read');
    await onChange();
  };
  return (
    <li>
      <small>
        {note.videoSeconds !== null && <>Lecture at {timecode(note.videoSeconds)} · </>}
        {showLesson && <>{findLesson(note.lessonId)?.lesson.title} · </>}
        <time dateTime={new Date(note.updatedAt).toISOString()}>
          {new Date(note.updatedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
        </time>
      </small>
      {mode === 'edit'
        ? <textarea aria-label="Edit note" rows={5} autoFocus value={body} onChange={(e) => setBody(e.target.value)} />
        : <p>{note.body}</p>}
      <div className="row">
        {mode === 'read' && <>
          <button onClick={() => { setBody(note.body); setMode('edit'); }}>Edit</button>
          <button onClick={() => setMode('delete')}>Delete</button>
        </>}
        {mode === 'edit' && <>
          <button disabled={!body.trim()} onClick={() => run(async () => { await api.updateNote(note.id, body); await done(); })}>Save</button>
          <button onClick={() => setMode('read')}>Cancel</button>
        </>}
        {mode === 'delete' && <>
          <button className="danger" autoFocus onClick={() => run(async () => { await api.deleteNote(note.id); await done(); })}>Delete permanently</button>
          <button onClick={() => setMode('read')}>Keep</button>
        </>}
      </div>
    </li>
  );
}
