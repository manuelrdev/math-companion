import { el, type SceneDef } from '../../authoring';

export const visuals: Record<string, SceneDef> = {
  systems: {
    title: 'Shared points', desc: 'A movable line together with a second line (part 1) or a circle of radius 5 (part 2), and the points they share.',
    view: [-8, 8, -7, 7], equal: true,
    params: { part: [String.raw`\text{part}`, 1, 2, 1, 1, 'neutral', 'integer'], m: ['m', -2, 2, 0.05, 1, 'input'], b: ['b', -7, 7, 0.1, 0, 'input'] },
    drag: [['b', 'Move the line', 'input', (p) => [0, p.b!], ([, y]) => ({ b: y })]],
    frames: [[0, 'Two lines that cross once.', { part: 1, m: 1, b: 0 }], [3, 'Equal slopes: parallel, with no common point.', { part: 1, m: -0.5, b: -1 }], [4, 'Now a line and a circle: two solutions.', { part: 2, m: 1, b: 1 }], [7, 'Move the line outward until it only touches: one solution.', { part: 2, m: 0.75, b: 6.25 }], [10, 'The same with a flatter line. Further out there is none.', { part: 2, m: 0.2, b: 6.5 }]],
    draw: ({ part, m, b }) => {
      const one = el.fn('one', 'input', (x) => m! * x + b!);
      if (part! < 1.5) {
        const x = (3 - b!) / (m! + 0.5), meets = Math.abs(m! + 0.5) > 0.02;
        return [one, el.fn('two', 'output', (v) => 3 - v / 2, 'x + 2y = 6'), meets && el.pt('sol', 'slope', [x, m! * x + b!], 'solution')];
      }
      const A = 1 + m! * m!, D = A * 25 - b! * b!, tangent = Math.abs(D) < 0.4, r = tangent ? 0 : Math.sqrt(D);
      return [one, el.circle('two', 'output', [0, 0], 5, 'x² + y² = 25'), ...(D > 0 || tangent ? [-1, 1].map((s) => { const x = (-m! * b! + s * r) / A; return el.pt(`sol.${s}`, 'slope', [x, m! * x + b!]); }) : [])];
    },
  },
  gaussian: {
    title: 'Lines turning around the solution', desc: 'The lines x + 2y = 5 and 3x + y = 5. Row operations turn them around their common point (1, 2).',
    view: [-5, 7, -3, 7], equal: true,
    params: { k: ['k', -5, 2, 0.05, 0, 'output'], j: ['j', 0, 1, 0.01, 0, 'input'] },
    frames: [[0, 'Two equations, two lines, one common point.', { k: 0, j: 0 }], [4, 'Add −3 times the first equation to the second. The line turns until it is level.', { k: -3, j: 0 }], [5, 'It now says y = 2.', { k: -3, j: 0 }], [9, 'Use it to clear the first equation. That line turns upright: x = 1.', { k: -3, j: 1 }]],
    draw: ({ k, j }) => {
      // a x + b y = c through (1, 2), drawn as a line with direction (-b, a).
      const line = (id: string, cue: 'input' | 'output', a: number, b: number, label: string) => Math.hypot(a, b) > 0.02 && el.line(id, cue, [1, 2], [1 - b, 2 + a], label);
      return [line('one', 'input', 1, 2 * (1 - j!), 'E₁'), line('two', 'output', 3 + k!, 1 + 2 * k!, 'E₂ + k·E₁'), el.pt('sol', 'slope', [1, 2], '(1, 2)')];
    },
    readouts: [[String.raw`x \text{ in } E_2`, 'output', (p) => 3 + p.k!], [String.raw`y \text{ in } E_2`, 'output', (p) => 1 + 2 * p.k!]],
  },
  matrices: {
    title: 'What a matrix does to a square', desc: 'The unit square and its image, a parallelogram spanned by the two columns of the matrix.',
    view: [-3.5, 5.5, -2.5, 5], equal: true,
    params: { a: ['a', -3, 3, 0.1, 2, 'input'], b: ['b', -3, 3, 0.1, 1, 'output'], c: ['c', -3, 3, 0.1, 0, 'input'], d: ['d', -3, 3, 0.1, 1, 'output'] },
    drag: [['col1', 'First column', 'input', (p) => [p.a!, p.c!], ([a, c]) => ({ a, c })], ['col2', 'Second column', 'output', (p) => [p.b!, p.d!], ([b, d]) => ({ b, d })]],
    frames: [[0, 'The identity leaves the square alone.', { a: 1, b: 0, c: 0, d: 1 }], [3, 'A shear slides the top. The area stays 1.', { a: 1, b: 1, c: 0, d: 1 }], [6, 'Stretch both arrows. The area is 2 · 2 − 1 · 1 = 3.', { a: 2, b: 1, c: 1, d: 2 }], [9, 'When the arrows line up, the square collapses and the determinant is 0.', { a: 2, b: 1, c: 2, d: 1 }], [12, 'Past that point the determinant is negative: the square is flipped.', { a: 1, b: 2, c: 2, d: 0.5 }]],
    draw: ({ a, b, c, d }) => {
      const det = a! * d! - b! * c!;
      return [
        el.rect('unit', 'neutral', 0, 0, 1, 1, { filled: false }), el.poly('area', det >= 0 ? 'area' : 'alert', [[0, 0], [a!, c!], [a! + b!, c! + d!], [b!, d!]], Math.abs(det) > 1.5 ? 'area = |det|' : undefined),
        el.vec('col1', 'input', [0, 0], [a!, c!], '(a, c)'), el.vec('col2', 'output', [0, 0], [b!, d!], '(b, d)'),
      ];
    },
    readouts: [[String.raw`ad - bc`, 'area', (p) => p.a! * p.d! - p.b! * p.c!]],
  },
  'partial-fractions': {
    title: 'Two pieces, one curve', desc: 'The pieces A/(x − 1) and B/(x + 2), their sum, and the target (x + 5)/((x − 1)(x + 2)) as a dashed curve.',
    view: [-7, 7, -8, 8],
    params: { A: ['A', -3, 3, 0.1, 1, 'input'], B: ['B', -3, 3, 0.1, 1, 'output'] },
    frames: [[0, 'Start with A = 1 and B = 1. The sum misses the target.', { A: 1, B: 1 }], [4, 'Raise A to 2. The curves agree near x = 1.', { A: 2, B: 1 }], [8, 'Lower B to −1. Now they agree near −2 as well, and so everywhere.', { A: 2, B: -1 }]],
    draw: ({ A, B }) => [
      el.asym('wall', 'x', 1), el.asym('wall.2', 'x', -2), el.fn('target', 'area', (x) => (x + 5) / ((x - 1) * (x + 2)), { breaks: [-2, 1], dashed: true, label: 'target' }),
      el.fn('p1', 'input', (x) => A! / (x - 1), { breaks: [1], opacity: 0.7 }), el.fn('p2', 'output', (x) => B! / (x + 2), { breaks: [-2], opacity: 0.7 }), el.fn('sum', 'slope', (x) => A! / (x - 1) + B! / (x + 2), { breaks: [-2, 1], label: 'sum' }),
    ],
  },
  parabolas: {
    title: 'Equal distances', desc: 'A parabola with its focus, its directrix, and a moving point with its two equal distances.',
    view: [-7, 7, -3.5, 7.5], equal: true,
    params: { p: ['p', 0.3, 3, 0.05, 1, 'input'], x: ['x', -5, 5, 0.05, 3, 'neutral'] },
    drag: [['f', 'Focus', 'input', (q) => [0, q.p!], ([, y]) => ({ p: y })], ['P', 'Point P', 'output', (q) => [q.x!, (q.x! * q.x!) / (4 * q.p!)], ([x]) => ({ x })]],
    frames: [[0, 'P is as far from the focus as from the line below.', { p: 1, x: -4 }], [5, 'It stays that way all along the curve.', { p: 1, x: 4 }], [8, 'Move the focus away: the curve opens wider.', { p: 2.5, x: 4 }], [11, 'Move it close: the curve gets narrow.', { p: 0.4, x: 2 }]],
    draw: ({ p, x }) => {
      const y = (x! * x!) / (4 * p!);
      return [
        el.fn('curve', 'output', (v) => (v * v) / (4 * p!)), el.line('directrix', 'alert', [0, -p!], [1, -p!], 'directrix'), el.seg('toF', 'area', [0, p!], [x!, y], 'PF'), el.seg('toD', 'slope', [x!, y], [x!, -p!], 'PD'),
        el.pt('focus', 'input', [0, p!], 'F'), el.pt('P', 'output', [x!, y], 'P'),
      ];
    },
    readouts: [['PF', 'area', (q) => Math.hypot(q.x!, (q.x! * q.x!) / (4 * q.p!) - q.p!)], ['PD', 'slope', (q) => (q.x! * q.x!) / (4 * q.p!) + q.p!]],
  },
  ellipses: {
    title: 'A string and two pins', desc: 'An ellipse drawn by a string around two foci. The two parts of the string always add up to 2a.',
    view: [-7.5, 7.5, -5.8, 5.8], equal: true,
    params: { a: ['a', 2.5, 6, 0.1, 5, 'area'], c: ['c', 0, 5, 0.1, 3, 'neutral'], th: [String.raw`\theta`, 0, 6.28, 0.01, 1, 'neutral'] },
    drag: [['P', 'Pencil', 'neutral', (p) => { const c = Math.min(p.c!, p.a! - 0.1); return [p.a! * Math.cos(p.th!), Math.sqrt(p.a! ** 2 - c * c) * Math.sin(p.th!)]; }, ([x, y], p) => { const c = Math.min(p.c!, p.a! - 0.1); return { th: (Math.atan2(y / Math.sqrt(p.a! ** 2 - c * c), x / p.a!) + 2 * Math.PI) % (2 * Math.PI) }; }]],
    frames: [[0, 'Pull the string tight and go around.', { a: 5, c: 3, th: 0.3 }], [6, 'One part gets longer as the other gets shorter.', { a: 5, c: 3, th: 5.9 }], [8, 'Move the pins together: a circle.', { a: 5, c: 0, th: 5.9 }], [11, 'Move them far apart: a flat ellipse.', { a: 5, c: 4.6, th: 5.9 }]],
    draw: ({ a, c: c0, th }) => {
      const c = Math.min(c0!, a! - 0.1), b = Math.sqrt(a! * a! - c * c), P = [a! * Math.cos(th!), b * Math.sin(th!)] as const;
      return [
        el.par('curve', 'neutral', (s) => [a! * Math.cos(s), b * Math.sin(s)], [0, 2 * Math.PI]), el.seg('axisA', 'area', [0, 0], [-a!, 0], 'a'), el.seg('axisB', 'slope', [0, 0], [0, -b], 'b'),
        el.seg('d1', 'input', [-c, 0], P), el.seg('d2', 'output', [c, 0], P), el.pt('f1', 'input', [-c, 0], c > 0.8 ? 'F₁' : undefined), el.pt('f2', 'output', [c, 0], c > 0.8 ? 'F₂' : undefined), el.pt('P', 'neutral', P),
      ];
    },
    readouts: [['PF_1', 'input', (p) => p.a! + Math.min(p.c!, p.a! - 0.1) * Math.cos(p.th!)], ['PF_2', 'output', (p) => p.a! - Math.min(p.c!, p.a! - 0.1) * Math.cos(p.th!)]],
  },
  hyperbolas: {
    title: 'The box and its diagonals', desc: 'A hyperbola with its box, its asymptotes, its foci and a moving point with two distances.',
    view: [-9, 9, -6.8, 6.8], equal: true,
    params: { a: ['a', 1, 4.5, 0.1, 3, 'area'], b: ['b', 0.5, 4, 0.1, 2, 'neutral'], u: ['u', -2, 2, 0.02, 1, 'neutral'] },
    drag: [['P', 'Point P', 'neutral', (p) => [p.a! * Math.cosh(p.u!), p.b! * Math.sinh(p.u!)], ([, y], p) => ({ u: Math.asinh(y / p.b!) })]],
    frames: [[0, 'The box is 2a wide and 2b high. Its diagonals guide the curve.', { a: 3, b: 2, u: 0 }], [4, 'Run outward: the curve closes in on the diagonal.', { a: 3, b: 2, u: 1.6 }], [7, 'A taller box makes steeper asymptotes.', { a: 3, b: 3.8, u: 1.2 }], [10, 'A narrow box opens the branches wide.', { a: 1.2, b: 3, u: 1.2 }]],
    draw: ({ a, b, u }) => {
      const c = Math.hypot(a!, b!), P = [a! * Math.cosh(u!), b! * Math.sinh(u!)] as const;
      return [
        el.rect('box', 'neutral', -a!, -b!, 2 * a!, 2 * b!, { filled: false }), el.line('lines.1', 'alert', [0, 0], [a!, b!], { dashed: true }), el.line('lines.2', 'alert', [0, 0], [a!, -b!], { dashed: true }),
        el.par('curve.r', 'neutral', (s) => [a! * Math.cosh(s), b! * Math.sinh(s)], [-3.6, 3.6]), el.par('curve.l', 'neutral', (s) => [-a! * Math.cosh(s), b! * Math.sinh(s)], [-3.6, 3.6]),
        el.seg('axisA', 'area', [0, 0], [a!, 0], 'a'), el.seg('d1', 'input', [-c, 0], P), el.seg('d2', 'output', [c, 0], P), el.pt('f1', 'input', [-c, 0], 'F₁'), el.pt('f2', 'output', [c, 0], 'F₂'), el.pt('P', 'neutral', P, 'P'),
      ];
    },
    readouts: [['PF_1', 'input', (p) => Math.hypot(p.a!, p.b!) * Math.cosh(p.u!) + p.a!], ['PF_2', 'output', (p) => Math.hypot(p.a!, p.b!) * Math.cosh(p.u!) - p.a!]],
  },
};
