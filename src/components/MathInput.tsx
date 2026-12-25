import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { MathSyntaxError } from '../math/parser';
import { previewTex } from '../math/preview';
import { Formula, typeset } from './Formula';

/** Text to insert; ▯ marks where the caret lands, or wraps the selection. */
type Key = readonly [tex: string, insert: string, name: string];

const GROUPS: readonly { title: string; keys: readonly Key[] }[] = [
  { title: 'Basic', keys: [
    ['\\frac{a}{b}', '(▯)/()', 'Fraction'], ['x^{n}', '^(▯)', 'Power'], ['x^2', '^2', 'Squared'], ['\\sqrt{x}', 'sqrt(▯)', 'Square root'],
    ['\\sqrt[3]{x}', 'cbrt(▯)', 'Cube root'], ['|x|', '|▯|', 'Absolute value'], ['(\\;)', '(▯)', 'Brackets'], ['\\pi', 'pi', 'Pi'], ['e', 'e', 'Euler’s number'],
    ['\\theta', 'theta', 'Theta'], ['i', 'i', 'Imaginary unit'], ['\\infty', 'inf', 'Infinity'], ['\\pm', '±', 'Plus or minus'], ['\\le', '<=', 'At most'], ['\\ge', '>=', 'At least'], ['\\cup', ' U ', 'Union'],
  ] },
  { title: 'Functions', keys: [
    ['\\sin', 'sin(▯)', 'Sine'], ['\\cos', 'cos(▯)', 'Cosine'], ['\\tan', 'tan(▯)', 'Tangent'], ['\\sec', 'sec(▯)', 'Secant'], ['\\csc', 'csc(▯)', 'Cosecant'], ['\\cot', 'cot(▯)', 'Cotangent'],
    ['\\arcsin', 'arcsin(▯)', 'Inverse sine'], ['\\arccos', 'arccos(▯)', 'Inverse cosine'], ['\\arctan', 'arctan(▯)', 'Inverse tangent'],
    ['\\sinh', 'sinh(▯)', 'Hyperbolic sine'], ['\\cosh', 'cosh(▯)', 'Hyperbolic cosine'], ['\\tanh', 'tanh(▯)', 'Hyperbolic tangent'],
    ['\\ln', 'ln(▯)', 'Natural logarithm'], ['\\log', 'log(▯)', 'Common logarithm'], ['\\log_b', 'log_(▯)()', 'Logarithm with a base'], ['e^{x}', 'e^(▯)', 'Exponential'],
  ] },
  { title: 'Calculus', keys: [
    ['\\int_a^b', 'int(▯, x, 0, 1)', 'Definite integral'], ['\\lim', 'lim(▯, x, 0)', 'Limit'],
  ] },
];

function read(value: string): { tex: string } | { error: MathSyntaxError } | null {
  if (!value.trim()) return null;
  try {
    return { tex: previewTex(value) };
  } catch (e) {
    if (e instanceof MathSyntaxError) return { error: e };
    throw e;
  }
}

export function MathInput({ label, value, onChange, onSubmit, prefix, keypad = true }: {
  label: string; value: string; onChange: (value: string) => void; onSubmit?: () => void; prefix?: string; keypad?: boolean;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const caret = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState(0);
  const result = useMemo(() => read(value), [value]);
  const [settled, setSettled] = useState(value);

  // Half-typed input is not a mistake: wait for a pause before mentioning a problem.
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), 900);
    return () => clearTimeout(timer);
  }, [value]);
  useEffect(() => {
    if (caret.current === null) return;
    input.current!.focus();
    input.current!.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  }, [value]);

  const insert = (template: string) => {
    const el = input.current!;
    const [from, to] = [el.selectionStart ?? value.length, el.selectionEnd ?? value.length];
    const selected = value.slice(from, to);
    const mark = template.indexOf('▯');
    const text = template.replace('▯', selected);
    const wrapped = mark >= 0 && selected && text.length > mark + selected.length + 1;
    caret.current = from + (mark < 0 ? text.length : wrapped ? mark + selected.length + 1 : mark + selected.length);
    onChange(value.slice(0, from) + text + value.slice(to));
  };

  const error = result && 'error' in result && settled === value ? result.error : null;
  return (
    <div className="math-input">
      <label htmlFor={id}>{label}</label>
      <div className="row nowrap">
        {prefix && <Formula tex={prefix} />}
        <input ref={input} id={id} value={value} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
          aria-invalid={error !== null} aria-describedby={`${id}-help`} onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { setSettled(value); onSubmit?.(); } }} />
        {keypad && <button aria-expanded={open} onClick={() => setOpen(!open)}>Keypad</button>}
      </div>
      {open && (
        <div className="keypad" role="group" aria-label="Math keypad">
          <div className="keypad-groups">
            {GROUPS.map((g, i) => <button key={g.title} aria-pressed={group === i} onClick={() => setGroup(i)}>{g.title}</button>)}
          </div>
          <div className="keys">
            {GROUPS[group]!.keys.map(([tex, text, name]) => (
              // Keeping focus in the box preserves the caret and selection.
              <button key={name} aria-label={name} title={name} onPointerDown={(e) => e.preventDefault()} onClick={() => insert(text)}
                dangerouslySetInnerHTML={{ __html: typeset(tex, false) }} />
            ))}
          </div>
        </div>
      )}
      <div id={`${id}-help`} className="preview" aria-live="polite">
        {result && 'tex' in result && <Formula tex={result.tex} />}
        {error && (
          <span className="alert-text">
            {error.end > error.start && <code>{value.slice(0, error.start)}<mark>{value.slice(error.start, error.end)}</mark>{value.slice(error.end)}</code>} {error.message}
          </span>
        )}
      </div>
    </div>
  );
}
