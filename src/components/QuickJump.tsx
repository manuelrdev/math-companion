import { useState } from 'react';
import { subjectTitle, UNITS } from '../curriculum/outline';
import { href } from '../platform/route';
import { Modal } from './Modal';

const LESSONS = UNITS.flatMap((u) => u.lessons.map((l) => {
  const place = `${subjectTitle(u.subject)}, Unit ${u.number}: ${u.title}`;
  return { ...l, place, words: `${l.title} ${l.topics} ${place}`.toLowerCase() };
}));

/** Lessons that contain every word typed, those with a match in the title first. */
export function findLessons(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = LESSONS.filter((l) => words.every((w) => l.words.includes(w)));
  const inTitle = (l: (typeof LESSONS)[number]) => words.every((w) => l.title.toLowerCase().includes(w));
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
        window.location.hash = href.lesson(hits[0].id);
        onClose();
      }}>
        <input autoFocus aria-label="Lesson or topic" placeholder="Lesson or topic, such as chain rule" value={query} onChange={(e) => setQuery(e.target.value)} />
      </form>
      <ul className="jump-list">
        {hits.map((l) => <li key={l.id}><a href={href.lesson(l.id)} onClick={onClose}><strong>{l.title}</strong><small>{l.place}</small></a></li>)}
      </ul>
      <p className="muted small" role="status">{hits.length ? 'Press Enter to open the first one.' : 'No lesson matches.'}</p>
    </Modal>
  );
}
