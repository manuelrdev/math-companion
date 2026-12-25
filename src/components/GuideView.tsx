import { useState } from 'react';
import { markerOutline } from '../engine/markers';
import { href } from '../platform/route';
import { CUES, type CueId } from '../theme/cues';
import { MathInput } from './MathInput';

const STEPS = [
  ['See it', 'Get the idea from the picture before any formula.', [
    'Press Play, or Space, to watch the idea unfold.',
    'Drag the handles and move the sliders. Try the extreme cases.',
    'Point at a colored term to light up its part of the picture.',
  ]],
  ['Understand it', 'Connect what moved to the exact rule.', [
    'Go through the steps with the ← and → keys. The picture follows.',
    'Write down the rule in your own words, in Notes or on paper.',
    'Read the common mistakes. Each comes with a case that proves it wrong.',
  ]],
  ['Worked examples', 'Learn how to attack a problem.', [
    'Try each problem on paper before you reveal the first step.',
    'Reveal one step at a time, and open “Why this step?” when it is not clear.',
    'Redo any example you missed until you can finish it without looking.',
  ]],
  ['Practice', 'Make the method your own.', [
    'Warm-up: 4 problems, with the lesson picture at hand.',
    'Core practice: 6 problems. Help goes from a hint, to the first step, to the solution.',
    'No notes: 3 problems with references, formulas and notes locked.',
    'Work in the scratchpad, and generate a similar problem when you want another try.',
  ]],
  ['Test and review', 'Find the gaps, then keep what you learned.', [
    'Take the unit test and aim for 80%.',
    'Follow the study plan. It lists only what you missed.',
    'Do the spiral review, about 15 minutes, before you start something new.',
  ]],
] as const;

/** Every example here is checked by a test, so the guide cannot teach something the app does not read. */
export const SYNTAX: readonly [kind: string, examples: readonly string[], tip: string][] = [
  ['Fractions', ['(x + 1)/(x - 2)'], 'Put brackets around a top or bottom with more than one term.'],
  ['Powers and roots', ['x^3', 'x^(2/3)', 'sqrt(2x + 1)', 'cbrt(8)'], 'Put brackets around a power that is a fraction.'],
  ['Constants', ['pi', 'e', 'theta', 'i', 'inf', '-inf'], 'Or use the keypad.'],
  ['Intervals', ['(-inf, 2] U (3, 5)'], 'Square brackets include the end. Infinity always takes a round one.'],
  ['Several solutions', ['2, -5'], 'Separate them with commas.'],
  ['Special answers', ['DNE', 'no solution'], 'DNE means that a limit or value does not exist.'],
  ['Antiderivatives', ['x^3/3 + C'], 'Remember the + C.'],
];

const SHORTCUTS = [
  ['Ctrl or ⌘ + K', 'Jump to a lesson'],
  ['Ctrl or ⌘ + B', 'Show or hide the curriculum'],
  ['Ctrl or ⌘ + J', 'Show or hide references and notes'],
  ['Space', 'Play or pause a picture'],
  ['← and →', 'Previous or next step'],
  ['H', 'Next hint'],
  ['Ctrl or ⌘ + scroll', 'Zoom a picture'],
] as const;

function CueSample({ id }: { id: CueId }) {
  const { marker, dash } = CUES[id];
  const outline = markerOutline(marker, 6);
  return (
    <svg className={`cue-sample cue-${id}`} viewBox="0 0 88 20" aria-hidden="true">
      <line x1="2" y1="10" x2="60" y2="10" strokeDasharray={dash.join(' ')} />
      {outline ? <polygon points={outline.map(([x, y]) => `${76 + x},${10 + y}`).join(' ')} /> : <circle cx="76" cy="10" r="6" />}
    </svg>
  );
}

export function GuideView() {
  const [sample, setSample] = useState('(x^2 - 4)/(x - 2)');
  return (
    <div className="page wide guide">
      <h1>Study guide</h1>
      <p className="lead">How to learn from the pictures, type math, and get around the app.</p>
      <section>
        <h2>The five steps of every unit</h2>
        <ol className="guide-steps">
          {STEPS.map(([title, goal, actions], i) => (
            <li key={title}>
              <span className="num">{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{goal}</p>
                <ul className="bullets muted">{actions.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2>What the colors and shapes mean</h2>
        <p className="muted">They mean the same in every picture, formula and explanation.</p>
        <ul className="cue-legend">
          {(Object.keys(CUES) as CueId[]).map((id) => <li key={id}><CueSample id={id} />{CUES[id].meaning}</li>)}
        </ul>
      </section>
      <section>
        <h2>Typing math</h2>
        <p>Any equivalent answer counts, so 1/2 and 0.5 are the same, unless the problem asks for a certain form. Try it here:</p>
        <MathInput label="Type a formula" value={sample} onChange={setSample} />
        <table className="skills syntax">
          <thead><tr><th>To write</th><th>Type</th><th>Tip</th></tr></thead>
          <tbody>
            {SYNTAX.map(([kind, examples, tip]) => (
              <tr key={kind}>
                <td>{kind}</td>
                <td><div className="row">{examples.map((e) => <button key={e} className="chip" onClick={() => setSample(e)}><code>{e}</code></button>)}</div></td>
                <td className="muted">{tip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section>
        <h2>Keyboard</h2>
        <table className="skills shortcuts">
          <thead><tr><th>Key</th><th>What it does</th></tr></thead>
          <tbody>{SHORTCUTS.map(([keys, action]) => <tr key={keys}><td><kbd>{keys}</kbd></td><td>{action}</td></tr>)}</tbody>
        </table>
      </section>
      <div className="row">
        <a className="button primary" href={href.home}>Go to the lessons</a>
        <a className="button" href={href.welcome}>Open the welcome screen again</a>
      </div>
    </div>
  );
}
