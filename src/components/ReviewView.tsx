import { useEffect, useState } from 'react';
import { loadUnit, unitOf } from '../curriculum/load';
import { findLesson } from '../curriculum/outline';
import { nextDue, REVIEW_MINUTES, reviewQueue } from '../curriculum/review';
import { api, type Attempt, type SkillState } from '../platform/api';
import { href } from '../platform/route';
import { run, useApp } from '../platform/store';
import type { Exercise } from '../types/curriculum';
import { ExerciseRunner } from './ExerciseRunner';
import { useStudySession } from './useStudySession';

async function problemFor(skill: SkillState): Promise<Exercise> {
  const unit = await loadUnit(unitOf(skill.skillId));
  const options = unit.generators.filter((g) => g.skillId === skill.skillId);
  return options[Math.floor(Math.random() * options.length)]!.generate(Math.floor(Math.random() * 1e6));
}

export function ReviewView() {
  const skills = useApp((s) => s.skills);
  const [set, setSet] = useState<Exercise[] | null>(null);
  const due = reviewQueue(skills, Date.now());
  const next = nextDue(skills);
  if (set) return <Session items={set} onDone={() => setSet(null)} />;

  const start = (list: SkillState[]) => run(async () => setSet(await Promise.all(list.map(problemFor))));
  const weakest = skills.filter((s) => s.dueAt !== null).sort((a, b) => a.mastery - b.mastery).slice(0, 5);
  return (
    <div className="page">
      <h1>Spiral review</h1>
      <p className="lead">Short mixed sets from lessons you have finished, spaced so you see each skill just before you would forget it.</p>
      {due.length > 0 ? (
        <>
          <p>{due.length === 1 ? 'One skill is' : `${due.length} skills are`} due, about {Math.min(REVIEW_MINUTES, Math.ceil(due.length * 1.5))} minutes.</p>
          <div className="row"><button className="primary" onClick={() => start(due)}>Start review</button></div>
        </>
      ) : next !== null ? (
        <>
          <p>Nothing is due. The next review is on {new Date(next).toLocaleDateString(undefined, { dateStyle: 'full' })}.</p>
          <div className="row"><button onClick={() => start(weakest)}>Practice my weakest skills now</button></div>
        </>
      ) : <p>Finish the practice in any lesson, and its skills will start appearing here the next day. <a href={href.home}>Choose a lesson</a></p>}
    </div>
  );
}

function Session({ items, onDone }: { items: Exercise[]; onDone: () => void }) {
  const [at, setAt] = useState(0);
  const [outcome, setOutcome] = useState<Record<number, Attempt>>({});
  useStudySession('review');
  useEffect(() => {
    useApp.setState({ notesLocked: true });
    return () => useApp.setState({ notesLocked: false });
  }, []);
  const exercise = items[at];
  if (!exercise) {
    const right = Object.values(outcome).filter((a) => a.correct && a.hintsUsed < 3).length;
    return (
      <div className="page">
        <h1>Review finished</h1>
        <p className="lead">{right} of {items.length} on the first try.</p>
        <p>Skills you missed come back tomorrow. The others wait longer each time.</p>
        <div className="row"><button className="primary" onClick={onDone}>Done</button></div>
      </div>
    );
  }
  const record = (a: Attempt) => {
    // The first answer decides the schedule. Later tries are just practice.
    if (outcome[at]) return;
    setOutcome({ ...outcome, [at]: a });
    run(async () => { await api.addAttempt(a, 'review'); await useApp.getState().loadProgress(); });
  };
  const skip = () => {
    if (!outcome[at]) record({ exerciseId: exercise.id, lessonId: exercise.lessonId, seed: exercise.seed ?? null, answer: '', correct: false, hintsUsed: 0, durationMs: 0, skillIds: [exercise.skillId] });
    setAt(at + 1);
  };
  return (
    <div className="page">
      <p className="crumb">Problem {at + 1} of {items.length} · {findLesson(exercise.lessonId)?.lesson.title}</p>
      <h1>Spiral review</h1>
      <progress max={items.length} value={at} aria-label="Review progress" />
      <ExerciseRunner key={at} exercise={exercise} onAttempt={record} />
      <div className="row"><button onClick={skip}>{outcome[at] ? 'Next problem' : 'I don’t know this one'}</button></div>
    </div>
  );
}
