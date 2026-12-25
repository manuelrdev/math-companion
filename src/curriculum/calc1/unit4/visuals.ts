import { el, type SceneDef, type SceneElement } from '../../authoring';

const f0 = (x: number) => x ** 3 / 3 - x + 0.4, CRIT = [-1, 1];
const mv = (x: number) => x ** 3 / 4 - x / 2 + 0.6, dmv = (x: number) => (3 * x * x) / 4 - 0.5, A = -2, B = 2.4, SEC = (mv(B) - mv(A)) / (B - A);
const g = (x: number) => (x ** 3 / 3 - x * x / 2 - 2 * x) * 0.55, dg = (x: number) => (x * x - x - 2) * 0.55;
const box = (x: number) => x * (12 - 2 * x) ** 2;
const EPS = 1e-6;

/** Newton's method on x³ − 2x + 2, which has one root and a famous loop. */
const cubic = (x: number) => x ** 3 - 2 * x + 2, cubicSlope = (x: number) => 3 * x * x - 2;
const newtonFrom = (x0: number, n: number) => { const xs = [x0]; for (let i = 0; i < n; i++) { const x = xs[i]!, m = cubicSlope(x); if (Math.abs(m) < 1e-6) break; xs.push(Math.round((x - cubic(x) / m) * 1e9) / 1e9); } return xs; };
const hops = (n: number) => Math.floor(n + 1e-6);

export const visuals: Record<string, SceneDef> = {
  'extreme-values': {
    title: 'Where can the extremes hide?', desc: 'A curve on an interval with movable ends. The highest and lowest point on the interval are marked.',
    view: [-3.2, 3.2, -3, 4.6],
    params: { a: ['a', -2.8, -0.2, 0.05, -2.6, 'input'], b: ['b', 0.2, 2.8, 0.05, 2.4, 'input'] },
    drag: [['a', 'Left end', 'input', (p) => [p.a!, 0], ([x]) => ({ a: x })], ['b', 'Right end', 'input', (p) => [p.b!, 0], ([x]) => ({ b: x })]],
    frames: [[0, 'A long interval: both extremes are at the ends.', { a: -2.6, b: 2.4 }], [5, 'Shorter: now they are at the level tangents.', { a: -1.7, b: 1.5 }], [10, 'Shorter still: back at the ends.', { a: -0.5, b: 0.6 }]],
    draw: ({ a, b }) => {
      const c = [a!, b!, ...CRIT.filter((x) => x > a! && x < b!)], hi = c.reduce((m, x) => (f0(x) > f0(m) + EPS ? x : m)), lo = c.reduce((m, x) => (f0(x) < f0(m) - EPS ? x : m));
      return [
        el.fn('full', 'neutral', f0, { opacity: 0.25 }), el.par('curve', 'output', (x) => [x, f0(x)], [a!, b!]), el.band('ends.i', 'input', 'x', [a!, b!]), ...CRIT.filter((x) => x > a! && x < b!).map((x, i) => el.seg(`crit.${i}`, 'slope', [x - 0.45, f0(x)], [x + 0.45, f0(x)])),
        el.pt('ends.a', 'input', [a!, f0(a!)]), el.pt('ends.b', 'input', [b!, f0(b!)]), el.pt('max', 'area', [hi, f0(hi)], 'max'), el.pt('min', 'alert', [lo, f0(lo)], 'min'),
      ];
    },
    readouts: [[String.raw`\text{max}`, 'area', (p) => Math.max(f0(p.a!), f0(p.b!), ...CRIT.filter((x) => x > p.a! && x < p.b!).map(f0))], [String.raw`\text{min}`, 'alert', (p) => Math.min(f0(p.a!), f0(p.b!), ...CRIT.filter((x) => x > p.a! && x < p.b!).map(f0))]],
  },
  'mean-value': {
    title: 'The parallel tangent', desc: 'A curve with the line through its ends and a movable tangent. The two are parallel at two places.',
    view: [-3, 3.4, -1.6, 4],
    params: { c: ['c', -1.98, 2.38, 0.01, -1.5, 'slope'] },
    drag: [['c', 'Point c', 'slope', (p) => [p.c!, mv(p.c!)], ([x]) => ({ c: x })]],
    frames: [[0, 'The tangent is too steep.', { c: -1.9 }], [4, 'Parallel!', { c: -Math.sqrt((SEC + 0.5) / 0.75) }], [8, 'Now it falls.', { c: 0 }], [12, 'Parallel again.', { c: Math.sqrt((SEC + 0.5) / 0.75) }], [15, 'Too steep once more.', { c: 2.3 }]],
    draw: ({ c }) => {
      const m = dmv(c!), y = mv(c!), hit = Math.abs(m - SEC) < 0.03, w = 1.1 / Math.hypot(1, m), L = mv(A) + SEC * (c! - A);
      return [el.fn('curve', 'output', mv, 'f'), el.seg('secant', 'area', [A, mv(A)], [B, mv(B)]), el.pt('secant.a', 'area', [A, mv(A)], 'a'), el.pt('secant.b', 'area', [B, mv(B)], 'b'), el.seg('gap', 'neutral', [c!, L], [c!, y], { dashed: true, opacity: 0.6 }), el.seg('tangent', 'slope', [c! - w, y - m * w], [c! + w, y + m * w]), el.pt('tangent.p', 'slope', [c!, y], 'c'), ...(hit ? [el.txt('hit', 'slope', [-1.9, 3.5], 'parallel')] : [])];
    },
    readouts: [["f'(c)", 'slope', (p) => dmv(p.c!)], [String.raw`\\text{average slope}`, 'area', () => SEC]],
  },
  'first-derivative': {
    title: 'Sign scanner', desc: 'Upper graph: a function. Lower graph: its derivative. A vertical scanner line marks the same x in both.',
    view: [-4, 4.8, -5.4, 4.4], plane: 'none',
    params: { x: ['x', -1.9, 2.9, 0.02, -1.8, 'input'] },
    drag: [['x', 'Scanner', 'input', (p) => [p.x!, -3.2], ([x]) => ({ x })]],
    frames: [[0, 'Derivative above its axis: the function climbs.', { x: -1.9 }], [4, 'Zero, from plus to minus: a peak.', { x: -1 }], [7, 'Below: the function falls.', { x: 0.5 }], [10, 'Zero, from minus to plus: a valley.', { x: 2 }], [14, 'Climbing again.', { x: 2.9 }]],
    draw: ({ x }) => {
      const T = 2, D = -3.2, m = dg(x!), w = 0.8 / Math.hypot(1, m), y = T + g(x!), up = (s: number) => D + dg(s);
      const cue = Math.abs(m) < 0.03 ? 'neutral' : m > 0 ? 'slope' : 'alert';
      return [
        el.seg('axis.d', 'neutral', [-3, D], [4, D], { opacity: 0.5 }), el.txt('axis.fl', 'neutral', [-3.6, T], 'f'), el.txt('axis.dl', 'neutral', [-3.6, D], 'f′'),
        el.par('up.1', 'slope', (s) => [s, T + g(s)], [-2.4, -1]), el.par('down', 'alert', (s) => [s, T + g(s)], [-1, 2]), el.par('up.2', 'slope', (s) => [s, T + g(s)], [2, 3.4]),
        el.par('up.d1', 'slope', (s) => [s, up(s)], [-1.9, -1]), el.par('down.d', 'alert', (s) => [s, up(s)], [-1, 2]), el.par('up.d2', 'slope', (s) => [s, up(s)], [2, 2.9]),
        el.seg('laser', 'input', [x!, -5], [x!, 4], { dashed: true }), el.seg('laser.t', cue, [x! - w, y - m * w], [x! + w, y + m * w]), el.pt('laser.p', cue, [x!, y]), el.pt('laser.q', cue, [x!, up(x!)]),
      ];
    },
    readouts: [["f'(x)", 'slope', (p) => dg(p.x!)]],
  },
  concavity: {
    title: 'Three graphs, one scanner', desc: 'The graphs of f, f′ and f″ stacked on top of each other, with one vertical scanner line.',
    view: [-3, 3.2, -6.6, 5.2], plane: 'none',
    params: { x: ['x', -2, 2, 0.02, -1, 'input'] },
    drag: [['x', 'Scanner', 'input', (p) => [p.x!, -5], ([x]) => ({ x })]],
    frames: [[0, 'f bends down: f′ falls, f″ is negative.', { x: -1.8 }], [4, 'Level tangent on a hill: a maximum.', { x: -1 }], [8, 'Inflection: f′ is lowest, f″ is zero.', { x: 0 }], [12, 'Level tangent in a bowl: a minimum.', { x: 1 }], [16, 'f bends up: f′ rises, f″ is positive.', { x: 1.8 }]],
    draw: ({ x }) => {
      const k = 0.7, R = [3.2, -0.9, -5] as const, F = (s: number) => R[0] + k * (s ** 3 / 3 - s), D = (s: number) => R[1] + k * (s * s - 1), S = (s: number) => R[2] + k * 0.8 * s, m = k * (x! * x! - 1), w = 0.7 / Math.hypot(1, m), up = x! > 0.01 ? 'area' : x! < -0.01 ? 'alert' : 'neutral';
      return [
        ...R.map((y, i) => el.seg(`axis.${i}`, 'neutral', [-2.3, y], [2.3, y], { opacity: 0.35 })), el.txt('axis.f', 'neutral', [-2.7, R[0]], 'f'), el.txt('axis.f1', 'neutral', [-2.7, R[1]], 'f′'), el.txt('axis.f2', 'neutral', [-2.7, R[2]], 'f″'),
        el.par('f', 'output', (s) => [s, F(s)], [-2.2, 2.2]), el.par('f1', 'slope', (s) => [s, D(s)], [-2, 2]), el.par('f2', 'area', (s) => [s, S(s)], [-2.2, 2.2]),
        el.seg('laser', 'input', [x!, -6.4], [x!, 4.9], { dashed: true }), el.seg('tangent', 'slope', [x! - w, F(x!) - m * w], [x! + w, F(x!) + m * w]), el.pt('f.p', 'output', [x!, F(x!)]), el.pt('f1.p', 'slope', [x!, D(x!)]), el.pt('f2.p', up, [x!, S(x!)]), el.seg('bend', up, [x!, R[2]], [x!, S(x!)]),
      ];
    },
    readouts: [["f'", 'slope', (p) => p.x! ** 2 - 1], ["f''", 'area', (p) => 2 * p.x!]],
  },
  lhopital: {
    title: 'Two zeros under a microscope', desc: 'The functions f(x) = e^(1.5x) − 1 and g(x) = sin x have a common zero at 0. Zooming in turns both into straight lines.',
    view: [-3, 3, -2.8, 2.8],
    params: { z: [String.raw`\\text{zoom } 10^z`, 0, 2, 0.01, 0, 'neutral'], x: ['x', 0.3, 1.8, 0.05, 1.6, 'input'] },
    frames: [[0, 'Numerator and denominator both pass through 0.', { z: 0, x: 1.6 }], [6, 'Closer in, both are almost lines.', { z: 1, x: 1.6 }], [10, 'The ratio of the heights settles at 3 : 2.', { z: 2, x: 1.6 }]],
    draw: ({ z, x }) => {
      const Z = 10 ** z!, f = (s: number) => Z * (Math.exp((1.5 * s) / Z) - 1), h = (s: number) => Z * Math.sin(s / Z), a = f(x!), b = h(x!);
      return [el.fn('f', 'output', f, 'f'), el.fn('g', 'input', h, 'g'), el.seg('ratio.f', 'output', [x!, 0], [x!, Math.min(a, 2.8)], { dashed: true }), el.seg('ratio.g', 'input', [x! + 0.08, 0], [x! + 0.08, b]), ...(a < 2.8 ? [el.pt('ratio.fp', 'output', [x!, a])] : []), el.pt('ratio.gp', 'input', [x!, b]), el.txt('scale', 'neutral', [-2.3, 2.3], `× ${Math.round(Z)}`)];
    },
    readouts: [[String.raw`\\tfrac{f(x)}{g(x)}`, 'slope', (p) => { const s = p.x! / 10 ** p.z!; return (Math.exp(1.5 * s) - 1) / Math.sin(s); }]],
  },
  'curve-sketching': {
    title: 'One family, many shapes', desc: 'The curves (x² + c)/(x² + 1), with zeros, asymptote, turning point and inflection points marked.',
    view: [-5, 5, -3.2, 5.2],
    params: { c: ['c', -3, 5, 0.1, -2, 'input'] },
    frames: [[0, 'c < 0: two zeros and a valley.', { c: -2.5 }], [5, 'c = 0: the zeros merge.', { c: 0 }], [8, 'c = 1: numerator equals denominator, a flat line.', { c: 1 }], [12, 'c > 1: the valley has become a hill.', { c: 4.5 }]],
    draw: ({ c }) => {
      const f = (x: number) => (x * x + c!) / (x * x + 1), i = 1 / Math.sqrt(3), z = c! <= 0 ? Math.sqrt(-c!) : -1, flat = Math.abs(c! - 1) < 0.02;
      return [
        el.asym('asym', 'y', 1, 'y = 1'), el.fn('curve', 'output', f, 'f'), ...(z >= 0 ? (z < 0.02 ? [0] : [-z, z]).map((x, k) => el.pt(`zeros.${k}`, 'input', [x, 0])) : []),
        ...(flat ? [] : [el.pt('turn', 'slope', [0, c!], c! > 1 ? 'max' : 'min'), el.seg('turn.t', 'slope', [-0.7, c!], [0.7, c!]), el.pt('bend.1', 'area', [-i, f(i)]), el.pt('bend.2', 'area', [i, f(i)])]),
      ];
    },
    readouts: [['f(0)', 'slope', (p) => p.c!], [String.raw`\\text{zeros at } \\pm`, 'input', (p) => (p.c! <= 0 ? Math.sqrt(-p.c!) : NaN)]],
  },
  optimization: {
    title: 'The best box', desc: 'A square sheet with corners cut away, the box folded from it, and the graph of its volume.',
    view: [-1, 27.4, -1.6, 20.4], plane: 'none', equal: true,
    params: { x: ['x', 0.1, 5.9, 0.05, 1, 'input'] },
    frames: [[0, 'Tiny cuts: a flat tray.', { x: 0.3 }], [5, 'The volume grows…', { x: 1.2 }], [9, '…up to a cut of 2.', { x: 2 }], [14, 'After that the box gets too narrow.', { x: 5 }]],
    draw: ({ x }) => {
      const s = x!, w = 12 - 2 * s, K = 0.055, X = (u: number) => 15 + 1.9 * u, d = 0.38, ox = 15, oy = 10.2, r = w * 0.62, hh = s * 0.8;
      const corner = (id: string, a: number, b: number) => el.rect(`cut.${id}`, 'alert', a, b, s, s);
      const p = [[ox, oy], [ox + r, oy], [ox + r + r * d, oy + r * d], [ox + r * d, oy + r * d]] as const, up = (q: readonly [number, number]) => [q[0], q[1] + hh] as const;
      return [
        el.poly('sheet', 'neutral', [[0, 0], [12, 0], [12, 12], [0, 12]], { filled: false }), corner('a', 0, 0), corner('b', 12 - s, 0), corner('c', 0, 12 - s), corner('d', 12 - s, 12 - s), el.rect('sheet.base', 'area', s, s, w, w), el.seg('cut.x', 'input', [0, -0.6], [s, -0.6], s > 1.4 ? 'x' : undefined), el.txt('sheet.l', 'neutral', [6, 13], '12 cm'),
        el.poly('box.base', 'area', p.map((q) => [q[0], q[1]] as [number, number])), el.poly('box.front', 'area', [p[0], p[1], up(p[1]), up(p[0])].map((q) => [q[0], q[1]] as [number, number])), el.poly('box.side', 'area', [p[1], p[2], up(p[2]), up(p[1])].map((q) => [q[0], q[1]] as [number, number])), el.poly('box.rim', 'neutral', [up(p[0]), up(p[1]), up(p[2]), up(p[3])].map((q) => [q[0], q[1]] as [number, number]), { filled: false }),
        el.seg('graph.ax', 'neutral', [15, 0], [27, 0]), el.seg('graph.ay', 'neutral', [15, 0], [15, 8]), el.par('graph', 'output', (u) => [X(u), K * box(u)], [0, 6]), el.pt('graph.p', 'output', [X(s), K * box(s)]), el.seg('graph.d', 'output', [X(s), 0], [X(s), K * box(s)], { dashed: true }), el.txt('graph.l', 'output', [25, 6.6], 'V(x)'),
      ];
    },
    readouts: [['V', 'area', (p) => box(p.x!)], ["V'", 'slope', (p) => (12 - 2 * p.x!) * (12 - 6 * p.x!)]],
  },
  newton: {
    title: 'Tangent hops', desc: 'A cubic curve with one root. From a movable starting guess, hops lead to the curve and along the tangent line back to the axis.',
    view: [-3.2, 3.2, -8, 9],
    params: { n: [String.raw`\text{hops}`, 0, 6, 1, 1, 'slope', 'integer'], x0: ['x_0', -3, 2.5, 0.05, -2.4, 'input'] },
    drag: [['x0', 'First guess', 'input', (p) => [p.x0!, 0], ([x]) => ({ x0: x })]],
    frames: [[0, 'A first guess on the axis.', { n: 0, x0: -2.4 }], [3, 'Go to the curve, then follow the tangent to the axis.', { n: 1, x0: -2.4 }], [8, 'After a few hops, the guess and the root look the same.', { n: 4, x0: -2.4 }, 'linear'], [11, 'A bad start: from 0, the hops go in circles.', { n: 0, x0: 0 }], [16, 'From 0 to 1 and back to 0, forever.', { n: 6, x0: 0 }, 'linear']],
    draw: ({ n, x0 }) => {
      const xs = newtonFrom(x0!, hops(n!)), last = xs.length - 1, out: SceneElement[] = [];
      xs.forEach((x, i) => {
        const fade = i === last ? 1 : 0.65;
        if (i < last) out.push(el.seg(`drop.${i}`, 'output', [x, 0], [x, cubic(x)], { dashed: true, opacity: fade }), el.seg(`tan.${i}`, 'slope', [x, cubic(x)], [xs[i + 1]!, 0], { opacity: fade }), el.pt(`on.${i}`, 'output', [x, cubic(x)], { opacity: fade }));
        if (i > 0) out.push(el.pt(`iter.${i}`, 'input', [x, 0], i === last && Math.abs(x + 1.7693) > 0.25 ? `x${'₀₁₂₃₄₅₆'[i]}` : undefined));
      });
      return [el.fn('curve', 'neutral', cubic, 'f'), el.pt('root', 'alert', [-1.7692923542, 0], 'root'), ...out];
    },
    readouts: [[String.raw`x_n`, 'input', (p) => newtonFrom(p.x0!, hops(p.n!)).at(-1)!], [String.raw`f(x_n)`, 'output', (p) => cubic(newtonFrom(p.x0!, hops(p.n!)).at(-1)!)]],
  },
};
