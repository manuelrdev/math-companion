import { el, type SceneDef } from '../../authoring';

export const visuals: Record<string, SceneDef> = {
  'linear-equations': {
    title: 'Same step, same crossing', desc: 'The lines 3x + 1 and x + 5, which cross above x = 2. Subtracting from both sides moves both lines together.',
    view: [-2.5, 5.5, -2, 11],
    params: { s: [String.raw`\text{number}`, 0, 5, 0.1, 0, 'area'], r: [String.raw`x\text{'s}`, 0, 3, 0.05, 0, 'area'] },
    drag: [['s', 'Shift both lines', 'area', (p) => [2, 7 - p.s! - 2 * p.r!], ([, y], p) => ({ s: 7 - 2 * p.r! - y })]],
    frames: [[0, 'Two lines, one for each side of 3x + 1 = x + 5.', { s: 0, r: 0 }], [3, 'Subtract 1 from both sides. Both lines move down.', { s: 1, r: 0 }], [6, 'Subtract x from both sides. Both lines tilt.', { s: 1, r: 1 }], [9, 'All that is left is 2x = 4. The crossing never left x = 2.', { s: 1, r: 1 }]],
    draw: ({ s, r }) => {
      const L = (x: number) => (3 - r!) * x + 1 - s!, R = (x: number) => (1 - r!) * x + 5 - s!;
      return [el.fn('left', 'output', L, 'left side'), el.fn('right', 'input', R, 'right side'), el.line('sol', 'slope', [2, 0], [2, 1], { dashed: true, label: 'x = 2' }), el.pt('cross', 'slope', [2, L(2)])];
    },
  },
  'absolute-value': {
    title: 'Close or far', desc: 'The V-shaped graph of the distance from c, with a horizontal level d and the inputs below it marked.',
    view: [-7, 8, -1.6, 7.5],
    params: { c: ['c', -4, 5, 0.1, 1, 'input'], d: ['d', 0, 6, 0.1, 3, 'output'] },
    drag: [['c', 'Center c', 'input', (p) => [p.c!, 0], ([x]) => ({ c: x })], ['d', 'Level d', 'output', (p) => [p.c!, p.d!], ([, y]) => ({ d: y })]],
    frames: [[0, 'The V shows how far each x is from c.', { c: 1, d: 0.5 }], [3, 'Raise the level. More numbers count as close.', { c: 1, d: 3 }], [6, 'Move the center, and the stretch moves with it.', { c: -2, d: 3 }], [9, 'At d = 0 only the center itself is left.', { c: -2, d: 0 }]],
    draw: ({ c, d }) => [
      el.fn('vee', 'neutral', (x) => Math.abs(x - c!), '|x − c|'), el.line('level', 'output', [0, d!], [1, d!], 'd'),
      el.seg('near', 'slope', [c! - d!, 0], [c! + d!, 0]), el.vec('far.l', 'area', [c! - d!, -0.7], [-6.9, -0.7]), el.vec('far.r', 'area', [c! + d!, -0.7], [7.9, -0.7]),
      el.seg('edge.l', 'output', [c! - d!, 0], [c! - d!, d!], { dashed: true }), el.seg('edge.r', 'output', [c! + d!, 0], [c! + d!, d!], { dashed: true }), el.pt('c', 'input', [c!, 0]),
    ],
    readouts: [['c - d', 'slope', (p) => p.c! - p.d!], ['c + d', 'slope', (p) => p.c! + p.d!]],
  },
  'distance-midpoint': {
    title: 'A fixed distance draws a circle', desc: 'A circle with center (h, k) and a point P on it, joined by a right triangle.',
    view: [-5, 7, -4, 6], equal: true,
    params: { h: ['h', -2, 3, 0.1, 1, 'input'], k: ['k', -2, 3, 0.1, 1, 'output'], r: ['r', 0.5, 4, 0.1, 3, 'area'], th: [String.raw`\theta`, 0, 6.28, 0.01, 0.9, 'neutral'] },
    drag: [['c', 'Center', 'neutral', (p) => [p.h!, p.k!], ([x, y]) => ({ h: x, k: y })], ['p', 'Point P', 'area', (p) => [p.h! + p.r! * Math.cos(p.th!), p.k! + p.r! * Math.sin(p.th!)], ([x, y], p) => ({ th: (Math.atan2(y - p.k!, x - p.h!) + 2 * Math.PI) % (2 * Math.PI), r: Math.hypot(x - p.h!, y - p.k!) })]],
    frames: [[0, 'The legs are the differences in x and in y.', { h: 1, k: 1, r: 3, th: 0.6 }], [5, 'P moves, the legs change, and the distance does not.', { h: 1, k: 1, r: 3, th: 5.4 }], [8, 'Move the center: the same circle somewhere else.', { h: -1, k: 0, r: 3, th: 5.4 }]],
    draw: ({ h, k, r, th }) => {
      const p = [h! + r! * Math.cos(th!), k! + r! * Math.sin(th!)] as const;
      return [el.circle('circle', 'area', [h!, k!], r!), el.seg('run', 'input', [h!, k!], [p[0], k!], 'x − h'), el.seg('rise', 'output', [p[0], k!], p, 'y − k'), el.seg('radius', 'area', [h!, k!], p, 'r'), el.pt('mid', 'slope', [(h! + p[0]) / 2, (k! + p[1]) / 2], 'M')];
    },
    readouts: [['x - h', 'input', (p) => p.r! * Math.cos(p.th!)], ['y - k', 'output', (p) => p.r! * Math.sin(p.th!)], ['r', 'area', (p) => p.r!]],
  },
  lines: {
    title: 'One rate everywhere', desc: 'A line with a slope triangle that can slide and grow, and a perpendicular line through its intercept.',
    view: [-5, 7, -4.5, 6], equal: true,
    params: { m: ['m', -3, 3, 0.1, 0.5, 'slope'], b: ['b', -3, 4, 0.1, 1, 'area'], run: [String.raw`\text{run}`, 0.5, 4, 0.1, 2, 'input'] },
    drag: [['b', 'Intercept b', 'area', (p) => [0, p.b!], ([, y]) => ({ b: y })], ['q', 'Second point', 'output', (p) => [1 + p.run!, p.m! * (1 + p.run!) + p.b!], ([x, y], p) => ({ run: x - 1, m: x > 0.6 ? (y - p.b!) / x : p.m! })]],
    frames: [[0, 'For a run of 2 this line rises 1.', { m: 0.5, b: 1, run: 2 }], [3, 'Run twice as far and it rises twice as much. The ratio is the same.', { m: 0.5, b: 1, run: 4 }], [6, 'A steeper line: more rise for the same run.', { m: 2, b: 1, run: 1.5 }], [9, 'A negative slope goes down.', { m: -1, b: 1, run: 2 }]],
    draw: ({ m, b, run }) => {
      const y = (x: number) => m! * x + b!, x2 = 1 + run!;
      return [
        el.fn('slope', 'slope', y), Math.abs(m!) > 0.05 && el.fn('perp', 'area', (x) => -x / m! + b!, { dashed: true, label: 'perpendicular' }),
        el.seg('run', 'input', [1, y(1)], [x2, y(1)], 'run'), el.seg('rise', 'output', [x2, y(1)], [x2, y(x2)], 'rise'), el.pt('p', 'neutral', [1, y(1)]), el.pt('cut', 'area', [0, b!], 'b'),
      ];
    },
    readouts: [[String.raw`\text{rise}`, 'output', (p) => p.m! * p.run!], [String.raw`\text{rise}/\text{run}`, 'slope', (p) => p.m!]],
  },
  'complex-numbers': {
    title: 'Multiplying by i is a quarter turn', desc: 'The complex plane with an arrow z, its mirror image, and z after turning by quarter turns.',
    view: [-5, 5, -4.5, 4.5], equal: true,
    params: { a: ['a', -4, 4, 0.1, 3, 'output'], b: ['b', -4, 4, 0.1, 2, 'output'], n: [String.raw`\text{turns}`, 0, 4, 0.01, 1, 'area'] },
    drag: [['z', 'The number z', 'output', (p) => [p.a!, p.b!], ([x, y]) => ({ a: x, b: y })]],
    frames: [[0, 'z = 3 + 2i is the point 3 across and 2 up.', { a: 3, b: 2, n: 0 }], [3, 'Multiply by i: a quarter turn.', { a: 3, b: 2, n: 1 }], [6, 'Multiply by i again: half a turn, the same as multiplying by −1.', { a: 3, b: 2, n: 2 }], [10, 'Four quarter turns bring z home, so i⁴ = 1.', { a: 3, b: 2, n: 4 }]],
    draw: ({ a, b, n }) => {
      const r = Math.hypot(a!, b!), w = Math.atan2(b!, a!) + (n! * Math.PI) / 2;
      return [
        el.circle('orbit', 'neutral', [0, 0], r || 0.01, { dashed: true }), el.vec('z', 'output', [0, 0], [a!, b!], 'z'), el.vec('conj', 'input', [0, 0], [a!, -b!], { label: 'z̄', dashed: true }),
        r > 0.3 && n! > 0.02 && el.arc('turn.arc', 'area', [0, 0], r * 0.4, [Math.atan2(b!, a!), w]), n! > 0.02 && el.vec('turn', 'area', [0, 0], [r * Math.cos(w), r * Math.sin(w)], Math.abs(n! - Math.round(n!)) < 0.02 ? `i${['', '', '²', '³', '⁴'][Math.round(n!)]}z` : undefined),
      ];
    },
  },
  'quadratic-equations': {
    title: 'Completing the square', desc: 'Part 1: a square and a strip that wraps around it, leaving a missing corner. Part 2: the parabola x² + 2x + c and its roots.',
    view: [-5, 9, -5, 7.5], equal: true,
    params: { part: [String.raw`\text{part}`, 1, 2, 1, 1, 'neutral', 'integer'], t: ['t', 0, 1, 0.01, 0, 'input'], c: ['c', -4, 3, 0.1, -3, 'alert'] },
    frames: [[0, 'Part 1: a square x² and a strip 6x.', { part: 1, t: 0, c: -3 }], [4, 'Cut the strip in half and wrap it around. A 3 by 3 corner is missing.', { part: 1, t: 1, c: -3 }], [6, 'Fill it with 9, and the whole is (x + 3)².', { part: 1, t: 1, c: -3 }], [6.1, 'Part 2: the graph of x² + 2x + c. It crosses the axis twice.', { part: 2, t: 1, c: -3 }, 'linear'], [9, 'Raise c until the graph only touches. The discriminant is 0.', { part: 2, t: 1, c: 1 }], [11.5, 'Higher still, and no real root is left.', { part: 2, t: 1, c: 3 }]],
    draw: ({ part, t, c }) => {
      if (part! < 1.5) {
        const x = 2.8, w = 3;
        // The second half strip turns a quarter turn on its way to the top edge.
        const mid = [x + w * 0.75 + (x / 2 - x - w * 0.75) * t!, x / 2 + (x + w / 4 - x / 2) * t!] as const, q = (Math.PI / 2) * t!;
        const at = (u: number, v: number) => [mid[0] + u * Math.cos(q) - v * Math.sin(q), mid[1] + u * Math.sin(q) + v * Math.cos(q)] as const;
        const h = w / 2;
        return [
          el.rect('sq', 'area', 0, 0, x, x, 'x²'), el.rect('strip.1', 'input', x, 0, h, x, '3x'), el.poly('strip.2', 'input', [at(-h / 2, -x / 2), at(h / 2, -x / 2), at(h / 2, x / 2), at(-h / 2, x / 2)], '3x'),
          t! > 0.95 && el.rect('corner', 'slope', x, x, h, h, '9'),
        ];
      }
      const D = 4 - 4 * c!, s = Math.sqrt(Math.max(0, D)) / 2;
      return [el.fn('curve', 'output', (x) => x * x + 2 * x + c!, 'x² + 2x + c'), D >= 0 && el.pt('disc.1', 'alert', [-1 - s, 0]), D >= 0 && el.pt('disc.2', 'alert', [-1 + s, 0]), el.seg('disc.axis', 'alert', [-1, 0], [-1, c! - 1], { dashed: true }), el.pt('vertex', 'slope', [-1, c! - 1])];
    },
    readouts: [[String.raw`b^2 - 4ac`, 'alert', (p) => 4 - 4 * p.c!]],
  },
};
