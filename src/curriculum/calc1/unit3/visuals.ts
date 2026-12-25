import { el, type SceneDef, type SceneElement } from '../../authoring';

const TAU = 2 * Math.PI;
/** A gear: a circle with teeth, turned by the angle `turn`. */
function gear(id: string, cue: 'input' | 'slope' | 'output', cx: number, r: number, turn: number, label: string): SceneElement[] {
  const n = Math.max(6, Math.round(r * 12)), P = (s: number, k: number) => [cx + k * r * Math.cos(s + turn), k * r * Math.sin(s + turn)] as const;
  return [el.par(`${id}.rim`, cue, (s) => P(s, 1 + (0.05 / r) * Math.sign(Math.sin(n * s))), [0, TAU]), el.seg(`${id}.mark`, cue, [cx, 0], P(0, 0.85)), el.pt(`${id}.dot`, cue, P(0, 0.85)), el.txt(`${id}.name`, cue, [cx, -r - 0.45], label)];
}
const inv = (y: number) => { let x = y; for (let i = 0; i < 40; i++) x -= (g(x) - y) / dg(x); return x; };
const g = (x: number) => x ** 3 / 8 + x / 2, dg = (x: number) => (3 * x * x) / 8 + 0.5;
const E1 = (s: number) => [Math.sqrt(3) * Math.cos(s) + Math.sin(s), Math.sqrt(3) * Math.cos(s) - Math.sin(s)] as const;
const slopeE = (s: number) => { const [x, y] = E1(s); return (2 * x - y) / (x - 2 * y); };

/** State of the three related-rates models at time t in [0, 1]. */
const ladder = (t: number) => { const x = 1 + 3.7 * t, y = Math.sqrt(25 - x * x); return { x, y, dy: (-x * 1) / y }; };
const balloon = (t: number) => { const V = 1 + 90 * t, r = Math.cbrt((3 * V) / (4 * Math.PI)); return { r, dr: 10 / (4 * Math.PI * r * r) }; };
const tank = (t: number) => { const V = 0.2 + 32 * t, h = Math.cbrt((12 * V) / Math.PI); return { h, dh: 4 / ((Math.PI * h * h) / 4) }; };

export const visuals: Record<string, SceneDef> = {
  'chain-rule': {
    title: 'Linked gears', desc: 'Three gears in contact. The speeds of the second and third follow from the first by multiplication.',
    view: [-4.4, 6, -3.2, 3.2], equal: true,
    params: { turn: [String.raw`\text{turn}`, 0, 1, 0.005, 0, 'input'], p: [String.raw`\tfrac{du}{dx}`, 1, 3, 0.1, 2, 'slope'], q: [String.raw`\tfrac{dy}{du}`, 0.6, 2, 0.1, 1.5, 'output'] },
    frames: [[0, 'Three gears, linked.', { turn: 0, p: 2, q: 1.5 }], [7, 'One turn of x makes 2 turns of u and 3 turns of y.', { turn: 1, p: 2, q: 1.5 }, 'linear'], [9, 'Change the first link.', { turn: 0, p: 3, q: 1.5 }], [15, 'Now y turns 3 · 1.5 = 4.5 times.', { turn: 1, p: 3, q: 1.5 }, 'linear']],
    draw: ({ turn, p, q }) => {
      const a = 2.1, b = a / p!, c = b / q!, T = TAU * turn!;
      return [...gear('first', 'input', -2, a, T, 'x'), ...gear('mid', 'slope', -2 + a + b, b, -T * p!, 'u = g(x)'), ...gear('last', 'output', -2 + a + 2 * b + c, c, T * p! * q!, 'y = f(u)')];
    },
    readouts: [[String.raw`\text{turns of } u`, 'slope', (p) => p.turn! * p.p!], [String.raw`\text{turns of } y`, 'output', (p) => p.turn! * p.p! * p.q!], [String.raw`\tfrac{dy}{dx}`, 'output', (p) => p.p! * p.q!]],
  },
  implicit: {
    title: 'A tangent on a tilted ellipse', desc: 'The curve x² − xy + y² = 3 with a movable point and its tangent.',
    view: [-3.6, 3.6, -2.7, 2.7], equal: true,
    params: { s: [String.raw`\text{position}`, 0, 6.28, 0.01, 0.6, 'neutral'] },
    drag: [['P', 'Point on the curve', 'neutral', (p) => E1(p.s!), ([x, y]) => ({ s: (Math.atan2((x - y) / 2, (x + y) / (2 * Math.sqrt(3))) + TAU) % TAU })]],
    frames: [[0, 'A point on the curve and its tangent.', { s: 0.2 }], [4, 'Here the tangent is vertical.', { s: 0.52 }], [8, 'On the other side of the end point the slope changes sign.', { s: 1.2 }], [14, 'All the way around.', { s: 6.28 }, 'linear']],
    draw: ({ s }) => {
      const P = E1(s!), d = [-Math.sqrt(3) * Math.sin(s!) + Math.cos(s!), -Math.sqrt(3) * Math.sin(s!) - Math.cos(s!)] as const, k = 1.5 / Math.hypot(d[0], d[1]);
      return [el.par('curve', 'output', E1, [0, TAU]), el.seg('tangent', 'slope', [P[0] - k * d[0], P[1] - k * d[1]], [P[0] + k * d[0], P[1] + k * d[1]]), el.seg('P.x', 'input', [0, 0], [P[0], 0]), el.seg('P.y', 'output', [P[0], 0], P, { dashed: true }), el.pt('P', 'neutral', P, 'P')];
    },
    readouts: [[String.raw`\tfrac{dy}{dx}`, 'slope', (p) => { const m = slopeE(p.s!); return Math.abs(m) > 200 ? NaN : m; }]],
  },
  logarithmic: {
    title: 'A curve and its logarithm', desc: 'The curve y = x^x and the curve ln y = x ln x, each with its tangent at the same x.',
    view: [-0.4, 3, -1.2, 5],
    params: { x: ['x', 0.05, 2.2, 0.01, 1.5, 'input'] },
    drag: [['x', 'Point on the axis', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [[0, 'Near 0 both curves fall.', { x: 0.15 }], [4, 'Both are lowest at 1/e.', { x: 0.37 }], [7, 'At 1 the height is 1, so both slopes are equal.', { x: 1 }], [11, 'At 2 the height is 4: the amber slope is four times the violet one.', { x: 2 }]],
    draw: ({ x }) => {
      const L = x! * Math.log(x!), y = Math.exp(L), k = Math.log(x!) + 1, T = (y0: number, m: number) => { const w = 0.45 / Math.hypot(1, m / 1.6); return [[x! - w, y0 - m * w], [x! + w, y0 + m * w]] as const; };
      return [
        el.fn('curve', 'output', (s) => (s > 0 ? s ** s : NaN), 'xˣ'), el.fn('log', 'area', (s) => (s > 0 ? s * Math.log(s) : NaN), 'x ln x'), el.seg('link', 'neutral', [x!, L], [x!, y], { dashed: true, opacity: 0.4 }),
        el.seg('curveT', 'slope', ...T(y, y * k)), el.seg('logT', 'slope', ...T(L, k)), el.pt('curve.p', 'output', [x!, y]), el.pt('log.p', 'area', [x!, L]),
      ];
    },
    readouts: [['y', 'output', (p) => p.x! ** p.x!], [String.raw`(\ln y)'`, 'area', (p) => Math.log(p.x!) + 1], ["y'", 'slope', (p) => p.x! ** p.x! * (Math.log(p.x!) + 1)]],
  },
  'inverse-derivatives': {
    title: 'Mirrored slopes', desc: 'A function and its inverse, mirrored in the line y = x, with slope triangles at partner points.',
    view: [-3.4, 4.6, -2.6, 3.4], equal: true,
    params: { a: ['a', -1.8, 2.2, 0.02, 1.4, 'input'] },
    drag: [['P', 'Point on f', 'input', (p) => [p.a!, g(p.a!)], ([x]) => ({ a: x })]],
    frames: [[0, 'A gentle slope on f…', { a: 0 }], [4, '…is a steep slope on the inverse.', { a: 0.1 }], [8, 'A steep slope on f is a gentle one on the inverse.', { a: 2.1 }]],
    draw: ({ a }) => {
      const b = g(a!), m = dg(a!), r = 0.8;
      return [
        el.fn('mirror', 'neutral', 'x', { dashed: true, opacity: 0.4 }), el.fn('f', 'input', g, 'f'), el.fn('inv', 'output', inv, 'inverse'), el.seg('P.run', 'input', [a!, b], [a! + r, b]), el.seg('P.rise', 'output', [a! + r, b], [a! + r, b + m * r]), el.seg('P.t', 'slope', [a!, b], [a! + r, b + m * r]),
        el.seg('Q.rise', 'input', [b, a!], [b, a! + r]), el.seg('Q.run', 'output', [b, a! + r], [b + m * r, a! + r]), el.seg('Q.t', 'slope', [b, a!], [b + m * r, a! + r]), el.pt('P', 'input', [a!, b], '(a, b)'), el.pt('Q', 'output', [b, a!], '(b, a)'),
      ];
    },
    readouts: [["f'(a)", 'input', (p) => dg(p.a!)], [String.raw`(f^{-1})'(b)`, 'output', (p) => 1 / dg(p.a!)]],
  },
  'linear-approximation': {
    title: 'The tangent as a stand-in', desc: 'The curve √x, its tangent at a, and the error after a step dx.',
    view: [-0.8, 10, -0.6, 4.6],
    params: { a: ['a', 0.5, 6, 0.1, 4, 'neutral'], dx: ['dx', 0.1, 4, 0.05, 3, 'input'] },
    drag: [['x', 'Step dx', 'input', (p) => [p.a! + p.dx!, 0], ([x], p) => ({ dx: x - p.a! })]],
    frames: [[0, 'A large step: the tangent is visibly too high.', { a: 1, dx: 4 }], [5, 'Half the step: about a quarter of the error.', { a: 1, dx: 2 }], [9, 'A small step: the error is almost gone.', { a: 1, dx: 0.5 }], [12, 'Where the curve bends less, the tangent stays good for longer.', { a: 5, dx: 4 }]],
    draw: ({ a, dx }) => {
      const y = Math.sqrt(a!), m = 1 / (2 * y), x1 = a! + dx!, t = y + m * dx!, c = Math.sqrt(x1);
      return [el.fn('curve', 'output', (x) => (x >= 0 ? Math.sqrt(x) : NaN), '√x'), el.line('tangent', 'slope', [a!, y], [a! + 1, y + m]), el.seg('dx', 'input', [a!, y], [x1, y], dx! > 0.9 ? 'dx' : undefined), el.seg('dy', 'slope', [x1, y], [x1, t], t - y > 0.5 ? 'dy' : undefined), el.seg('error', 'alert', [x1, c], [x1, t]), el.pt('P', 'neutral', [a!, y], 'a'), el.pt('error.c', 'output', [x1, c]), el.pt('dy.t', 'slope', [x1, t])];
    },
    readouts: [['dy', 'slope', (p) => p.dx! / (2 * Math.sqrt(p.a!))], [String.raw`\text{error}`, 'alert', (p) => Math.sqrt(p.a!) + p.dx! / (2 * Math.sqrt(p.a!)) - Math.sqrt(p.a! + p.dx!)]],
  },
  'related-rates': {
    title: 'Linked changes', desc: 'Three models: a ladder sliding down a wall, a balloon filled at a constant rate, and a conical tank filled at a constant rate.',
    view: [-4.6, 7.4, -0.8, 6.2], equal: true,
    params: { kind: [String.raw`\text{model}`, 1, 3, 1, 1, 'neutral', 'integer'], t: [String.raw`\text{time}`, 0, 1, 0.005, 0, 'input'] },
    frames: [[0, 'Model 1: the foot slides at 1 m/s.', { kind: 1, t: 0 }], [6, 'The top falls faster and faster.', { kind: 1, t: 1 }, 'linear'], [7, 'Model 2: air flows in at a constant rate.', { kind: 2, t: 0 }], [13, 'The radius grows more and more slowly.', { kind: 2, t: 1 }, 'linear'], [14, 'Model 3: water flows into a cone.', { kind: 3, t: 0 }], [20, 'The level rises fast at first, then slowly.', { kind: 3, t: 1 }, 'linear']],
    draw: ({ kind, t }) => {
      const k = Math.round(kind!);
      if (k <= 1) {
        const { x, y, dy } = ladder(t!), len = Math.min(3, -dy);
        return [el.seg('wall', 'neutral', [0, 0], [0, 6]), el.seg('floor', 'neutral', [0, 0], [7, 0]), el.seg('body', 'area', [x, 0], [0, y], '5 m'), el.seg('first', 'input', [0, 0], [x, 0], 'x'), el.seg('second', 'output', [0, 0], [0, y], 'y'), el.vec('first.v', 'input', [x, 0], [x + 1, 0]), el.vec('second.v', 'output', [0, y], [0, y - len])];
      }
      if (k === 2) {
        const { r, dr } = balloon(t!);
        return [el.circle('body', 'area', [1.4, 2.8], r), el.seg('first', 'input', [1.4, 2.8], [1.4 + r, 2.8], r > 1.1 ? 'r' : undefined), el.vec('second', 'output', [1.4 + r, 2.8], [1.4 + r + Math.min(3, 2 * dr), 2.8], 'dr/dt')];
      }
      const { h, dh } = tank(t!), H = 5.4;
      return [el.poly('wall', 'neutral', [[1.4, 0], [1.4 + H / 2, H], [1.4 - H / 2, H]], { filled: false }), el.poly('body', 'area', [[1.4, 0], [1.4 + h / 2, h], [1.4 - h / 2, h]]), el.seg('first', 'input', [1.4, h], [1.4 + h / 2, h], h > 1.6 ? 'r = h/2' : undefined), el.seg('second', 'output', [1.4, 0], [1.4, h], h > 1 ? 'h' : undefined), el.vec('second.v', 'output', [1.4 - h / 2 - 0.4, h], [1.4 - h / 2 - 0.4, h + Math.min(2.4, dh)])];
    },
    readouts: [[String.raw`\text{speed}`, 'output', (p) => { const k = Math.round(p.kind!); return k <= 1 ? ladder(p.t!).dy : k === 2 ? balloon(p.t!).dr : tank(p.t!).dh; }]],
  },
};
