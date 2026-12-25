import { el, type SceneDef } from '../../authoring';

export const visuals: Record<string, SceneDef> = {
  'real-numbers': {
    title: 'Intervals on the line', desc: 'Two intervals drawn above the number line, with their overlap below them.',
    view: [-6.5, 6.5, -1, 3.2],
    params: { a: ['a', -6, 0, 0.1, -4, 'input'], b: ['b', 0, 6, 0.1, 2, 'input'], c: ['c', -6, 6, 0.1, -1, 'output'] },
    drag: [['a', 'Left end of A', 'input', (p) => [p.a!, 2.2], ([x]) => ({ a: x })], ['b', 'Right end of A', 'input', (p) => [p.b!, 2.2], ([x]) => ({ b: x })], ['c', 'Start of B', 'output', (p) => [p.c!, 1.4], ([x]) => ({ c: x })]],
    frames: [[0, 'A runs from a to b. B starts at c and never ends.', { a: -4, b: 2, c: -1 }], [4, 'Move B to the right. The overlap shrinks.', { a: -4, b: 2, c: 1.5 }], [7, 'Past b there is nothing in common, so the intersection is empty.', { a: -4, b: 2, c: 3.5 }], [10, 'Move B left past a, and all of A is shared.', { a: -4, b: 2, c: -5 }]],
    draw: ({ a, b, c }) => {
      const lo = Math.max(a!, c!);
      return [
        el.seg('A.line', 'input', [a!, 2.2], [b!, 2.2], 'A'), el.vec('B.line', 'output', [c!, 1.4], [6.4, 1.4], 'B'),
        lo <= b! && el.band('both', 'slope', 'x', [lo, b!]), lo <= b! && el.seg('both.line', 'slope', [lo, 0], [b!, 0], 'A ∩ B'),
        lo <= b! && el.pt('both.l', 'slope', [lo, 0]), lo <= b! && el.pt('both.r', 'slope', [b!, 0]),
      ];
    },
    readouts: [[String.raw`b - a`, 'input', (p) => p.b! - p.a!]],
  },
  exponents: {
    title: 'One factor per step', desc: 'Bars of height b to the n for whole numbers n from −4 to 5, with one bar highlighted.',
    view: [-4.8, 5.8, -0.8, 10],
    params: { n: ['n', -4, 5, 1, 0, 'input', 'integer'], b: ['b', 1.2, 3, 0.1, 2, 'slope'] },
    drag: [['n', 'Exponent n', 'input', (p) => [p.n!, 0], ([x]) => ({ n: Math.round(x) })]],
    frames: [[0, 'At n = 0 the bar has height 1, whatever the base is.', { n: 0, b: 2 }], [3, 'Each step right multiplies by 2.', { n: 3, b: 2 }], [7, 'Each step left divides by 2. The bars shrink but never reach zero.', { n: -3, b: 2 }], [10, 'A bigger base makes every step a bigger jump.', { n: 2, b: 3 }]],
    draw: ({ n, b }) => {
      const k = Math.round(n!);
      return [
        ...Array.from({ length: 10 }, (_, i) => i - 4).filter((i) => i !== k && b! ** i < 14).map((i) => el.rect(`others.${i + 4}`, 'neutral', i - 0.36, 0, 0.72, b! ** i)),
        el.rect('bar', 'output', k - 0.36, 0, 0.72, b! ** k, `b^${k}`.replace('-', '−')),
        el.line('one', 'slope', [0, 1], [1, 1], { dashed: true, label: '1' }),
      ];
    },
    readouts: [['b^n', 'output', (p) => p.b! ** Math.round(p.n!)]],
  },
  radicals: {
    title: 'A square made of tiles', desc: 'A large square built from k by k smaller square tiles, each of area m.',
    view: [-1, 11, -1.4, 7.4], equal: true,
    params: { k: ['k', 1, 4, 1, 2, 'slope', 'integer'], m: ['m', 1, 3, 0.1, 3, 'area'] },
    drag: [['m', 'Corner of the first tile', 'area', (p) => [Math.sqrt(p.m!), Math.sqrt(p.m!)], ([x]) => ({ m: x * x })]],
    frames: [[0, 'One tile of area 3 has side √3.', { k: 1, m: 3 }], [3, 'Four tiles make area 12. The side is 2 tile sides: √12 = 2√3.', { k: 2, m: 3 }, 'linear'], [6, 'Nine tiles make area 27, so √27 = 3√3.', { k: 3, m: 3 }, 'linear'], [9, 'It works for any tile.', { k: 3, m: 2 }]],
    draw: ({ k, m }) => {
      const n = Math.round(k!), s = Math.sqrt(m!);
      return [
        el.rect('big', 'area', 0, 0, n * s, n * s),
        ...Array.from({ length: n - 1 }, (_, i) => (i + 1) * s).flatMap((x, i) => [el.seg(`grid.v${i}`, 'area', [x, 0], [x, n * s]), el.seg(`grid.h${i}`, 'area', [0, x], [n * s, x])]),
        el.txt('tile', 'area', [s / 2, s / 2], 'm'), el.seg('side', 'input', [0, 0], [n * s, 0], n === 1 ? '√m' : `${n}√m`),
      ];
    },
    readouts: [[String.raw`k^2 m`, 'area', (p) => Math.round(p.k!) ** 2 * p.m!], [String.raw`k\sqrt{m}`, 'input', (p) => Math.round(p.k!) * Math.sqrt(p.m!)]],
  },
  polynomials: {
    title: 'A product as an area', desc: 'A rectangle x + a wide and x + b tall, cut into four pieces.',
    view: [-1.2, 9.6, -1, 6.8], equal: true,
    params: { x: ['x', 1, 4, 0.1, 3, 'area'], a: ['a', 0, 3, 0.1, 2, 'input'], b: ['b', 0, 2, 0.1, 1.5, 'output'] },
    drag: [['a', 'Width a', 'input', (p) => [p.x! + p.a!, 0], ([x], p) => ({ a: x - p.x! })], ['b', 'Height b', 'output', (p) => [0, p.x! + p.b!], ([, y], p) => ({ b: y - p.x! })]],
    frames: [[0, 'Start with a square of side x.', { x: 3, a: 0, b: 0 }], [3, 'Widen it by a. That adds a strip of area ax.', { x: 3, a: 2, b: 0 }], [6, 'Raise it by b. That adds bx, and a corner ab.', { x: 3, a: 2, b: 1.5 }], [9, 'Change x and all four pieces still fit. The identity holds for every x.', { x: 2, a: 2, b: 1.5 }]],
    draw: ({ x, a, b }) => [
      el.rect('sq', 'area', 0, 0, x!, x!), el.txt('sq.t', 'area', [x! / 2, x! / 2], 'x²'),
      a! > 0.02 && el.rect('pa', 'input', x!, 0, a!, x!), a! > 0.4 && el.txt('pa.t', 'input', [x! + a! / 2, x! / 2], 'ax'),
      b! > 0.02 && el.rect('pb', 'output', 0, x!, x!, b!), b! > 0.4 && el.txt('pb.t', 'output', [x! / 2, x! + b! / 2], 'bx'),
      a! > 0.02 && b! > 0.02 && el.rect('ab', 'slope', x!, x!, a!, b!), a! > 0.4 && b! > 0.4 && el.txt('ab.t', 'slope', [x! + a! / 2, x! + b! / 2], 'ab'),
    ],
    readouts: [[String.raw`(x+a)(x+b)`, 'neutral', (p) => (p.x! + p.a!) * (p.x! + p.b!)], [String.raw`x^2 + ax + bx + ab`, 'neutral', (p) => p.x! ** 2 + p.a! * p.x! + p.b! * p.x! + p.a! * p.b!]],
  },
  factoring: {
    title: 'The strip that swings around', desc: 'A square of side 5 with a corner square of side b removed. The leftover strip rotates to complete a rectangle.',
    view: [-1, 10.5, -1, 6], equal: true,
    params: { t: ['t', 0, 1, 0.01, 0, 'slope'], b: ['b', 0.5, 4, 0.1, 1.5, 'alert'] },
    drag: [['b', 'Side of the removed square', 'alert', (p) => [5 - p.b!, 5 - p.b!], ([x]) => ({ b: 5 - x })]],
    frames: [[0, 'A square of side a, with a corner of side b cut away.', { t: 0, b: 1.5 }], [4, 'Swing the upper strip down to the right side.', { t: 1, b: 1.5 }], [7, 'One rectangle: a + b wide, a − b tall. Same area as before.', { t: 1, b: 1.5 }], [10, 'It fits for any b.', { t: 1, b: 2.5 }]],
    draw: ({ t, b }) => {
      const a = 5, w = a - b!, angle = -Math.PI / 2 * t!;
      const from = [w / 2, w + b! / 2], to = [a + b! / 2, w / 2];
      const c = [from[0]! + (to[0]! - from[0]!) * t!, from[1]! + (to[1]! - from[1]!) * t! + Math.sin(Math.PI * t!) * 0.8];
      const corner = (x: number, y: number) => [c[0]! + x * Math.cos(angle) - y * Math.sin(angle), c[1]! + x * Math.sin(angle) + y * Math.cos(angle)] as const;
      return [
        el.rect('big', 'area', 0, 0, a, w), el.poly('strip', 'slope', [corner(-w / 2, -b! / 2), corner(w / 2, -b! / 2), corner(w / 2, b! / 2), corner(-w / 2, b! / 2)]),
        el.poly('hole', 'alert', [[w, w], [a, w], [a, a], [w, a]], { filled: false, dashed: true, label: 'b²', opacity: 1 - 0.7 * t! }),
        el.seg('width', 'input', [0, -0.25], [a, -0.25], 'a'), t! > 0.98 && el.seg('width.b', 'alert', [a, -0.25], [a + b!, -0.25], 'b'),
        el.seg('height', 'input', [-0.25, 0], [-0.25, w], 'a − b'),
      ];
    },
    readouts: [[String.raw`a^2 - b^2`, 'area', (p) => 25 - p.b! ** 2], [String.raw`(a-b)(a+b)`, 'slope', (p) => (5 - p.b!) * (5 + p.b!)]],
  },
  'rational-expressions': {
    title: 'A wall becomes a hole', desc: 'The graph of (x + 1)(x − p) over 2(x − 1), which has a vertical asymptote at 1 unless p equals 1.',
    view: [-5, 6, -6, 6],
    params: { p: ['p', -3, 5, 0.05, 3, 'output'] },
    drag: [['p', 'Zero p', 'output', (q) => [q.p!, 0], ([x]) => ({ p: Math.abs(x - 1) < 0.12 ? 1 : x })]],
    frames: [[0, 'The bottom is zero at 1, so the graph has a wall there.', { p: 3 }], [4, 'Move the zero of the top toward 1. The graph straightens.', { p: 1.3 }], [6, 'At p = 1 the factors cancel. The wall is gone, and a hole remains.', { p: 1 }], [9, 'Move on, and the wall returns.', { p: -1.5 }]],
    draw: ({ p }) => {
      const gone = Math.abs(p! - 1) < 0.001;
      return [
        !gone && el.asym('wall', 'x', 1, 'x = 1'),
        el.fn('curve', 'neutral', (x) => (gone ? (x + 1) / 2 : ((x + 1) * (x - p!)) / (2 * (x - 1))), { breaks: gone ? [] : [1] }),
        gone && el.hole('curve.hole', 'alert', [1, 1], 'hole'), el.pt('zero', 'output', [p!, 0], 'p'), el.pt('other', 'neutral', [-1, 0]),
      ];
    },
  },
};
