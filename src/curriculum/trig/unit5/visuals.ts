import { el, type SceneDef, type SceneElement } from '../../authoring';

const D = Math.PI / 180, TAU = 2 * Math.PI, B = 5;
const RULES = [(th: number) => 3 * Math.cos(th), (th: number) => 1.5 + 1.5 * Math.cos(th), (th: number) => 3 * Math.cos(2 * th), (th: number) => 0.5 * th];
const ruleOf = (k: number) => RULES[Math.min(3, Math.max(0, Math.round(k) - 1))]!;
const U = [4, 1] as const;

export const visuals: Record<string, SceneDef> = {
  'law-of-sines': {
    title: 'The swinging side', desc: 'Angle A and side b are fixed. Side a hangs from the top corner C and swings until it meets the ground line.',
    view: [-3.5, 11.5, -2.6, 6.8], equal: true,
    params: { a: ['a', 1, 7, 0.05, 4, 'output'], A: ['A', 20, 80, 1, 40, 'input', 'degrees'] },
    drag: [['tip', 'Length of side a', 'output', (p) => [B * Math.cos(p.A! * D), B * Math.sin(p.A! * D) - p.a!], ([, y], p) => ({ a: B * Math.sin(p.A! * D) - y })]],
    frames: [[0, 'Too short: it cannot reach the ground. No triangle.', { a: 2.4, A: 40 }], [4, 'Longer than the height: two triangles.', { a: 3.8, A: 40 }], [8, 'As long as b: one of the two shrinks away.', { a: 5, A: 40 }], [11, 'Longer than b: one triangle.', { a: 6.3, A: 40 }]],
    draw: ({ a, A }) => {
      const C = [B * Math.cos(A! * D), B * Math.sin(A! * D)] as const, h = C[1], out: (SceneElement | false)[] = [
        el.seg('ground', 'neutral', [0, 0], [11.5, 0]), el.seg('b', 'neutral', [0, 0], C, 'b = 5'), el.arc('A', 'input', [0, 0], 0.9, [0, A! * D], 'A'), el.seg('h', 'slope', C, [C[0], 0], { label: 'h', dashed: true }),
        el.arc('swing', 'output', C, a!, [Math.PI, TAU], { opacity: 0.4 }), el.pt('C', 'neutral', C, 'C'),
      ];
      if (a! < h - 0.02) out.push(el.seg('a', 'output', C, [C[0], C[1] - a!], 'a'));
      else {
        const w = Math.sqrt(Math.max(0, a! * a! - h * h)), xs = [C[0] + w, C[0] - w];
        out.push(el.seg('a', 'output', C, [xs[0]!, 0], 'a'), el.pt('hits.one', 'area', [xs[0]!, 0], 'B'), xs[1]! > 0.02 && w > 0.05 && el.seg('a.two', 'output', C, [xs[1]!, 0]), xs[1]! > 0.02 && w > 0.05 && el.pt('hits.two', 'area', [xs[1]!, 0], 'B′'), xs[1]! <= 0.02 && el.pt('miss', 'alert', [xs[1]!, 0]));
      }
      return out.filter(Boolean);
    },
    readouts: [['h', 'slope', (p) => B * Math.sin(p.A! * D)], [String.raw`\text{triangles}`, 'area', (p) => { const h = B * Math.sin(p.A! * D); return p.a! < h - 0.02 ? 0 : p.a! >= B || p.a! < h + 0.02 ? 1 : 2; }]],
  },
  'law-of-cosines': {
    title: 'Pythagoras with a correction', desc: 'Two sides a and b with an adjustable angle C between them, and the third side c.',
    view: [-4.8, 6.8, -1.6, 5.4], equal: true,
    params: { C: ['C', 10, 170, 1, 60, 'slope', 'degrees'], a: ['a', 2, 6, 0.1, 4, 'input'], b: ['b', 2, 5, 0.1, 3, 'output'] },
    drag: [['tip', 'Open the angle', 'output', (p) => [p.b! * Math.cos(p.C! * D), p.b! * Math.sin(p.C! * D)], ([x, y]) => ({ C: Math.atan2(Math.max(0, y), x) / D, b: Math.hypot(x, y) })]],
    frames: [[0, 'A right angle: plain Pythagoras, c = 5.', { C: 90, a: 4, b: 3 }], [4, 'Close the angle: c gets shorter.', { C: 40, a: 4, b: 3 }], [8, 'Open it: c gets longer.', { C: 140, a: 4, b: 3 }]],
    draw: ({ C, a, b }) => {
      const P = [b! * Math.cos(C! * D), b! * Math.sin(C! * D)] as const;
      return [el.poly('fill', 'neutral', [[0, 0], [a!, 0], P]), el.seg('a', 'input', [0, 0], [a!, 0], 'a'), el.seg('b', 'output', [0, 0], P, 'b'), el.seg('c', 'area', [a!, 0], P, 'c'), el.arc('C', 'slope', [0, 0], 0.7, [0, C! * D], 'C'), el.pt('b.tip', 'output', P)];
    },
    readouts: [['a^2 + b^2', 'neutral', (p) => p.a! ** 2 + p.b! ** 2], [String.raw`2ab\cos C`, 'slope', (p) => 2 * p.a! * p.b! * Math.cos(p.C! * D)], ['c^2', 'area', (p) => p.a! ** 2 + p.b! ** 2 - 2 * p.a! * p.b! * Math.cos(p.C! * D)]],
  },
  polar: {
    title: 'Polar sweeper', desc: 'An arm turns around the pole. Its length follows a rule r(θ), and its end draws a polar curve.',
    view: [-4.6, 4.6, -3.5, 3.5], plane: 'polar', equal: true,
    params: { th: [String.raw`\theta`, 0, 6.28, 0.01, 0.8, 'slope'], k: [String.raw`\text{curve}`, 1, 4, 1, 1, 'neutral', 'integer'] },
    frames: [[0, 'Curve 1: r = 3cos θ.', { th: 0, k: 1 }], [5, 'After half a turn the circle is closed.', { th: 3.14, k: 1 }], [6, 'Curve 2: r = 1.5 + 1.5cos θ.', { th: 0, k: 2 }], [12, 'A heart shape, the cardioid.', { th: 6.28, k: 2 }, 'linear'], [13, 'Curve 3: r = 3cos 2θ.', { th: 0, k: 3 }], [21, 'A rose with four petals.', { th: 6.28, k: 3 }, 'linear'], [22, 'Curve 4: r = θ/2.', { th: 0, k: 4 }], [27, 'A spiral.', { th: 6.28, k: 4 }, 'linear']],
    draw: ({ th, k }) => {
      const f = ruleOf(k!), r = f(th!), P = [r * Math.cos(th!), r * Math.sin(th!)] as const;
      return [
        el.par('ghost', 'neutral', (s) => [f(s) * Math.cos(s), f(s) * Math.sin(s)], [0, TAU], { opacity: 0.25 }), el.par('path', 'area', (s) => [f(s) * Math.cos(s), f(s) * Math.sin(s)], [0, Math.max(th!, 0.001)]),
        el.arc('th', 'slope', [0, 0], 0.5, [0, Math.max(th!, 0.001)], th! > 0.4 ? 'θ' : undefined), el.seg('dir', 'neutral', [0, 0], [3.3 * Math.cos(th!), 3.3 * Math.sin(th!)], { dashed: true, opacity: 0.5 }), el.vec('r', r < 0 ? 'alert' : 'area', [0, 0], P, Math.abs(r) > 0.8 ? 'r' : undefined),
        el.seg('x', 'input', [0, 0], [P[0], 0], Math.abs(P[0]) > 1.1 ? 'x' : undefined), el.seg('y', 'output', [P[0], 0], P, Math.abs(P[1]) > 0.8 ? 'y' : undefined), el.pt('pen', 'area', P),
      ];
    },
    readouts: [['r', 'area', (p) => ruleOf(p.k!)(p.th!)]],
  },
  'de-moivre': {
    title: 'Powers of a complex number', desc: 'A complex number z and its powers up to n, joined in order.',
    view: [-4, 4, -3, 3], equal: true,
    params: { r: ['r', 0.7, 1.25, 0.01, 1.1, 'area'], th: [String.raw`\theta`, 0, 180, 1, 40, 'slope', 'degrees'], n: ['n', 1, 12, 1, 6, 'output', 'integer'] },
    drag: [['z', 'Move z', 'area', (p) => [p.r! * Math.cos(p.th! * D), p.r! * Math.sin(p.th! * D)], ([x, y]) => ({ r: Math.hypot(x, y), th: Math.atan2(Math.max(0, y), x) / D })]],
    frames: [[0, 'One number z.', { r: 1.1, th: 40, n: 1 }], [5, 'Each multiplication by z turns by 40° and stretches.', { r: 1.1, th: 40, n: 8 }], [9, 'With length 1 the powers stay on the circle.', { r: 1, th: 40, n: 9 }], [13, 'At 60° the sixth power is 1: these are the sixth roots of 1.', { r: 1, th: 60, n: 6 }], [16, 'With a length below 1 they spiral inward.', { r: 0.85, th: 45, n: 12 }]],
    draw: ({ r, th, n }) => {
      const m = Math.round(n!), P = (j: number) => [r! ** j * Math.cos(j * th! * D), r! ** j * Math.sin(j * th! * D)] as const;
      return [
        el.circle('unit', 'neutral', [0, 0], 1, { opacity: 0.6 }), ...Array.from({ length: m }, (_, j) => el.seg(`path.s${j}`, 'neutral', P(j), P(j + 1), { opacity: 0.6 })), el.pt('start', 'neutral', [1, 0], '1'), el.vec('one', 'area', [0, 0], P(1), 'z'), el.arc('arg', 'slope', [0, 0], 0.35, [0, th! * D]),
        ...Array.from({ length: Math.max(0, m - 1) }, (_, j) => el.pt(`pow.p${j + 2}`, 'output', P(j + 2), j + 2 === m ? `z${[...String(m)].map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('')}` : undefined)), m === 1 && el.pt('pow.p1', 'output', P(1)),
      ].filter(Boolean);
    },
    readouts: [['r^n', 'output', (p) => p.r! ** Math.round(p.n!)], [String.raw`n\theta`, 'output', (p) => Math.round(p.n!) * Math.round(p.th!)]],
  },
  vectors: {
    title: 'Sum and shadow', desc: 'Two vectors, their sum, and the projection of the second on the first.',
    view: [-4.5, 9, -3.6, 6.5], equal: true,
    params: { vx: ['v_1', -4, 4, 0.1, 1, 'output'], vy: ['v_2', -3, 5, 0.1, 3, 'output'] },
    drag: [['v', 'Tip of v', 'output', (p) => [p.vx!, p.vy!], ([x, y]) => ({ vx: x, vy: y })]],
    frames: [[0, 'Similar directions: a long shadow.', { vx: 3, vy: 2 }], [4, 'Turn v away: the shadow gets shorter.', { vx: 1, vy: 3 }], [7, 'Perpendicular: no shadow, dot product 0.', { vx: -1, vy: 4 }], [10, 'Beyond 90° the shadow points backward.', { vx: -3, vy: 2 }]],
    draw: ({ vx, vy }) => {
      const v = [vx!, vy!] as const, k = (U[0] * v[0] + U[1] * v[1]) / 17, p = [k * U[0], k * U[1]] as const, s = [U[0] + v[0], U[1] + v[1]] as const, a0 = Math.atan2(1, 4), a1 = Math.atan2(v[1], v[0]);
      return [
        el.seg('line', 'neutral', [-4.5, -1.125], [9, 2.25], { opacity: 0.3 }), el.seg('copy', 'output', U, s, { dashed: true, opacity: 0.6 }), el.vec('sum', 'area', [0, 0], s, 'u + v'), el.vec('u', 'input', [0, 0], U, 'u'), el.vec('v', 'output', [0, 0], v, 'v'),
        el.seg('rest', 'neutral', v, p, { dashed: true }), Math.abs(k) > 0.03 && el.vec('proj', 'slope', [0, 0], p, 'shadow'), el.arc('angle', 'neutral', [0, 0], 0.6, a1 > a0 ? [a0, a1] : [a1, a0]),
      ].filter(Boolean);
    },
    readouts: [[String.raw`\vec u \cdot \vec v`, 'slope', (p) => 4 * p.vx! + p.vy!], [String.raw`|\vec v|`, 'output', (p) => Math.hypot(p.vx!, p.vy!)]],
  },
};
