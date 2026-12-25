import { useEffect, useRef, useState } from 'react';
import { grade, type Answer, type GradeResult } from '../math/grader';
import { previewTex } from '../math/preview';
import type { Attempt } from '../platform/api';
import type { AnswerSpec, Exercise } from '../types/curriculum';
import { AnswerInput } from './AnswerInput';
import { Formula } from './Formula';
import { Rich } from './Rich';

export function AnswerKey({ answer }: { answer: AnswerSpec }) {
  switch (answer.kind) {
    case 'choice': return <Rich text={answer.options[answer.correct]!} />;
    case 'proof-order': return <ol className="key">{answer.steps.map((s) => <li key={s}><Rich text={s} /></li>)}</ol>;
    case 'solution-set': {
      if (!answer.canonical.length) return <>No solution</>;
      const tail = answer.period ? ` + ${previewTex(answer.period)}\\,n` : '';
      return <Formula tex={answer.canonical.map((c) => previewTex(c) + tail).join(',\\; ')} />;
    }
    case 'tuple': return <Formula tex={`\\left(${answer.canonical.map(previewTex).join(',\\, ')}\\right)`} />;
    case 'number': return /dne/i.test(answer.canonical) ? <>Does not exist</> : <Formula tex={previewTex(answer.canonical)} />;
    case 'expression': return <Formula tex={previewTex(answer.canonical) + (answer.upToConstant && !/\bC\b/.test(answer.canonical) ? ' + C' : '')} />;
    default: return <Formula tex={previewTex(answer.canonical)} />;
  }
}

export function Solution({ exercise }: { exercise: Exercise }) {
  return (
    <div className="solution">
      <h3>Solution</h3>
      <ol className="worked">
        {exercise.solution.map((s, i) => <li key={i}><Formula tex={s.tex} block /><p><Rich text={s.why} /></p></li>)}
      </ol>
      <p><strong>Answer:</strong> <AnswerKey answer={exercise.answer} /></p>
    </div>
  );
}

/** One problem with progressive hints. Give it a new `key` for each problem. */
export function ExerciseRunner({ exercise, onAttempt }: { exercise: Exercise; onAttempt: (attempt: Attempt) => void }) {
  const [answer, setAnswer] = useState<Answer>();
  const [hints, setHints] = useState(0);
  const [result, setResult] = useState<GradeResult | null>(null);
  const [misses, setMisses] = useState(0);
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);
  const solved = result?.status === 'correct';

  const check = () => {
    if (solved || answer === undefined) return;
    const r = grade(exercise.answer, answer);
    setResult(r);
    if (r.status !== 'correct' && r.status !== 'incorrect') return;
    if (r.status === 'incorrect') setMisses(misses + 1);
    onAttempt({
      exerciseId: exercise.id, lessonId: exercise.lessonId, seed: exercise.seed ?? null, answer: String(answer), correct: r.status === 'correct',
      hintsUsed: hints, durationMs: Date.now() - started.current, skillIds: [exercise.skillId],
    });
  };
  const more = () => setHints((h) => Math.min(3, h + 1));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'h' || e.metaKey || e.ctrlKey || e.altKey || (e.target as Element).closest?.('input:not([type="radio"]), textarea, select')) return;
      e.preventDefault();
      more();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="exercise">
      <p className="prompt"><Rich text={exercise.prompt} display /></p>
      <AnswerInput exercise={exercise} value={answer} onChange={(a) => { setAnswer(a); if (!solved) setResult(null); }} onSubmit={check} disabled={solved} />
      <div className="row">
        <button className="primary" disabled={solved || answer === undefined} onClick={check}>Check</button>
        {hints < 3 && <button title="H" onClick={more}>{['Hint', 'First step', 'Show solution'][hints]}</button>}
      </div>
      <p role="status" className={`verdict ${result?.status ?? ''}`}>
        {result && <Rich text={result.message} />}
        {result?.status === 'incorrect' && misses > 1 && hints < 2 && ' A hint may help.'}
      </p>
      {hints > 0 && (
        <ol className="hints">
          {exercise.hints.slice(0, hints).map((h, i) => <li key={i}><strong>{i === 0 ? 'Hint' : 'First step'}:</strong> <Rich text={h} /></li>)}
        </ol>
      )}
      {(hints === 3 || solved) && <Solution exercise={exercise} />}
    </div>
  );
}
