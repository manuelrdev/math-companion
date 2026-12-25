import { useState } from 'react';
import { subjectTitle, UNITS } from '../curriculum/outline';
import { LAUNCH, MILESTONES } from '../curriculum/precalcPath';
import { href } from '../platform/route';
import { Modal } from './Modal';

interface Place { id: string; title: string; place: string; words: string; to: string }

const PATH_STOPS: Place[] = [...MILESTONES, LAUNCH].map((m) => ({
  id: `precalc.${m.number}`, title: m.title, place: `Pre-Calculus Path, milestone ${m.number}`, to: href.precalc(m.number),
  words: `${m.title} pre-calculus precalculus path milestone ${m.number} readiness test ${m.chapters}`.toLowerCase(),
}));
const LESSONS: Place[] = UNITS.flatMap((u) => u.lessons.map((l) => {
  const place = `${subjectTitle(u.subject)}, Unit ${u.number}: ${u.title}`;
  return { ...l, to: href.lesson(l.id), place, words: `${l.title} ${l.topics} ${place}`.toLowerCase() };
}));

/** Lessons and path milestones that contain every word typed, those with a match in the title first. */
export function findLessons(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = [...LESSONS, ...PATH_STOPS].filter((l) => words.every((w) => l.words.includes(w)));
  const inTitle = (l: Place) => words.every((w) => l.title.toLowerCase().includes(w));
  return [...hits.filter(inTitle), ...hits.filter((l) => !inTitle(l))].slice(0, 12);
}

export function QuickJump({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const hits = findLessons(query);
  return (
    <Modal label="Jump to a lesson" onClose={onClose}>
      <form onSubmit={(e) => {
        e.preventDefault();
        if (!hits[0]) return;
        window.location.hash = hits[0].to;
        onClose();
      }}>
        <input autoFocus aria-label="Lesson or topic" placeholder="Lesson or topic, such as chain rule" value={query} onChange={(e) => setQuery(e.target.value)} />
      </form>
      <ul className="jump-list">
        {hits.map((l) => <li key={l.id}><a href={l.to} onClick={onClose}><strong>{l.title}</strong><small>{l.place}</small></a></li>)}
      </ul>
      <p className="muted small" role="status">{hits.length ? 'Press Enter to open the first one.' : 'No lesson matches.'}</p>
    </Modal>
  );
}
