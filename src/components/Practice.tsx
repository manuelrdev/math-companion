import { use, useCallback, useEffect, useRef, useState } from 'react';
import { loadUnit, unitOf } from '../curriculum/load';
import { api, type Attempt, type ExerciseResult } from '../platform/api';
import { run, useApp } from '../platform/store';
import type { Exercise, Lesson } from '../types/curriculum';
import { ExerciseRunner } from './ExerciseRunner';
import { ScenePlayer } from './ScenePlayer';

const TIERS = [
  ['Warm-up', 'Take your time. Hints and the lesson animation are here to help.'],
  ['Core practice', 'Hints go from a nudge, to the first step, to the full solution.'],
  ['No notes', 'Notes, references and formulas are locked, so you find out what you really know.'],
] as const;

/** A lesson is complete once this many of its 13 problems were last answered correctly. */
const ENOUGH = 10;

const countSolved = (results: ReadonlyMap<string, ExerciseResult>) => [...results.values()].filter((r) => r.correct && r.hintsUsed < 3).length;

export function Practice({ lesson }: { lesson: Lesson }) {
  const { generators } = use(loadUnit(unitOf(lesson.id)));
  const tiers = [lesson.exercises.tier1, lesson.exercises.tier2, lesson.exercises.tier3] as const;
  const [at, setAt] = useState<readonly [tier: number, item: number]>([0, 0]);
  const [variant, setVariant] = useState<Exercise | null>(null);
  const [results, setResults] = useState<ReadonlyMap<string, ExerciseResult>>(new Map());
  // The newest results, also for an answer that arrives before the next render.
  const newest = useRef(results);
  const [scratchOpen, setScratchOpen] = useState(false);
  /** One page per problem, so nothing carries over into the no-notes problems. */
  const [scratch, setScratch] = useState<Record<string, string>>({});
  const [picture, setPicture] = useState(false);
  const completed = useApp((s) => s.progress.some((p) => p.lessonId === lesson.id && p.completedAt !== null));
  const [tier, item] = at;
  const curated: Exercise = tiers[tier]![item]!;
  const exercise = variant ?? curated;
  const page = `${exercise.id}#${exercise.seed ?? ''}`;

  const show = useCallback((next: ReadonlyMap<string, ExerciseResult>) => { newest.current = next; setResults(next); }, []);
  useEffect(() => run(async () => {
    const saved = await api.lessonResults(lesson.id);
    show(new Map([...saved.map((r) => [r.exerciseId, r] as const), ...newest.current]));
  }), [lesson, show]);
  useEffect(() => {
    useApp.setState({ notesLocked: tier === 2 });
    return () => useApp.setState({ notesLocked: false });
  }, [tier]);

  const open = (t: number, i: number) => { setAt([t, i]); setVariant(null); };
  const record = useCallback((a: Attempt) => run(async () => {
    await api.addAttempt(a, 'lesson');
    if (a.seed === null) {
      show(new Map(newest.current).set(a.exerciseId, a));
      if (countSolved(newest.current) >= ENOUGH && !completed) {
        await api.advanceLesson(lesson.id, 4, true, lesson.skillIds);
        useApp.getState().notify('info', `Lesson complete: ${lesson.title}. It will come back for review tomorrow.`);
      }
    }
    await useApp.getState().loadProgress();
  }), [completed, lesson, show]);

  const similar = () => {
    const g = generators.find((x) => x.id === curated.generatorId)!;
    // Skip seeds that happen to repeat the problem on screen.
    for (let k = 0; ; k++) {
      const next = g.generate(Math.floor(Math.random() * 1e6));
      if (next.prompt !== exercise.prompt || k > 20) { setVariant(next); return; }
    }
  };
  const solved = Math.min(ENOUGH, countSolved(results));
  const last = tier === 2 && item === 2;

  return (
    <div className="practice">
      <nav aria-label="Problems" className="problem-list">
        {tiers.map((exercises, ti) => (
          <section key={ti}>
            <h2>{TIERS[ti]![0]}</h2>
            <div className="dots">
              {exercises.map((e, i) => {
                const r = results.get(e.id);
                const state = !r ? 'not tried' : !r.correct ? 'try again' : r.hintsUsed === 3 ? 'solution seen' : 'solved';
                return (
                  <button key={e.id} data-state={state} aria-current={ti === tier && i === item ? 'true' : undefined}
                    aria-label={`${TIERS[ti]![0]} problem ${i + 1}, ${state}`} onClick={() => open(ti, i)}>{i + 1}</button>
                );
              })}
            </div>
          </section>
        ))}
        <div className="meter">
          {!completed && <progress max={ENOUGH} value={solved} aria-label="Problems solved" />}
          <p className="muted small">{completed ? 'Lesson complete. It comes back in your reviews.' : `${solved} of ${ENOUGH} solved to complete this lesson.`}</p>
        </div>
      </nav>
      <section className="problem">
        <h2>{TIERS[tier]![0]}, problem {item + 1}{variant && ' (new version)'}</h2>
        <p className="muted">{TIERS[tier]![1]}</p>
        <ExerciseRunner key={page} exercise={exercise} onAttempt={record} />
        <div className="row">
          {curated.generatorId && <button onClick={similar}>Generate similar problem</button>}
          {variant && <button onClick={() => setVariant(null)}>Back to the original</button>}
          <button aria-expanded={scratchOpen} onClick={() => setScratchOpen(!scratchOpen)}>{scratchOpen ? 'Hide scratchpad' : 'Scratchpad'}</button>
          {tier === 0 && <button aria-expanded={picture} onClick={() => setPicture(!picture)}>{picture ? 'Hide' : 'Show'} the animation</button>}
          <span className="spacer" />
          {!last && <button onClick={() => (item + 1 < tiers[tier]!.length ? open(tier, item + 1) : open(tier + 1, 0))}>Next problem</button>}
        </div>
        {scratchOpen && (
          <div className="scratchpad">
            <div className="row">
              <label htmlFor="scratch">Scratchpad for this problem</label>
              <span className="spacer" />
              <button disabled={!scratch[page]} onClick={() => setScratch({ ...scratch, [page]: '' })}>Clear</button>
            </div>
            <textarea id="scratch" rows={5} aria-describedby="scratch-help" value={scratch[page] ?? ''} onChange={(e) => setScratch({ ...scratch, [page]: e.target.value })} />
            <small id="scratch-help">Not graded, and not saved when you leave this lesson. Use Notes for anything you want to keep.</small>
          </div>
        )}
        {tier === 0 && picture && <ScenePlayer scene={lesson.scene} />}
      </section>
    </div>
  );
}
