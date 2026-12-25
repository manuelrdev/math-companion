import { el, type SceneDef } from '../../authoring';

const f = (x: number) => x ** 3 / 6 - x, df = (x: number) => x * x / 2 - 1;
const TOP = 3, LOW = -3.4;
/** Three curves through the origin, seen through a magnifier: Z·f(X/Z). */
const SHAPES = [(x: number) => 0.6 * x + 0.5 * x * x, (x: number) => Math.abs(x) + 0.25 * x * x, (x: number) => Math.sqrt(Math.abs(x))];
const shape = (k: number) => SHAPES[Math.min(2, Math.max(0, Math.round(k) - 1))]!;

export const visuals: Record<string, SceneDef> = {
  definition: {
    title: 'Secant to tangent', desc: 'Upper graph: a curve with a secant and a tangent. Lower graph: the slope of the tangent, plotted point by point.',
    view: [-5.4, 5.4, -5.2, 5.4], plane: 'none', equal: true,
    params: { a: ['a', -3, 3, 0.05, -2, 'neutral'], h: ['h', 0.05, 2.5, 0.05, 2, 'input'] },
    drag: [['a', 'Point a', 'neutral', (p) => [p.a!, TOP + f(p.a!)], ([x]) => ({ a: x })]],
    frames: [[0, 'Two points on the curve and the line through them.', { a: -2, h: 2 }], [5, 'Bring the second point closer.', { a: -2, h: 0.05 }], [6, 'The slope of the tangent becomes a height below.', { a: -3, h: 0.05 }], [12, 'Slide along the curve: the derivative draws itself.', { a: 3, h: 0.05 }, 'linear']],
    draw: ({ a, h }) => {
      const m = df(a!), s = (f(a! + h!) - f(a!)) / h!, L = (x: number, k: number) => [x, TOP + f(a!) + k * (x - a!)] as const, w = 1.8 / Math.hypot(1, m), up = LOW + m;
      return [
        el.seg('axis.t', 'neutral', [-3.2, TOP], [3.8, TOP], { opacity: 0.4 }), el.seg('axis.b', 'neutral', [-3.2, LOW], [3.8, LOW], { opacity: 0.4 }), el.txt('axis.f', 'neutral', [-3.9, TOP], 'f'), el.txt('axis.d', 'neutral', [-3.9, LOW], 'f′'),
        el.par('curve', 'output', (x) => [x, TOP + f(x)], [-3.2, 3.4]), el.seg('secant', 'area', L(a! - 0.7, s), L(a! + h! + 0.7, s)), el.seg('tangent', 'slope', L(a! - w, m), L(a! + w, m)),
        el.seg('h', 'input', [a!, TOP + f(a!)], [a! + h!, TOP + f(a!)], h! > 0.7 ? 'h' : undefined), el.seg('rise', 'output', [a! + h!, TOP + f(a!)], [a! + h!, TOP + f(a! + h!)]), el.pt('P', 'neutral', [a!, TOP + f(a!)]), el.pt('secant.Q', 'area', [a! + h!, TOP + f(a! + h!)]),
        el.seg('link', 'neutral', [a!, TOP + f(a!)], [a!, up], { dashed: true, opacity: 0.4 }), el.par('slope', 'slope', (x) => [x, LOW + df(x)], [-3, Math.max(a!, -2.999)]), el.seg('slope.v', 'slope', [a!, LOW], [a!, up]), el.pt('slope.p', 'slope', [a!, up]),
      ];
    },
    readouts: [[String.raw`\text{secant slope}`, 'area', (p) => (f(p.a! + p.h!) - f(p.a!)) / p.h!], [String.raw`f'(a)`, 'slope', (p) => df(p.a!)]],
  },
  differentiability: {
    title: 'Under the microscope', desc: 'A curve near one point, magnified up to 1000 times. Choose a smooth curve, a corner, or a cusp.',
    view: [-3, 3, -1.9, 2.6], equal: true,
    params: { kind: [String.raw`\text{curve}`, 1, 3, 1, 1, 'neutral', 'integer'], z: [String.raw`\text{zoom } 10^z`, 0, 3, 0.01, 0, 'input'] },
    frames: [[0, 'Curve 1: a smooth curve.', { kind: 1, z: 0 }], [5, '1000 times larger: a straight line.', { kind: 1, z: 3 }], [6, 'Curve 2: a corner.', { kind: 2, z: 0 }], [11, 'It keeps two different slopes at every zoom.', { kind: 2, z: 3 }], [12, 'Curve 3: a cusp.', { kind: 3, z: 0 }], [17, 'It closes up into a vertical needle.', { kind: 3, z: 2 }]],
    draw: ({ kind, z }) => {
      const g = shape(kind!), Z = 10 ** z!, q = 1 / Z, sr = g(q) / q, sl = -g(-q) / q, cut = (s: number, side: number) => { const w = Math.min(1.6, 2.4 / Math.max(0.01, Math.abs(s))); return [side * w, side * w * s] as const; };
      return [el.fn('curve', 'output', (x) => Z * g(x / Z), 'f'), el.seg('left', 'input', [0, 0], cut(sl, -1)), el.seg('right', 'area', [0, 0], cut(sr, 1)), el.pt('P', 'neutral', [0, 0]), el.txt('scale', 'neutral', [-2.2, 2.2], `× ${Math.round(Z)}`)];
    },
    readouts: [[String.raw`\text{left slope}`, 'input', (p) => { const q = 10 ** -p.z!; return -shape(p.kind!)(-q) / q; }], [String.raw`\text{right slope}`, 'area', (p) => { const q = 10 ** -p.z!; return shape(p.kind!)(q) / q; }]],
  },
  'power-rule': {
    title: 'Slopes of powers', desc: 'The curve y = x^n with a movable tangent.',
    view: [-3, 3, -4, 5],
    params: { n: ['n', 1, 5, 1, 2, 'input', 'integer'], a: ['a', -1.6, 1.6, 0.02, 1, 'neutral'] },
    drag: [['a', 'Point a', 'neutral', (p) => [p.a!, p.a! ** Math.round(p.n!)], ([x]) => ({ a: x })]],
    frames: [[0, 'x²: at 1 the slope is 2.', { n: 2, a: 1 }], [4, 'At −1.5 it is −3.', { n: 2, a: -1.5 }], [5, 'x³ at 1: slope 3.', { n: 3, a: 1 }], [9, 'On the left the slope of x³ is positive again.', { n: 3, a: -1.2 }], [10, 'x⁴ at 1: slope 4.', { n: 4, a: 1 }]],
    draw: ({ n, a }) => {
      const k = Math.round(n!), m = k * a! ** (k - 1), y = a! ** k;
      return [el.fn('curve', 'input', (x) => x ** k, `x${['', '', '²', '³', '⁴', '⁵'][k]}`), el.line('tangent', 'slope', [a!, y], [a! + 1, y + m]), el.seg('tri.run', 'neutral', [a!, y], [a! + 0.5, y], { dashed: true }), el.seg('tri.rise', 'slope', [a! + 0.5, y], [a! + 0.5, y + m / 2]), el.pt('P', 'neutral', [a!, y])];
    },
    readouts: [[String.raw`na^{n-1}`, 'slope', (p) => { const k = Math.round(p.n!); return k * p.a! ** (k - 1); }]],
  },
  'product-quotient': {
    title: 'A growing rectangle', desc: 'A rectangle with sides u and v. Both sides grow, which adds two strips and a small corner.',
    view: [-0.8, 6.6, -0.8, 4.6], equal: true,
    params: { h: ['h', 0.02, 1.2, 0.01, 1, 'neutral'], r: [String.raw`v'`, 0.2, 1.4, 0.1, 1, 'slope'] },
    frames: [[0, 'Both sides grow.', { h: 1, r: 1 }], [5, 'Half the change: half the strips, but a quarter of the corner.', { h: 0.5, r: 1 }], [10, 'In the limit only the strips count.', { h: 0.05, r: 1 }], [13, 'If v grows faster, the upper strip is thicker.', { h: 0.6, r: 1.4 }]],
    draw: ({ h, r }) => {
      const u = 4, v = 2.4, du = h!, dv = r! * h!;
      return [el.rect('base', 'area', 0, 0, u, v, 'uv'), el.rect('strip1', 'output', u, 0, du, v, du > 0.55 ? 'v Δu' : undefined), el.rect('strip2', 'slope', 0, v, u, dv, dv > 0.3 ? 'u Δv' : undefined), el.rect('corner', 'alert', u, v, du, dv), el.txt('u', 'neutral', [2, -0.35], 'u'), el.txt('v', 'neutral', [-0.35, 1.2], 'v')];
    },
    readouts: [[String.raw`\text{strips} / h`, 'slope', (p) => 2.4 + 4 * p.r!], [String.raw`\text{corner} / h`, 'alert', (p) => p.r! * p.h!]],
  },
  'trig-derivatives': {
    title: 'The slope of a wave', desc: 'The sine wave with a moving tangent. The slope of the tangent is plotted as a second curve.',
    view: [-0.6, 6.9, -2, 2], equal: true,
    params: { x: ['x', 0, 6.28, 0.01, 1, 'input'] },
    drag: [['x', 'Move along the wave', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [[0, 'At 0 the sine rises with slope 1.', { x: 0 }], [3, 'At the top the slope is 0.', { x: Math.PI / 2 }], [6, 'At π it falls with slope −1.', { x: Math.PI }], [12, 'The slopes trace the cosine.', { x: 6.28 }, 'linear']],
    draw: ({ x }) => {
      const m = Math.cos(x!), y = Math.sin(x!), w = 0.9 / Math.hypot(1, m);
      return [el.fn('sin', 'output', 'sin(x)', 'sin x'), el.seg('tangent', 'slope', [x! - w, y - m * w], [x! + w, y + m * w]), el.pt('sin.p', 'output', [x!, y]), el.par('cos', 'slope', (s) => [s, Math.cos(s)], [0, Math.max(x!, 0.001)], { dashed: true }), el.seg('link', 'neutral', [x!, y], [x!, m], { dashed: true, opacity: 0.4 }), el.pt('cos.p', 'slope', [x!, m], 'slope')];
    },
    readouts: [[String.raw`\text{slope}`, 'slope', (p) => Math.cos(p.x!)]],
  },
  'exp-log-derivatives': {
    title: 'Which base is its own slope?', desc: 'The curve b^x and the curve of its slopes, for an adjustable base b.',
    view: [-2.6, 3.4, -0.7, 6.2],
    params: { b: ['b', 1.3, 4, 0.01, 2, 'output'], x: ['x', -2, 1.4, 0.02, 1, 'input'] },
    drag: [['x', 'Point on the axis', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [[0, 'b = 2: the slope lies below the curve.', { b: 2, x: 1 }], [4, 'b = 3.5: the slope lies above it.', { b: 3.5, x: 1 }], [8, 'In between, at e, the curves coincide.', { b: 2.72, x: 1 }], [11, 'There, slope and height agree at every point.', { b: 2.72, x: -1 }]],
    draw: ({ b, x }) => {
      const L = Math.log(b!), y = b! ** x!, m = L * y, w = 1.1 / Math.hypot(1, m);
      return [el.fn('curve', 'output', (s) => b! ** s, 'bˣ'), el.fn('slope', 'slope', (s) => L * b! ** s, { label: 'slope', dashed: true }), el.seg('tangent', 'slope', [x! - w, y - m * w], [x! + w, y + m * w]), el.seg('height', 'neutral', [x!, 0], [x!, y], { dashed: true, opacity: 0.5 }), el.pt('curve.p', 'output', [x!, y]), el.pt('slope.p', 'slope', [x!, m])];
    },
    readouts: [[String.raw`\text{height}`, 'output', (p) => p.b! ** p.x!], [String.raw`\text{slope}`, 'slope', (p) => Math.log(p.b!) * p.b! ** p.x!], [String.raw`\ln b`, 'neutral', (p) => Math.log(p.b!)]],
  },
};
