import { useEffect, useMemo, useState } from 'react';
import { VisualCueBus } from '../engine/cueBus';
import { compile } from '../math/evaluate';
import { freeVariables } from '../math/ast';
import { grade, type GradeResult } from '../math/grader';
import { MathSyntaxError, parse } from '../math/parser';
import { areaScene, circleScene, roseScene, secantScene, type StudioScene } from '../studio/scenes';
import type { AnswerSpec } from '../types/curriculum';
import { Formula } from './Formula';
import { MathInput } from './MathInput';
import { ScenePlayer } from './ScenePlayer';

const VIEWS = [
  ['secant', 'Secant to tangent'], ['area', 'Area under a curve'], ['circle', 'Unit circle'], ['rose', 'Polar rose'], ['compare', 'Compare expressions'],
] as const;
type View = (typeof VIEWS)[number][0];

export function Studio() {
  const [view, setView] = useState<View>('secant');
  return (
    <div className="page wide">
      <h1>Studio</h1>
      <div className="segmented" role="group" aria-label="Studio tools">
        {VIEWS.map(([id, label]) => <button key={id} aria-pressed={view === id} onClick={() => setView(id)}>{label}</button>)}
      </div>
      {view === 'compare' ? <Compare /> : view === 'circle' ? <Exhibit key="circle" item={circleScene} />
        : view === 'rose' ? <Exhibit key="rose" item={roseScene} /> : <Explorer key={view} build={view === 'secant' ? secantScene : areaScene} />}
    </div>
  );
}

function readFunction(text: string): { f: (x: number) => number } | { problem: string | null } {
  try {
    const node = parse(text);
    const extra = [...freeVariables(node)].find((v) => v !== 'x');
    if (extra) return { problem: `Use x as the variable. “${extra}” has no value here.` };
    const run = compile(node);
    return { f: (x) => run({ x }) };
  } catch (e) {
    if (e instanceof MathSyntaxError) return { problem: null }; // The input box explains syntax itself.
    throw e;
  }
}

const EXAMPLES = ['x^2/2 - x', 'x^3/6 - x + 1', '2sin(x)', 'e^(x/2)', '4/(1+x^2)', '|x - 1|'];

function Explorer({ build }: { build: (f: (x: number) => number) => StudioScene }) {
  const [text, setText] = useState(EXAMPLES[0]!);
  const [good, setGood] = useState(text);
  const result = useMemo(() => readFunction(text), [text]);
  // The scene keeps the last function that made sense while a new one is typed.
  useEffect(() => { if ('f' in result) setGood(text); }, [result, text]);
  const item = useMemo(() => {
    const read = readFunction(good);
    return 'f' in read ? build(read.f) : null;
  }, [good, build]);
  return (
    <>
      <MathInput label="Function to explore" prefix="f(x) =" value={text} onChange={setText} />
      {'problem' in result && result.problem && <p className="alert-text" role="status">{result.problem}</p>}
      <div className="row">
        <span className="muted">Try</span>
        {EXAMPLES.map((e) => <button key={e} className="chip" onClick={() => setText(e)}><code>{e}</code></button>)}
      </div>
      {item && <Exhibit key={good} item={item} />}
    </>
  );
}

function Exhibit({ item }: { item: StudioScene }) {
  const [bus] = useState(() => new VisualCueBus(item.links));
  return (
    <div className="exhibit">
      <ScenePlayer scene={item.scene} bus={bus} />
      <div className="connection">
        <h2>See the connection</h2>
        <Formula tex={item.tex} bus={bus} block />
        <p className="muted">Point at a colored term to find it in the picture, or at the picture to find its term.</p>
        <p>{item.note}</p>
      </div>
    </div>
  );
}

type Form = NonNullable<Extract<AnswerSpec, { kind: 'expression' }>['form']>;
const FORMS: readonly [Form, string][] = [['any', 'Any form'], ['factored', 'Factored'], ['expanded', 'Expanded'], ['simplified', 'Simplified']];
const VERDICTS: Record<GradeResult['status'], string> = {
  correct: 'These are equivalent.', incorrect: 'These are not equivalent.', 'wrong-form': 'Equivalent, but not in the form you asked for.',
  invalid: '', ungraded: 'These could not be compared.',
};

function Compare() {
  const [first, setFirst] = useState('x^2 - 5x + 6');
  const [second, setSecond] = useState('(x - 2)(x - 3)');
  const [form, setForm] = useState<Form>('factored');
  const [result, setResult] = useState<GradeResult | null>(null);
  const edit = (set: (v: string) => void) => (v: string) => { set(v); setResult(null); };

  const check = () => {
    let variables: string[];
    try {
      variables = [...freeVariables(parse(first))];
    } catch (e) {
      if (!(e instanceof MathSyntaxError)) throw e;
      setResult({ status: 'invalid', message: `First expression: ${e.message}` });
      return;
    }
    const got = grade({ kind: 'expression', canonical: first, variables, form }, second);
    setResult(got.status === 'invalid' ? { ...got, message: `Second expression: ${got.message}` } : got);
  };
  return (
    <div className="compare">
      <p className="muted">This uses the same checker that will grade your exercises.</p>
      <MathInput label="First expression" value={first} onChange={edit(setFirst)} onSubmit={check} />
      <MathInput label="Second expression" value={second} onChange={edit(setSecond)} onSubmit={check} />
      <fieldset className="choices">
        <legend>Second expression should be</legend>
        {FORMS.map(([id, label]) => (
          <label key={id}><input type="radio" name="form" checked={form === id} onChange={() => { setForm(id); setResult(null); }} />{label}</label>
        ))}
      </fieldset>
      <div className="row"><button className="primary" onClick={check}>Compare</button></div>
      <p role="status" className={`verdict ${result?.status ?? ''}`}>
        {result && [VERDICTS[result.status], ['wrong-form', 'invalid'].includes(result.status) && result.message].filter(Boolean).join(' ')}
      </p>
    </div>
  );
}
