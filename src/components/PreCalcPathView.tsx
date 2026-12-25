import { useEffect, useState } from 'react';
import { findBook, READINGS, type Reading } from '../curriculum/books';
import { LAUNCH, lessonAt, MILESTONES, nextOnPath, PATH, type Milestone } from '../curriculum/precalcPath';
import { READINESS_ID, READY_AT } from '../curriculum/readiness';
import { api } from '../platform/api';
import { href } from '../platform/route';
import { completedLessons, run, useApp } from '../platform/store';
import { MasteryBar, percent } from './MasteryBar';

/** Chapter 1 of Thomas, the review that the book itself starts with. */
const THOMAS_REVIEW: readonly Reading[] = READINGS['calc1.u1']!.filter((r) => r.bookId.startsWith('THOMAS') && r.section.startsWith('1.'));

export function PreCalcPathView({ milestone }: { milestone: number | null }) {
  const completed = completedLessons(useApp((s) => s.progress));
  const [best, setBest] = useState<number | null>(null);
  useEffect(() => run(async () => {
    const scores = (await api.exams()).filter((e) => e.unitId === READINESS_ID).map((e) => e.score);
    setBest(scores.length ? Math.max(...scores) : null);
  }), []);
  const done = PATH.filter((s) => completed.has(s.id)).length;
  const next = nextOnPath(completed);
  const current = milestone ?? MILESTONES.find((m) => next && m.stops.includes(next))?.number ?? LAUNCH.number;
  return (
    <div className="page wide path">
      <h1>Pre-Calculus Path</h1>
      <p className="lead">The {PATH.length} lessons that Calculus 1 is built on, in order. They are the same lessons as in Algebra and Trigonometry, so your progress counts in both places.</p>
      <div className="path-progress">
        <progress aria-label="Path progress" value={done} max={PATH.length} />
        <p><strong>{done} of {PATH.length}</strong> lessons completed</p>
        <MasteryBar named label="the Pre-Calculus Path" lessonIds={PATH.map((s) => s.id)} />
      </div>
      {next ? (
        <a className="card action main-action" href={href.lesson(next.id)}>
          <small>Next up on your path</small><strong>{lessonAt(next).title}</strong><span>{next.payoff}</span>
        </a>
      ) : (
        <a className="card action main-action" href={href.readiness}>
          <small>Next up on your path</small><strong>Readiness test</strong><span>You finished every lesson. See whether you are ready for Calculus 1.</span>
        </a>
      )}
      <ol className="milestones">
        {MILESTONES.map((m) => <li key={m.number}><MilestoneCard milestone={m} completed={completed} open={m.number === current} /></li>)}
        <li>
          <details className="card milestone" open={current === LAUNCH.number}>
            <Summary {...LAUNCH} done={best !== null && best >= READY_AT} status={best === null ? 'Not taken yet' : `Best score ${percent(best)}`} />
            <p className="why">{LAUNCH.why}</p>
            <p>20 problems from all four milestones, without notes. With {percent(READY_AT)} or more, you are ready for Calculus 1.</p>
            <div className="row">
              <a className="button primary" href={href.readiness}>Open the readiness test</a>
              <a className="button" href={href.unit('calc1.u1')}>Calculus 1, Unit 1</a>
            </div>
            <h3>Chapter 1 of Thomas’ Calculus, if you own the book</h3>
            <ThomasReview />
          </details>
        </li>
      </ol>
    </div>
  );
}

function Summary({ number, title, chapters, done, status }: { number: number; title: string; chapters: string; done: boolean; status: string }) {
  return (
    <summary>
      <span className="num" data-done={done || undefined}>{done ? '✓' : number}</span>
      <span><strong>{title}</strong> <span className="badge">{chapters}</span></span>
      <small>{status}</small>
    </summary>
  );
}

function MilestoneCard({ milestone: m, completed, open }: { milestone: Milestone; completed: ReadonlySet<string>; open: boolean }) {
  const done = m.stops.filter((s) => completed.has(s.id)).length;
  return (
    <details className="card milestone" open={open}>
      <Summary {...m} done={done === m.stops.length} status={`${done} of ${m.stops.length}`} />
      <p className="why">{m.why}</p>
      <MasteryBar named label={m.title} lessonIds={m.stops.map((s) => s.id)} />
      <ul className="stops">
        {m.stops.map((s) => {
          const { title } = lessonAt(s), finished = completed.has(s.id);
          return (
            <li key={s.id}>
              <span className="tick" role="img" aria-label={finished ? 'Completed' : 'Not completed'}>{finished ? '✓' : ''}</span>
              <span><a href={href.lesson(s.id)}>{title}</a><small><span className="sr-only">Why Calculus 1 needs this: </span>{s.payoff}</small></span>
              <a className="button" href={href.lesson(s.id, 4)} aria-label={`Practice ${title}`}>Practice</a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

function ThomasReview() {
  const booksDir = useApp((s) => s.settings.booksDir);
  return (
    <ul className="book-list">
      {THOMAS_REVIEW.map((r) => (
        <li key={r.bookId + r.section}>
          <span>{findBook(r.bookId)?.short}: {r.section}</span>
          <button disabled={!booksDir} title={booksDir ? undefined : 'Choose your books folder in Settings first'} onClick={() => run(() => api.openReader(r.bookId, r.pdfPageStart))}>Open page {r.printedStart}</button>
        </li>
      ))}
    </ul>
  );
}
