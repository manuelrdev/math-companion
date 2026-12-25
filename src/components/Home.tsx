import { findLesson, firstLesson, LESSON_COUNT, SUBJECTS, UNITS } from '../curriculum/outline';
import { REVIEW_MINUTES, reviewQueue } from '../curriculum/review';
import { nextOnPath, lessonAt, PATH } from '../curriculum/precalcPath';
import { href } from '../platform/route';
import { completedLessons, useApp } from '../platform/store';
import { MasteryBar } from './MasteryBar';
import { ProgressRing } from './ProgressRing';

export function Home() {
  const progress = useApp((s) => s.progress);
  const skills = useApp((s) => s.skills);
  const { booksDir, preferredSubject } = useApp((s) => s.settings);
  const due = reviewQueue(skills, Date.now()).length;
  const last = progress[0] && findLesson(progress[0].lessonId);
  const completed = completedLessons(progress);
  const onPath = nextOnPath(completed);
  const pathDone = PATH.filter((s) => completed.has(s.id)).length;
  const next = last?.lesson ?? (preferredSubject === 'precalc' && onPath ? lessonAt(onPath) : firstLesson(preferredSubject === 'precalc' ? 'algebra' : preferredSubject ?? 'algebra'));
  const subjects = [...SUBJECTS].sort((a, b) => Number(b.id === preferredSubject) - Number(a.id === preferredSubject));
  return (
    <div className="page wide home">
      <h1>{last ? 'Welcome back' : 'Ready to start'}</h1>
      {completed.size > 0 && <p className="lead">{completed.size} of {LESSON_COUNT} lessons completed</p>}
      <div className="cards four">
        <a className="card action main-action" href={href.lesson(next.id)}>
          <small>{last ? 'Continue' : 'First lesson'}</small>
          <strong>{next.title}</strong>
          <span>{findLesson(next.id)!.unit.title}</span>
        </a>
        <a className="card action" href={href.precalc()}>
          <small>Pre-Calculus Path</small>
          <strong>{pathDone} of {PATH.length} lessons</strong>
          <span>{onPath ? `Next: ${lessonAt(onPath).title}` : 'Next: the readiness test'}</span>
        </a>
        <a className="card action" data-due={due > 0 || undefined} href={href.review}>
          <small>Spiral review</small>
          <strong>{due > 0 ? `${due} ${due === 1 ? 'skill' : 'skills'} due` : 'Nothing due'}</strong>
          <span>{due > 0 ? `Up to ${REVIEW_MINUTES} minutes` : completed.size ? 'Finished lessons come back here' : 'Starts the day after your first finished lesson'}</span>
        </a>
        <a className="card action" href={href.guide}>
          <small>How it works</small>
          <strong>Study guide</strong>
          <span>The five steps, typing math, shortcuts</span>
        </a>
      </div>
      {!booksDir && (
        <p className="callout">Your textbooks can open at the exact page for each unit. <a href={href.settings}>Choose your books folder</a></p>
      )}
      <div className="subjects">
        {subjects.map((subject) => {
          const units = UNITS.filter((u) => u.subject === subject.id);
          return (
            <section key={subject.id}>
              <h2>{subject.title} <ProgressRing units={units} /></h2>
              <MasteryBar named label={subject.title} lessonIds={units.flatMap((u) => u.lessons.map((l) => l.id))} />
              <ol>
                {units.map((u) => {
                  const done = u.lessons.filter((l) => completed.has(l.id)).length;
                  return (
                    <li key={u.id}>
                      <a href={href.unit(u.id)}><span>{u.title}</span><small>{done ? `${done} of ${u.lessons.length} lessons` : `${u.lessons.length} lessons`}</small></a>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
