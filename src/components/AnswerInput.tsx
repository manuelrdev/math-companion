import { useState } from 'react';
import type { Answer } from '../math/grader';
import type { AnswerSpec, Exercise } from '../types/curriculum';
import { seeded } from '../math/random';
import { MathInput } from './MathInput';
import { Rich } from './Rich';

const LABELS: Record<Exclude<AnswerSpec['kind'], 'choice' | 'proof-order'>, [label: string, help: string]> = {
  expression: ['Your answer', ''],
  number: ['Your answer', 'Give an exact value, such as 3/4 or sqrt(2). For a limit that does not exist, type DNE. Infinity is inf.'],
  equation: ['Your equation', 'Type both sides, with one = sign.'],
  'solution-set': ['Your solutions', 'Separate solutions with commas. If there are none, type “no solution”. For a general solution, use n for any whole number.'],
  interval: ['Your answer', 'Use interval notation such as (-inf, 2] U (3, 5), or an inequality such as x < 3.'],
  tuple: ['Your answer', 'Type the values in order, such as (2, -1).'],
};
const helpFor = (a: AnswerSpec) => {
  if (a.kind === 'choice' || a.kind === 'proof-order') return '';
  if (a.kind === 'number' && a.tolerance !== undefined) return 'A decimal is fine here.';
  if (a.kind === 'expression') return a.upToConstant ? 'Include + C.' : a.form === 'factored' ? 'Factor completely.' : a.form === 'expanded' ? 'Multiply everything out.' : a.form === 'rationalized' ? 'Leave no root in the denominator.' : a.form === 'simplified' ? 'Simplify fully.' : '';
  return LABELS[a.kind][1];
};

export const isBlank = (a: Answer | undefined) => a === undefined || (typeof a === 'string' ? !a.trim() : typeof a === 'object' && a.length === 0);

export function AnswerInput({ exercise, value, onChange, onSubmit, disabled = false }: {
  exercise: Exercise; value: Answer | undefined; onChange: (a: Answer) => void; onSubmit?: () => void; disabled?: boolean;
}) {
  const { answer } = exercise;
  if (answer.kind === 'choice') {
    return (
      <fieldset className="options" disabled={disabled}>
        <legend className="sr-only">Choose one answer</legend>
        {answer.options.map((o, i) => (
          <label key={o} data-checked={value === i || undefined}>
            <input type="radio" name={exercise.id} checked={value === i} onChange={() => onChange(i)} /><span><Rich text={o} /></span>
          </label>
        ))}
      </fieldset>
    );
  }
  if (answer.kind === 'proof-order') return <ProofBuilder exercise={exercise} spec={answer} value={(value as readonly number[] | undefined) ?? []} onChange={onChange} disabled={disabled} />;
  const help = helpFor(answer);
  return (
    <fieldset className="bare" disabled={disabled}>
      <MathInput label={LABELS[answer.kind][0]} value={typeof value === 'string' ? value : ''} onChange={onChange} onSubmit={onSubmit} />
      {help && <p className="muted small">{help}</p>}
    </fieldset>
  );
}

function ProofBuilder({ exercise, spec, value, onChange, disabled }: {
  exercise: Exercise; spec: Extract<AnswerSpec, { kind: 'proof-order' }>; value: readonly number[]; onChange: (a: number[]) => void; disabled: boolean;
}) {
  const cards = [...spec.steps, ...spec.distractors];
  const [order] = useState(() => {
    const r = seeded(exercise.id.length * 7919 + cards.length);
    return cards.map((_, i) => ({ i, k: r.next() })).sort((a, b) => a.k - b.k).map((x) => x.i);
  });
  const move = (from: number, by: number) => {
    const next = [...value];
    const [x] = next.splice(from, 1);
    next.splice(from + by, 0, x!);
    onChange(next);
  };
  return (
    <div className="proof">
      <p className="muted small">Build the argument in order. Some statements are wrong or not needed: leave them out.</p>
      <ol aria-label="Your argument">
        {value.map((c, at) => (
          <li key={c}>
            <span><Rich text={cards[c]!} /></span>
            <span className="row nowrap">
              <button aria-label={`Move step ${at + 1} up`} disabled={disabled || at === 0} onClick={() => move(at, -1)}>↑</button>
              <button aria-label={`Move step ${at + 1} down`} disabled={disabled || at === value.length - 1} onClick={() => move(at, 1)}>↓</button>
              <button aria-label={`Remove step ${at + 1}`} disabled={disabled} onClick={() => onChange(value.filter((x) => x !== c))}>Remove</button>
            </span>
          </li>
        ))}
      </ol>
      <ul aria-label="Available statements">
        {order.filter((c) => !value.includes(c)).map((c) => (
          <li key={c}><button disabled={disabled} onClick={() => onChange([...value, c])}><Rich text={cards[c]!} /></button></li>
        ))}
      </ul>
    </div>
  );
}
