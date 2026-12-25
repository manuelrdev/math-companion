import { el, type SceneDef } from '../../authoring';

const cubic = (x: number) => x ** 3 - 3 * x * x - x + 3;
export const CANDIDATES = [-3, -1.5, -1, -0.5, 0.5, 1, 1.5, 3];
const names = ['−3', '−3/2', '−1', '−1/2', '1/2', '1', '3/2', '3'];

export const visuals: Record<string, SceneDef> = {
  'quadratic-functions': {
    title: 'The best rectangle', desc: 'On the left a rectangle with fixed perimeter. On the right the parabola of its area against its width.',
    view: [-9, 9, -2.5, 14],
    params: { x: ['x', 0, 8, 0.05, 1.5, 'input'], P: ['P', 8, 14, 0.5, 12, 'neutral'] },
    drag: [['x', 'Width x', 'input', (p) => [Math.min(p.x!, p.P! / 2), 0], ([x], p) => ({ x: Math.min(x, p.P! / 2) })]],
    frames: [[0, 'A narrow rectangle has a small area.', { x: 0.6, P: 12 }], [4, 'Wider is better, until the square.', { x: 3, P: 12 }], [7, 'Beyond it the height is lost faster than the width grows.', { x: 5.2, P: 12 }], [10, 'With a longer fence the best rectangle is still a square.', { x: 3.5, P: 14 }]],
    draw: ({ x, P }) => {
      const s = P! / 2, w = Math.min(x!, s), A = w * (s - w);
      return [
        el.rect('box', 'area', -8.5, 0, w, s - w, A > 3 ? 'A' : undefined), el.seg('w.box', 'input', [-8.5, 0], [-8.5 + w, 0], w > 0.8 ? 'x' : undefined),
        el.fn('area', 'output', (v) => (v >= 0 && v <= s ? v * (s - v) : NaN), 'A(x)'), el.seg('w.line', 'input', [w, 0], [w, A], { dashed: true }), el.pt('w', 'input', [w, 0]), el.pt('area.p', 'output', [w, A]), el.pt('top', 'slope', [s / 2, s * s / 4], 'vertex'),
      ];
    },
    readouts: [['A', 'output', (p) => Math.min(p.x!, p.P! / 2) * (p.P! / 2 - Math.min(p.x!, p.P! / 2))]],
  },
  'end-behavior': {
    title: 'Zeros that merge', desc: 'A cubic with three zeros that can be dragged along the axis, and the leading term as a dashed curve.',
    view: [-6, 7, -9, 9],
    params: { a: ['a', -1, 1, 0.05, 0.5, 'output'], r1: ['r_1', -4, 5, 0.1, -2, 'input'], r2: ['r_2', -4, 5, 0.1, 1, 'input'], r3: ['r_3', -4, 5, 0.1, 3, 'input'] },
    drag: [['r1', 'Zero r₁', 'input', (p) => [p.r1!, 0], ([x]) => ({ r1: x })], ['r2', 'Zero r₂', 'input', (p) => [p.r2!, 0], ([x]) => ({ r2: x })], ['r3', 'Zero r₃', 'input', (p) => [p.r3!, 0], ([x]) => ({ r3: x })]],
    frames: [[0, 'Three different zeros: the graph crosses three times.', { a: 0.5, r1: -2, r2: 1, r3: 3 }], [4, 'Let two of them merge. The crossing becomes a bounce.', { a: 0.5, r1: -2, r2: 2, r3: 2 }], [8, 'Bring in the third: a flat crossing.', { a: 0.5, r1: 2, r2: 2, r3: 2 }], [11, 'A negative leading coefficient turns the ends around.', { a: -0.5, r1: -2, r2: 1, r3: 3 }]],
    draw: ({ a, r1, r2, r3 }) => [
      el.fn('lead', 'neutral', (x) => a! * x ** 3, { dashed: true, label: 'leading term' }), el.fn('curve', 'output', (x) => a! * (x - r1!) * (x - r2!) * (x - r3!)),
      el.pt('r1', 'input', [r1!, 0]), el.pt('r2', 'input', [r2!, 0]), el.pt('r3', 'input', [r3!, 0]),
    ],
  },
  division: {
    title: 'The remainder is a height', desc: 'The cubic x³ − 3x² − x + 3, the point above c, and the quotient after dividing by x − c.',
    view: [-3, 5, -7, 7],
    params: { c: ['c', -1.6, 3.6, 0.05, 2, 'input'] },
    drag: [['c', 'The number c', 'input', (p) => [p.c!, 0], ([x]) => ({ c: x })]],
    frames: [[0, 'Divide by x − 2. The remainder is f(2) = −3.', { c: 2 }], [4, 'Move c to 3. The remainder shrinks to 0.', { c: 3 }], [7, 'So x − 3 is a factor, and the quotient keeps the other two zeros.', { c: 3 }], [10, 'The same happens at every zero.', { c: 1 }]],
    draw: ({ c }) => [
      el.fn('curve', 'neutral', cubic, 'f'), el.fn('q', 'area', (x) => x * x + (c! - 3) * x + c! * c! - 3 * c! - 1, { dashed: true, label: 'q' }),
      el.seg('r', 'output', [c!, 0], [c!, cubic(c!)], Math.abs(cubic(c!)) > 0.6 ? 'r' : undefined), el.pt('r.p', 'output', [c!, cubic(c!)]), el.pt('c', 'input', [c!, 0], 'c'),
    ],
    readouts: [[String.raw`r = f(c)`, 'output', (p) => cubic(p.c!)]],
  },
  'rational-zeros': {
    title: 'A short list of suspects', desc: 'The cubic 2x³ − 3x² − 8x − 3 with eight candidate zeros on the axis and a probe that tests one at a time.',
    view: [-4, 4.5, -17, 9],
    params: { i: [String.raw`\text{candidate}`, 1, 8, 1, 1, 'input', 'integer'] },
    frames: [[0, 'Eight candidates. Start at −3: far from zero.', { i: 1 }], [3, 'At −1 the graph hits the axis.', { i: 3 }], [5, 'At −1/2 it does too.', { i: 4 }], [8, 'Then nothing until 3, the last zero.', { i: 8 }]],
    draw: ({ i }) => {
      const f = (x: number) => 2 * x ** 3 - 3 * x * x - 8 * x - 3, k = Math.min(7, Math.max(0, Math.round(i!) - 1)), x = CANDIDATES[k]!, y = f(x), ok = Math.abs(y) < 1e-9;
      return [
        el.fn('curve', 'output', f, 'f'), ...CANDIDATES.map((c, j) => el.pt(`cand.${j}`, 'input', [c, 0], { opacity: j === k ? 1 : 0.6 })),
        !ok && el.seg('probe.line', 'alert', [x, 0], [x, Math.max(-16.5, y)], { dashed: true }), el.pt('probe', ok ? 'slope' : 'alert', [x, Math.max(-16.5, y)], ok ? `${names[k]!} is a zero` : `f(${names[k]!}) ≠ 0`),
        ...[2, 3, 7].filter((j) => j <= k).map((j) => el.pt(`zero.${j}`, 'slope', [CANDIDATES[j]!, 0])),
      ];
    },
  },
  'complex-zeros': {
    title: 'Zeros leaving the real line', desc: 'The parabola (x − a)² + k and its zeros, drawn in the same plane read as the complex plane.',
    view: [-5, 7, -4.5, 7], equal: true,
    params: { a: ['a', -2, 3, 0.1, 1, 'input'], k: ['k', -4, 4, 0.05, -4, 'output'] },
    drag: [['v', 'Vertex', 'output', (p) => [p.a!, p.k!], ([a, k]) => ({ a, k })]],
    frames: [[0, 'Two real zeros.', { a: 1, k: -4 }], [4, 'Raise the parabola. The zeros move together and meet.', { a: 1, k: 0 }], [8, 'Higher still: they leave the real axis as a conjugate pair.', { a: 1, k: 4 }], [11, 'Moving a shifts both by the same amount.', { a: -1, k: 4 }]],
    draw: ({ a, k }) => {
      const s = Math.sqrt(Math.abs(k!)), z = k! <= 0 ? [[a! - s, 0], [a! + s, 0]] as const : [[a!, -s], [a!, s]] as const;
      return [
        el.fn('curve', 'output', (x) => (x - a!) ** 2 + k!), el.seg('a', 'input', [a!, -4.5], [a!, 7], { dashed: true }), el.seg('k', 'output', [a!, 0], [a!, k!]),
        el.pt('zero.1', 'slope', z[0], s > 0.5 ? (k! > 0 ? 'a − √k·i' : 'zero') : undefined), el.pt('zero.2', 'slope', z[1], s > 0.5 ? (k! > 0 ? 'a + √k·i' : 'zero') : undefined),
      ];
    },
  },
  'rational-functions': {
    title: 'Walls, holes and far lines', desc: 'A rational function with a movable zero, wall and hole. Three kinds: smaller, equal or larger degree on top.',
    view: [-8, 9, -8, 9],
    params: { z: ['z', -6, 6, 0.1, 3, 'input'], p: ['p', -6, 6, 0.1, 1, 'alert'], h: ['h', -6, 6, 0.1, -2, 'neutral'], kind: [String.raw`\text{degree on top}`, 1, 3, 1, 2, 'area', 'integer'] },
    drag: [['z', 'Zero z', 'input', (q) => [q.z!, 0], ([x]) => ({ z: x })], ['p', 'Wall p', 'alert', (q) => [q.p!, -5], ([x]) => ({ p: x })]],
    frames: [[0, 'Equal degrees: the ends approach y = 1.', { z: 3, p: 1, h: -2, kind: 2 }], [4, 'Drag the wall to the zero. They cancel and a level line is left.', { z: 3, p: 3, h: -2, kind: 2 }], [7, 'Smaller degree on top: the ends approach 0.', { z: 3, p: 1, h: -2, kind: 1 }], [10, 'Larger by one: the ends follow a slanted line.', { z: 3, p: 1, h: -2, kind: 3 }]],
    draw: ({ z, p, h, kind }) => {
      const n = Math.round(kind!);
      const f = (x: number) => (n === 1 ? 3 / (x - p!) : n === 2 ? (x - z!) / (x - p!) : ((x - z!) * (x + 1)) / (x - p!)), merged = n > 1 && Math.abs(z! - p!) < 0.05;
      const clean = (x: number) => (merged ? (n === 2 ? 1 : x + 1) : f(x));
      return [
        !merged && el.asym('wall', 'x', p!, 'x = p'), el.fn('far', 'area', n === 1 ? () => 0 : n === 2 ? () => 1 : (x) => x + 1 - z! + p!, { dashed: true, label: n === 3 ? 'slant' : `y = ${n - 1}` }),
        el.fn('curve', 'output', clean, merged ? undefined : { breaks: [p!] }), n > 1 && !merged && el.pt('z', 'input', [z!, 0], 'z'), Math.abs(h! - p!) > 0.15 && el.hole('hole', 'neutral', [h!, clean(h!)], 'hole'),
      ];
    },
  },
};
