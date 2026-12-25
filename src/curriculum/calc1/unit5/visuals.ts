import { el, type SceneDef, type SceneElement } from '../../authoring';

const slope = (x: number) => 0.5 * x * x - 1, prim = (x: number) => x ** 3 / 6 - x;
const curve = (x: number) => 0.25 * x * x + 0.6, AREA = (0.25 * 27) / 3 + 0.6 * 3;
const RULES = ['left', 'midpoint', 'right'] as const;
const ruleOf = (r: number) => RULES[Math.min(2, Math.max(0, Math.round(r)))]!;
const sum = (n: number, r: number) => { const d = 3 / n, off = [0, 0.5, 1][Math.min(2, Math.max(0, Math.round(r)))]!; let s = 0; for (let i = 0; i < n; i++) s += curve((i + off) * d) * d; return s; };
const wave = (x: number) => 1.6 * Math.cos(x * 0.8), Wave = (x: number) => 2 * Math.sin(x * 0.8), ROOT = Math.PI / 1.6, ROOT2 = 3 * ROOT;
const h = (x: number) => 0.9 + 0.7 * Math.sin(1.3 * x) - 0.12 * x, H = (x: number) => 0.9 * x - (0.7 / 1.3) * (Math.cos(1.3 * x) - 1) - 0.06 * x * x;
const vel = (s: number) => 1.2 * (3 - s), pos = (s: number) => 1.2 * (3 * s - (s * s) / 2);

export const visuals: Record<string, SceneDef> = {
  antiderivatives: {
    title: 'Follow the slopes', desc: 'A field of short dashes with prescribed slopes, and a curve that fits them all. The curve can be shifted.',
    view: [-3.4, 3.4, -3.4, 3.4],
    params: { C: ['C', -2, 2, 0.05, 0, 'input'] },
    drag: [['C', 'Shift the curve', 'input', (p) => [0, p.C!], ([, y]) => ({ C: y })]],
    frames: [[0, 'The curve follows the dashes.', { C: 0 }], [4, 'Shifted up, it still fits.', { C: 1.8 }], [8, 'And shifted down as well.', { C: -1.8 }]],
    draw: ({ C }) => {
      const out: SceneElement[] = [];
      for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const x = i / 2, y = j / 2, m = slope(x), w = 0.16 / Math.hypot(1, m); out.push(el.seg(`field.${i}_${j}`, 'slope', [x - w, y - m * w], [x + w, y + m * w], { opacity: 0.55 })); }
      return [...out, el.fn('base', 'neutral', prim, { dashed: true, opacity: 0.4 }), el.fn('curve', 'output', (x) => prim(x) + C!, 'F + C'), ...(Math.abs(C!) > 0.1 ? [el.vec('shift', 'input', [0, 0], [0, C!], 'C')] : []), el.pt('curve.p', 'output', [0, C!])];
    },
  },
  'riemann-sums': {
    title: 'Riemann refiner', desc: 'The area under a curve, filled with 2 to 200 rectangles. The error is shown as a number.',
    view: [-0.5, 3.6, -0.5, 3.4],
    params: { n: ['n', 2, 200, 1, 4, 'area', 'integer'], rule: [String.raw`\text{left, middle, right}`, 0, 2, 1, 2, 'neutral', 'integer'] },
    frames: [[0, 'Two right-hand rectangles: far too much.', { n: 2, rule: 2 }], [5, 'With 12, the steps are smaller.', { n: 12, rule: 2 }], [10, 'With 200 you can hardly see the error.', { n: 200, rule: 2 }], [12, 'Left rectangles are too small here.', { n: 6, rule: 0 }], [16, 'Middle rectangles are by far the best.', { n: 6, rule: 1 }]],
    draw: ({ n, rule }) => [el.riemann('R', 'area', curve, [0, 3], Math.max(1, Math.round(n!)), ruleOf(rule!)), el.fn('curve', 'output', curve, 'f'), el.txt('name', 'neutral', [0.6, 3], `${['left', 'middle', 'right'][RULES.indexOf(ruleOf(rule!))]!} rule`)],
    readouts: [[String.raw`\text{sum}`, 'area', (p) => sum(Math.max(1, Math.round(p.n!)), p.rule!)], [String.raw`\text{error}`, 'alert', (p) => sum(Math.max(1, Math.round(p.n!)), p.rule!) - AREA]],
  },
  'definite-integral': {
    title: 'Area with a sign', desc: 'A wave with a movable right end. Area above the axis is violet, area below is coral.',
    view: [-0.6, 6.6, -2.2, 2.2],
    params: { b: ['b', 0.05, 6, 0.05, 2, 'input'] },
    drag: [['b', 'Right end', 'input', (p) => [p.b!, 0], ([x]) => ({ b: x })]],
    frames: [[0, 'Above the axis: the value grows.', { b: 0.3 }], [4, 'Largest value at the zero of f.', { b: ROOT }], [8, 'Below the axis: the value falls.', { b: 2 * ROOT }], [12, 'Here the value is lowest.', { b: 5.89 }]],
    draw: ({ b }) => [
      el.area('plus.1', 'area', wave, '0', [0, Math.min(b!, ROOT)]), ...(b! > ROOT ? [el.area('minus', 'alert', '0', wave, [ROOT, Math.min(b!, ROOT2)])] : []), ...(b! > ROOT2 ? [el.area('plus.2', 'area', wave, '0', [ROOT2, b!])] : []),
      el.fn('curve', 'output', wave, 'f'), el.pt('b', 'input', [b!, 0], 'b'), el.seg('b.h', 'input', [b!, 0], [b!, wave(b!)]),
    ],
    readouts: [[String.raw`\int_0^b f\,dx`, 'area', (p) => Wave(p.b!)], [String.raw`\text{total area}`, 'neutral', (p) => (p.b! <= ROOT ? Wave(p.b!) : p.b! <= ROOT2 ? 4 - Wave(p.b!) : 8 + Wave(p.b!))]],
  },
  ftc: {
    title: 'The area as a function', desc: 'Upper graph: the area under a curve up to a movable end. Lower graph: the size of that area.',
    view: [-0.8, 5.4, -5, 2.4], plane: 'none',
    params: { x: ['x', 0.05, 4.6, 0.02, 1.5, 'input'] },
    drag: [['x', 'Right end', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [[0, 'Little area so far.', { x: 0.2 }], [4, 'High curve: the lower graph is steep.', { x: 1.2 }], [8, 'Low curve: the lower graph is almost flat.', { x: 3.4 }], [12, 'The curve rises, and so does the slope below.', { x: 4.6 }]],
    draw: ({ x }) => {
      const D = -4.5, k = 0.9, y = D + k * H(x!), m = k * h(x!), w = 0.7 / Math.hypot(1, m);
      return [
        el.seg('axis.t', 'neutral', [0, 0], [5, 0], { opacity: 0.5 }), el.seg('axis.b', 'neutral', [0, D], [5, D], { opacity: 0.5 }), el.txt('axis.tl', 'neutral', [-0.45, 1], 'f'), el.txt('axis.bl', 'neutral', [-0.45, D + 0.9], 'A'),
        el.area('area', 'area', h, '0', [0, x!]), el.par('curve', 'output', (s) => [s, h(s)], [0, 5]), el.seg('height', 'output', [x!, 0], [x!, h(x!)]), el.pt('height.p', 'output', [x!, h(x!)]),
        el.par('acc.rest', 'neutral', (s) => [s, D + k * H(s)], [0, 5], { dashed: true, opacity: 0.35 }), el.par('acc', 'area', (s) => [s, D + k * H(s)], [0, x!]), el.seg('link', 'input', [x!, 0], [x!, y], { dashed: true, opacity: 0.5 }), el.seg('acc.t', 'slope', [x! - w, y - m * w], [x! + w, y + m * w]), el.pt('acc.p', 'area', [x!, y]),
      ];
    },
    readouts: [[String.raw`A(x)`, 'area', (p) => H(p.x!)], [String.raw`A'(x) = f(x)`, 'slope', (p) => h(p.x!)]],
  },
  'net-change': {
    title: 'There and back', desc: 'Upper graph: velocity over time with its area. Below: a car on a straight road.',
    view: [-0.8, 7.2, -5.6, 4.4], plane: 'none',
    params: { T: ['T', 0.05, 6, 0.05, 2, 'input'] },
    drag: [['T', 'Time', 'input', (p) => [p.T!, 0], ([x]) => ({ T: x })]],
    frames: [[0, 'The car drives forward.', { T: 0.2 }], [5, 'At the zero of the velocity it stops and turns.', { T: 3 }], [10, 'Now it drives back. At 6 it is home again.', { T: 6 }]],
    draw: ({ T }) => {
      const Y = -4.6, s = pos(T!);
      return [
        el.seg('axis', 'neutral', [0, 0], [6.6, 0], { opacity: 0.5 }), el.txt('axis.v', 'neutral', [-0.4, 3.6], 'v'), el.txt('axis.t', 'neutral', [6.9, 0], 't'), el.area('plus', 'area', vel, '0', [0, Math.min(T!, 3)]), ...(T! > 3 ? [el.area('minus', 'alert', '0', vel, [3, T!])] : []), el.par('v', 'output', (u) => [u, vel(u)], [0, 6]), el.pt('v.p', 'output', [T!, vel(T!)]),
        el.seg('road', 'neutral', [0, Y], [6.4, Y]), el.pt('road.0', 'neutral', [0, Y], 'start'), el.seg('car.path', 'area', [0, Y], [s, Y]), ...(T! > 3 ? [el.seg('minus.path', 'alert', [s, Y + 0.25], [5.4, Y + 0.25])] : []), el.pt('car', 'input', [s, Y], 'car'),
      ];
    },
    readouts: [[String.raw`\text{displacement}`, 'area', (p) => pos(p.T!)], [String.raw`\text{distance}`, 'neutral', (p) => (p.T! <= 3 ? pos(p.T!) : 10.8 - pos(p.T!))]],
  },
  substitution: {
    title: 'Stretching the axis', desc: 'Left: the integrand 2x·f(x²) over x. Right: f(u) over u = x². The marked strips have the same area.',
    view: [-0.6, 7.4, -1, 3], plane: 'none',
    params: { k: [String.raw`\text{strip}`, 1, 6, 1, 3, 'neutral', 'integer'] },
    frames: [[0, 'Near 0 the strip on the right is thin and tall.', { k: 1 }], [5, 'In the middle, both look alike.', { k: 3 }], [10, 'On the right end it is wide and low. The area is the same.', { k: 6 }]],
    draw: ({ k }) => {
      // f(u) = 1.6/(1+u/2), u = x², x ∈ [0, 1.8]; both graphs are scaled equally.
      const N = 6, B = 1.8, f = (u: number) => 1.6 / (1 + u / 2), O = 3, i = Math.min(N, Math.max(1, Math.round(k!))), a = ((i - 1) * B) / N, b = (i * B) / N, L = (x: number) => 2 * x * f(x * x);
      const out: SceneElement[] = [el.seg('axis.l', 'neutral', [0, 0], [2.3, 0]), el.seg('axis.r', 'neutral', [O, 0], [O + 3.9, 0]), el.txt('axis.x', 'neutral', [2.5, -0.1], 'x'), el.txt('axis.u', 'neutral', [O + 4.1, -0.1], 'u')];
      for (let j = 1; j < N; j++) { const x = (j * B) / N; out.push(el.seg(`left.${j}`, 'neutral', [x, 0], [x, L(x)], { opacity: 0.3 }), el.seg(`right.${j}`, 'neutral', [O + x * x, 0], [O + x * x, f(x * x)], { opacity: 0.3 })); }
      return [...out, el.area('left.s', 'area', L, '0', [a, b]), el.area('right.s', 'area', (x) => f(x - O), '0', [O + a * a, O + b * b]), el.par('left', 'output', (x) => [x, L(x)], [0, B]), el.par('right', 'output', (u) => [O + u, f(u)], [0, B * B]), el.txt('left.t', 'output', [1.1, 2.5], 'f(x²) · 2x'), el.txt('right.t', 'output', [O + 1.8, 2.5], 'f(u)')];
    },
    readouts: [[String.raw`\text{left strip}`, 'area', (p) => { const i = Math.round(p.k!), F = (u: number) => 3.2 * Math.log(1 + u / 2); return F((0.3 * i) ** 2) - F((0.3 * (i - 1)) ** 2); }], [String.raw`\text{right strip}`, 'area', (p) => { const i = Math.round(p.k!), a = (0.3 * (i - 1)) ** 2, b = (0.3 * i) ** 2; let s = 0; for (let j = 0; j < 200; j++) s += (1.6 / (1 + (a + ((b - a) * (j + 0.5)) / 200) / 2)) * ((b - a) / 200); return s; }]],
  },
};
