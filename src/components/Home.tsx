import { findLesson, SUBJECTS, UNITS } from '../curriculum/outline';
import { REVIEW_MINUTES, reviewQueue } from '../curriculum/review';
import { href } from '../platform/route';
import { useApp } from '../platform/store';
import { ProgressRing } from './ProgressRing';

export function Home() {
  const progress = useApp((s) => s.progress);
  const skills = useApp((s) => s.skills);
  const due = reviewQueue(skills, Date.now()).length;
  const booksDir = useApp((s) => s.settings.booksDir);
  const last = progress[0] && findLesson(progress[0].lessonId);
  return (
    <div className="page wide">
      <h1>{last ? 'Continue studying' : 'Choose a unit to begin'}</h1>
      {last && (
        <a className="resume" href={href.lesson(last.lesson.id)}>
          <strong>{last.lesson.title}</strong>
          <span>{last.unit.title}</span>
        </a>
      )}
      {due > 0 && (
        <a className="resume review" href={href.review}>
          <strong>Spiral review</strong>
          <span>{due} {due === 1 ? 'skill' : 'skills'} due, up to {REVIEW_MINUTES} minutes</span>
        </a>
      )}
      {!booksDir && (
        <p className="callout">Your textbooks can open at the exact page for each unit. <a href={href.settings}>Choose your books folder</a></p>
      )}
      <div className="subjects">
        {SUBJECTS.map((subject) => {
          const units = UNITS.filter((u) => u.subject === subject.id);
          return (
            <section key={subject.id}>
              <h2>{subject.title} <ProgressRing units={units} /></h2>
              <ol>
                {units.map((u) => (
                  <li key={u.id}><a href={href.unit(u.id)}><span>{u.title}</span><small>{u.lessons.length} lessons</small></a></li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
