import { use, useEffect, useState } from 'react';
import { loadUnit } from '../curriculum/load';
import { subjectTitle, type LessonOutline, type UnitOutline } from '../curriculum/outline';
import { VisualCueBus } from '../engine/cueBus';
import { api } from '../platform/api';
import { href, type Stage } from '../platform/route';
import { run, useApp } from '../platform/store';
import type { GuidedReading, Lesson, WorkedExample } from '../types/curriculum';
import type { BookId } from '../types/references';
import { Formula } from './Formula';
import { Practice } from './Practice';
import { Rich } from './Rich';
import { ScenePlayer } from './ScenePlayer';
import { useStudySession } from './useStudySession';

const STAGES = [[1, 'See it'], [2, 'Understand it'], [3, 'Worked examples'], [4, 'Practice']] as const;

/** Books whose sections a course would name. */
const BADGES: Partial<Record<BookId, string>> = { OPENSTAX_AT2E: 'OpenStax', THOMAS_ET15: 'Thomas ET', THOMAS_STD15: 'Thomas' };

export function LessonView({ unit, lesson: outline, stage }: { unit: UnitOutline; lesson: LessonOutline; stage: Stage }) {
  const content = use(loadUnit(unit.id));
  const lesson = content.lessons.find((l) => l.id === outline.id)!;
  const [bus] = useState(() => new VisualCueBus());
  const i = unit.lessons.indexOf(outline);
  const next = unit.lessons[i + 1];
  const chapters = [...new Set(content.references.books.filter((b) => b.lessonIds.includes(lesson.id) && b.role !== 'drill_ladder' && BADGES[b.bookId])
    .map((b) => `${BADGES[b.bookId]} ${b.section.split(' ')[0]}`))];
  useStudySession('lesson');

  useEffect(() => {
    bus.hoverTerm(null);
    bus.setStep(undefined);
    run(async () => {
      await api.openLesson(lesson.id, unit.id);
      await api.advanceLesson(lesson.id, stage, false, []);
      await useApp.getState().loadProgress();
    });
  }, [bus, lesson, unit, stage]);

  return (
    <article className="page wide lesson">
      <p className="crumb"><a href={href.unit(unit.id)}>{subjectTitle(unit.subject)}, Unit {unit.number}</a> · Lesson {i + 1} of {unit.lessons.length}</p>
      <h1>{lesson.title}</h1>
      {chapters.length > 0 && <p className="badges" aria-label="Matching book sections">{chapters.map((c) => <span key={c} className="badge">{c}</span>)}</p>}
      <nav className="stages" aria-label="Lesson stages">
        {STAGES.map(([n, label]) => <a key={n} href={href.lesson(lesson.id, n)} aria-current={n === stage ? 'step' : undefined}>{label}</a>)}
      </nav>
      {stage === 1 && <Lab lesson={lesson} bus={bus} />}
      {stage === 2 && <Concept lesson={lesson} bus={bus} />}
      {stage === 3 && <Examples lesson={lesson} />}
      {stage === 4 && <Practice lesson={lesson} />}
      <nav className="pager" aria-label="Continue">
        {stage > 1 ? <a href={href.lesson(lesson.id, (stage - 1) as Stage)}>← {STAGES[stage - 2]![1]}</a> : <span />}
        {stage < 4 ? <a href={href.lesson(lesson.id, (stage + 1) as Stage)}>{STAGES.find(([n]) => n === stage + 1)?.[1]} →</a>
          : next ? <a href={href.lesson(next.id)}>Next lesson: {next.title} →</a> : <a href={href.test(unit.id)}>Unit test →</a>}
      </nav>
    </article>
  );
}

function Lab({ lesson, bus }: { lesson: Lesson; bus: VisualCueBus }) {
  return (
    <>
      <p className="lead"><Rich text={lesson.summary} /></p>
      <div className="exhibit">
        <ScenePlayer scene={lesson.scene} bus={bus} />
        <div className="connection">
          <h2>See the connection</h2>
          <Formula tex={lesson.connection.tex} bus={bus} block />
          <p><Rich text={lesson.connection.text} bus={bus} /></p>
          <p className="muted">Point at a colored term to find it in the picture, or at the picture to find its term.</p>
        </div>
      </div>
    </>
  );
}

/** Left and right arrows move between steps, unless a control is using them. */
function useStepKeys(count: number, step: number, setStep: (n: number) => void, min = 0) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target as Element).closest?.('input, textarea, select, [role="slider"], [role="tab"]')) return;
      const to = e.key === 'ArrowRight' ? step + 1 : e.key === 'ArrowLeft' ? step - 1 : null;
      if (to === null || to < min || to > count) return;
      e.preventDefault();
      setStep(to);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [count, step, setStep, min]);
}

/** The rule, how to use it, and why it matters. */
function Reading({ text: { formalStatement: rule, solvingStrategy: how, calc1Bridge } }: { text: GuidedReading }) {
  return (
    <section className="reading">
      {rule && (
        <div className="card theorem">
          <h2>{rule.title}</h2>
          <div className="parts">
            <div><h3>What must hold</h3><ul>{rule.hypotheses.map((h) => <li key={h}><Rich text={h} /></li>)}</ul></div>
            <div><h3>What follows</h3>{rule.conclusion.split(/[,;]?\s*\\q?quad\s+/).map((c) => <Formula key={c} tex={c} block />)}</div>
          </div>
        </div>
      )}
      <div className="card strategy">
        <h2>{how.title}</h2>
        <ol>{how.steps.map((s) => <li key={s}><Rich text={s} /></li>)}</ol>
        {how.spivakInsight && <p className="insight"><strong>In the spirit of Spivak.</strong> <Rich text={how.spivakInsight} /></p>}
      </div>
      {calc1Bridge && <div className="card bridge"><h2>Why Calculus 1 needs this</h2><p><Rich text={calc1Bridge} /></p></div>}
    </section>
  );
}

function Concept({ lesson, bus }: { lesson: Lesson; bus: VisualCueBus }) {
  const { steps, pitfalls } = lesson.concept;
  const [at, setAt] = useState(0);
  useStepKeys(steps.length - 1, at, setAt);
  return (
    <>
      {lesson.guidedReading && <p className="intuition"><strong>The idea.</strong> <Rich text={lesson.guidedReading.intuition} /></p>}
      <div className="split">
        <div className="sticky"><ScenePlayer scene={lesson.scene} bus={bus} state={steps[at]} guided /></div>
        <div className="steps-panel">
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={i} aria-current={i === at ? 'step' : undefined}>
                <button className="step" onClick={() => setAt(i)}>
                  <span className="num">{i + 1}</span>
                  <span><Formula tex={s.tex} bus={i === at ? bus : undefined} block /></span>
                </button>
                {i === at && <p><Rich text={s.text} bus={bus} /></p>}
              </li>
            ))}
          </ol>
          <div className="row">
            <button disabled={at === 0} onClick={() => setAt(at - 1)}>Previous step</button>
            <button className="primary" disabled={at === steps.length - 1} onClick={() => setAt(at + 1)}>Next step</button>
          </div>
        </div>
      </div>
      {lesson.guidedReading && <Reading text={lesson.guidedReading} />}
      <section>
        <h2>Common mistakes</h2>
        <div className="pitfalls">
          {pitfalls.map((p) => (
            <div key={p.wrongTex} className="pitfall">
              <div className="wrong"><span>Wrong</span><Formula tex={p.wrongTex} block /></div>
              <div className="right"><span>Right</span><Formula tex={p.rightTex} block /></div>
              <p><Rich text={p.why} /></p>
              <p className="muted"><Rich text={p.counterexample} /></p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const LEVELS: Record<WorkedExample['level'], string> = { basic: 'Basic', intermediate: 'Intermediate', exam: 'Exam level' };

function Examples({ lesson }: { lesson: Lesson }) {
  const [which, setWhich] = useState(0);
  const example = lesson.examples[which]!;
  return (
    <>
      <div className="segmented" role="group" aria-label="Examples">
        {lesson.examples.map((e, i) => <button key={e.id} aria-pressed={i === which} onClick={() => setWhich(i)}>{i + 1}. {LEVELS[e.level]}</button>)}
      </div>
      <Example key={example.id} example={example} />
    </>
  );
}

function Example({ example }: { example: WorkedExample }) {
  const [bus] = useState(() => new VisualCueBus());
  const [shown, setShown] = useState(0);
  const [state, setState] = useState({ params: { s: 0 } });
  const go = (n: number) => { setShown(n); setState({ params: { s: n } }); };
  useStepKeys(example.steps.length, shown, go);
  const done = shown === example.steps.length;
  return (
    <div className="split">
      <div className="sticky"><ScenePlayer scene={example.scene} bus={bus} state={state} guided /></div>
      <div className="steps-panel">
        <p className="prompt"><Rich text={example.prompt} display /></p>
        <ol className="worked" aria-live="polite">
          {example.steps.slice(0, shown).map((s, i) => (
            <li key={i} className={i === shown - 1 ? 'latest' : undefined}>
              <span className="badge">{s.badge}</span>
              <Formula tex={s.tex} bus={bus} block />
              <p><strong>Why this step?</strong> <Rich text={s.why} bus={bus} /></p>
            </li>
          ))}
        </ol>
        <div className="row">
          <button disabled={shown === 0} onClick={() => go(shown - 1)}>Back</button>
          <button className="primary" disabled={done} onClick={() => go(shown + 1)}>Next step</button>
          <button disabled={done} onClick={() => go(example.steps.length)}>Reveal all</button>
        </div>
        {shown === 0 && <p className="muted">Try it on paper first, then reveal one step at a time.</p>}
      </div>
    </div>
  );
}
