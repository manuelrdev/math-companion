import { el, type SceneDef } from '../../authoring';

const L = (x: number) => 10 * Math.log10(x);

export const visuals: Record<string, SceneDef> = {
  'exponential-functions': {
    title: 'Interest on interest', desc: 'A staircase that pays interest n times per year, climbing toward the curve e to the x.',
    view: [-0.4, 2.6, -0.9, 9],
    params: { n: ['n', 1, 60, 1, 1, 'input', 'integer'] },
    frames: [[0, 'Interest once a year: 1 becomes 2, then 4.', { n: 1 }], [3, 'Twice a year: 2.25 after one year.', { n: 2 }], [6, 'Twelve times a year: about 2.61.', { n: 12 }], [10, 'More and more often: the stairs settle on the curve of e.', { n: 60 }]],
    draw: ({ n }) => {
      const m = Math.max(1, Math.round(n!)), q = 1 + 1 / m, pts: [number, number][] = [];
      for (let i = 0; i < 2.5 * m; i++) pts.push([i / m, q ** i], [(i + 1) / m, q ** i]);
      return [
        el.fn('limit', 'slope', (x) => Math.exp(x), { dashed: true, label: 'eˣ' }),
        el.par('stairs', 'output', (s) => { const k = Math.min(pts.length - 2, Math.floor(s)), a = pts[k]!, b = pts[k + 1]!, f = s - k; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }, [0, pts.length - 1]),
        el.seg('year', 'input', [1, 0], [1, q ** m], { dashed: true, label: '1 year' }), el.pt('stairs.p', 'output', [1, q ** m]),
      ];
    },
    readouts: [[String.raw`(1 + \tfrac{1}{n})^n`, 'output', (p) => (1 + 1 / Math.max(1, Math.round(p.n!))) ** Math.max(1, Math.round(p.n!))]],
  },
  logarithms: {
    title: 'Powers in the mirror', desc: 'The curve b to the x and its mirror image in the line y = x, the logarithm.',
    view: [-4, 9, -4, 8.5], equal: true,
    params: { b: ['b', 1.3, 4, 0.05, 2, 'neutral'], a: ['a', -3, 3, 0.05, 2, 'input'] },
    drag: [['p', 'Exponent a', 'input', (p) => [p.a!, p.b! ** p.a!], ([x]) => ({ a: x })]],
    frames: [[0, '2² = 4, so the logarithm of 4 is 2.', { b: 2, a: 2 }], [4, 'Exponent 0 always gives 1.', { b: 2, a: 0 }], [7, 'Negative exponents give small positive numbers. The logarithm falls along the wall.', { b: 2, a: -3 }], [11, 'A larger base makes the logarithm flatter.', { b: 3.5, a: 1.5 }]],
    draw: ({ b, a }) => {
      const y = b! ** a!, far = Math.abs(a! - y) > 1.2;
      return [
        el.fn('mirror', 'neutral', (x) => x, { dashed: true, label: 'y = x' }), el.fn('pow', 'input', (x) => b! ** x, 'bˣ'), el.fn('log', 'output', (x) => (x > 0 ? Math.log(x) / Math.log(b!) : NaN), 'log'),
        el.asym('wall', 'x', 0), el.seg('link', 'neutral', [a!, y], [y, a!], { dashed: true }), el.pt('p', 'input', [a!, y], far ? '(a, y)' : undefined), el.pt('q', 'output', [y, a!], far ? '(y, a)' : undefined),
      ];
    },
    readouts: [['y = b^a', 'input', (p) => p.b! ** p.a!]],
  },
  'log-laws': {
    title: 'The logarithmic ruler', desc: 'A ruler on which equal distances mean equal factors, with a length for a and a length for b placed end to end.',
    view: [-1.5, 21.5, -3.2, 5.5], plane: 'none',
    params: { a: ['a', 1, 10, 0.1, 2, 'input'], b: ['b', 1, 10, 0.1, 3, 'output'] },
    drag: [['a', 'Number a', 'input', (p) => [L(p.a!), 2], ([x]) => ({ a: 10 ** (x / 10) })], ['b', 'Number b', 'output', (p) => [L(p.a!) + L(p.b!), 2], ([x], p) => ({ b: 10 ** (x / 10) / p.a! })]],
    frames: [[0, 'The length for 2, then the length for 3. Together they reach 6.', { a: 2, b: 3 }], [4, '4 and 5 reach 20.', { a: 4, b: 5 }], [7, 'Any number times 10 moves one full ruler to the right.', { a: 4, b: 10 }], [10, '3 twice: 3² = 9.', { a: 3, b: 3 }]],
    draw: ({ a, b }) => {
      const x = L(a!), y = L(b!), ticks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
      return [
        el.seg('ruler', 'neutral', [0, 0], [20, 0]), ...ticks.map((n) => el.seg(`ruler.t${n}`, 'neutral', [L(n), 0], [L(n), n === 1 || n === 10 || n === 100 ? -0.8 : -0.4])),
        ...[1, 2, 3, 5, 10, 20, 30, 50, 100].map((n) => el.txt(`ruler.n${n}`, 'neutral', [L(n), -1.5], `${n}`)),
        el.seg('a', 'input', [0, 2], [x, 2], x > 1.6 ? 'log a' : undefined), el.seg('b', 'output', [x, 2], [x + y, 2], y > 1.6 ? 'log b' : undefined), el.seg('sum', 'area', [0, 3.6], [x + y, 3.6], x + y > 2 ? 'log ab' : undefined),
        el.seg('sum.drop', 'area', [x + y, 3.6], [x + y, 0], { dashed: true }), el.pt('sum.p', 'area', [x + y, 0]),
      ];
    },
    readouts: [['a', 'input', (p) => p.a!], ['b', 'output', (p) => p.b!], ['ab', 'area', (p) => p.a! * p.b!]],
  },
  'exp-log-equations': {
    title: 'Where the curve meets the level', desc: 'The curve b to the x, a horizontal level c and the input where they meet.',
    view: [-4, 6, -2.5, 10],
    params: { b: ['b', 1.2, 4, 0.05, 2, 'output'], c: ['c', -2, 9.5, 0.1, 8, 'area'] },
    drag: [['c', 'Level c', 'area', (p) => [-3, p.c!], ([, y]) => ({ c: y })]],
    frames: [[0, 'The curve reaches 8 at x = 3.', { b: 2, c: 8 }], [4, 'At level 5 the solution lies between 2 and 3.', { b: 2, c: 5 }], [7, 'At level 1 it is 0. Below that, it is negative.', { b: 2, c: 0.3 }], [10, 'A level below 0 is never reached.', { b: 2, c: -1.5 }]],
    draw: ({ b, c }) => {
      const x = Math.log(c!) / Math.log(b!), ok = c! > 0.001;
      return [
        el.fn('curve', 'output', (v) => b! ** v, 'bˣ'), el.line('level', c! > 0 ? 'area' : 'alert', [0, c!], [1, c!], c! > 0 ? 'c' : 'never reached'),
        ok && el.seg('sol.line', 'slope', [x, c!], [x, 0], { dashed: true }), ok && el.pt('sol.hit', 'slope', [x, c!]), ok && el.pt('sol', 'slope', [x, 0], 'x'),
      ];
    },
    readouts: [['x', 'slope', (p) => (p.c! > 0 ? Math.log(p.c!) / Math.log(p.b!) : NaN)]],
  },
  modeling: {
    title: 'Equal steps, equal fractions', desc: 'A decay curve with half-life h that sinks to a floor T. Steps of width h halve the distance to the floor.',
    view: [-1.2, 13, -1, 9.5],
    params: { h: ['h', 1, 5, 0.1, 3, 'slope'], T: ['T', 0, 4, 0.1, 0, 'area'], t: ['t', 0, 12, 0.05, 3, 'input'] },
    drag: [['t', 'Time t', 'input', (p) => [p.t!, 0], ([x]) => ({ t: x })], ['T', 'Floor', 'area', (p) => [0, p.T!], ([, y]) => ({ T: y })]],
    frames: [[0, 'Start at 8. After 3 hours half is left.', { h: 3, T: 0, t: 3 }], [4, 'After 6 hours, a quarter. After 9, an eighth.', { h: 3, T: 0, t: 9 }], [7, 'A shorter half-life drops faster.', { h: 1.5, T: 0, t: 9 }], [10, 'Raise the floor: this is how coffee cools.', { h: 3, T: 2, t: 9 }]],
    draw: ({ h, T, t }) => {
      const f = (x: number) => T! + (8 - T!) * 2 ** (-x / h!), steps = [0, 1, 2, 3].filter((i) => (i + 1) * h! < 12.8);
      return [
        el.line('floor', 'area', [0, T!], [1, T!], T! > 0.4 ? { dashed: true, label: 'floor T' } : { dashed: true }), el.fn('curve', 'output', (x) => (x >= 0 ? f(x) : NaN)),
        ...steps.flatMap((i) => [el.seg(`half.${i}`, 'slope', [i * h!, f(i * h!)], [(i + 1) * h!, f(i * h!)], i === 0 ? 'h' : undefined), el.seg(`half.d${i}`, 'slope', [(i + 1) * h!, f(i * h!)], [(i + 1) * h!, f((i + 1) * h!)], { dashed: true })]),
        el.seg('t.line', 'input', [t!, 0], [t!, f(t!)], { dashed: true }), el.pt('t', 'input', [t!, 0]), el.pt('t.p', 'output', [t!, f(t!)]),
      ];
    },
    readouts: [['y(t)', 'output', (p) => p.T! + (8 - p.T!) * 2 ** (-p.t! / p.h!)]],
  },
};
