import { el, type SceneDef } from '../../authoring';

const r2 = String.raw;
export const visuals: Record<string, SceneDef> = {
  functions: {
    title: 'The vertical line test', desc: 'A vertical line scans a curve and marks every point it meets. Part 1 is a function, part 2 is a sideways parabola.',
    view: [-5, 7, -4.5, 5.5],
    params: { part: [r2`\text{curve}`, 1, 2, 1, 1, 'neutral', 'integer'], x: ['x', -3, 5, 0.05, 1, 'input'] },
    drag: [['x', 'Input x', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [[0, 'Pick an input. The line meets the curve once.', { part: 1, x: -2.5 }], [4, 'Every input gives exactly one output. This is a function.', { part: 1, x: 3 }], [5, 'Another curve: left of −2 the line misses it.', { part: 2, x: -3 }], [9, 'Now one input has two outputs. This is not a function.', { part: 2, x: 4 }]],
    draw: ({ part, x }) => {
      const s = Math.sqrt(Math.max(0, 2 * x! + 4));
      return part! < 1.5
        ? [el.fn('curve', 'output', (v) => v * v / 2 - 2, 'y = f(x)'), el.line('scan', 'input', [x!, 0], [x!, 1], { dashed: true }), el.seg('level', 'output', [0, x! * x! / 2 - 2], [x!, x! * x! / 2 - 2], { dashed: true }), el.pt('hit', 'output', [x!, x! * x! / 2 - 2], 'one output')]
        : [el.par('curve', 'output', (v) => [v * v / 2 - 2, v], [-5, 5], 'x = ½y² − 2'), el.line('scan', 'input', [x!, 0], [x!, 1], { dashed: true }), x! >= -2 && el.pt('hit.1', 'alert', [x!, s]), x! >= -2 && el.pt('hit.2', 'alert', [x!, -s])];
    },
  },
  'domain-range': {
    title: 'Two shadows of one graph', desc: 'The curve y = √(x − h) + k with its shadow on the horizontal axis and its shadow on the vertical axis.',
    view: [-6, 9, -4, 7],
    params: { h: ['h', -4, 4, 0.1, -2, 'input'], k: ['k', -3, 4, 0.1, 1, 'slope'], x: ['x', -4, 8.5, 0.05, 2, 'neutral'] },
    drag: [['corner', 'Corner (h, k)', 'output', (p) => [p.h!, p.k!], ([h, k]) => ({ h, k })]],
    frames: [[0, 'The curve starts at the corner (h, k).', { h: -2, k: 1, x: -2 }], [4, 'A point runs along it. Its shadows run along both axes.', { h: -2, k: 1, x: 8 }], [7, 'Move the corner right: the domain starts later.', { h: 2, k: 1, x: 8 }], [10, 'Move it down: the range starts lower.', { h: 2, k: -2, x: 8 }]],
    draw: ({ h, k, x }) => {
      const v = Math.max(x!, h!), y = Math.sqrt(v - h!) + k!;
      return [
        el.fn('curve', 'output', (u) => (u >= h! ? Math.sqrt(u - h!) + k! : NaN)), el.vec('domain', 'input', [h!, 0], [8.8, 0], 'domain'), el.pt('domain.end', 'input', [h!, 0]),
        el.vec('range', 'slope', [0, k!], [0, 6.8], 'range'), el.pt('range.end', 'slope', [0, k!]),
        el.seg('ray.x', 'input', [v, y], [v, 0], { dashed: true }), el.seg('ray.y', 'slope', [v, y], [0, y], { dashed: true }), el.pt('p', 'neutral', [v, y]),
      ];
    },
  },
  piecewise: {
    title: 'Two rules, one border', desc: 'The rule x + 2 on the left of 1 and the rule k − x from 1 on, with a probe that moves across.',
    view: [-5, 7, -3, 7.5],
    params: { k: ['k', 1, 7, 0.1, 6, 'output'], x: ['x', -4, 6, 0.05, -1, 'input'] },
    drag: [['x', 'Probe', 'input', (p) => [p.x!, 0], ([x]) => ({ x })], ['k', 'Right piece', 'output', (p) => [1, p.k! - 1], ([, y]) => ({ k: y + 1 })]],
    frames: [[0, 'Left of 1, the cyan rule is in charge.', { k: 6, x: -3 }], [4, 'From 1 on, the amber rule takes over.', { k: 6, x: 4 }], [7, 'Lower the right piece. The gap shrinks.', { k: 4, x: 4 }], [9, 'At k = 4 both rules agree at the border and the graph has no jump.', { k: 4, x: 1 }]],
    draw: ({ k, x }) => {
      const y = x! < 1 ? x! + 2 : k! - x!, closed = Math.abs(k! - 4) < 0.05;
      return [
        el.fn('left', 'input', (v) => (v < 1 ? v + 2 : NaN), 'x + 2'), el.fn('right', 'output', (v) => (v >= 1 ? k! - v : NaN), 'k − x'),
        !closed && el.seg('gap', 'alert', [1, 3], [1, k! - 1], { dashed: true, label: 'jump' }), !closed && el.hole('left.end', 'input', [1, 3]), el.pt('right.end', 'output', [1, k! - 1]),
        el.seg('probe.line', 'neutral', [x!, 0], [x!, y], { dashed: true }), el.pt('probe', x! < 1 ? 'input' : 'output', [x!, y], 'f(x)'),
      ];
    },
    readouts: [[r2`\text{jump}`, 'alert', (p) => p.k! - 4]],
  },
  'rate-of-change': {
    title: 'The secant line', desc: 'A cubic curve with two movable points, the line through them, and its rise and run.',
    view: [-4, 5, -3, 7],
    params: { a: ['a', -3, 4, 0.05, -1, 'input'], b: ['b', -3, 4, 0.05, 3, 'input'] },
    drag: [['a', 'First input', 'input', (p) => [p.a!, 0], ([x]) => ({ a: x })], ['b', 'Second input', 'input', (p) => [p.b!, 0], ([x]) => ({ b: x })]],
    frames: [[0, 'Two inputs, two points, one line.', { a: -1, b: 3 }], [3, 'Here the outputs are equal, so the average rate is 0.', { a: -2, b: 2 }], [6, 'Bring the second point closer.', { a: 1, b: 2 }], [9, 'Very close, the secant shows the direction of the curve.', { a: 1, b: 1.1 }]],
    draw: ({ a, b }) => {
      const f = (x: number) => (x ** 3) / 4 - x + 2, same = Math.abs(b! - a!) < 0.02, m = same ? 0.75 * a! * a! - 1 : (f(b!) - f(a!)) / (b! - a!);
      return [
        el.fn('curve', 'neutral', f, 'f'), el.fn('secant', 'slope', (x) => f(a!) + m * (x - a!), 'secant'),
        !same && el.seg('run', 'input', [a!, f(a!)], [b!, f(a!)], 'b − a'), !same && el.seg('rise', 'output', [b!, f(a!)], [b!, f(b!)], 'f(b) − f(a)'), el.pt('pa', 'neutral', [a!, f(a!)]), el.pt('pb', 'neutral', [b!, f(b!)]),
      ];
    },
    readouts: [[r2`\text{rate}`, 'slope', ({ a, b }) => (Math.abs(b! - a!) < 0.02 ? 0.75 * a! * a! - 1 : ((b! ** 3 - a! ** 3) / 4 - b! + a!) / (b! - a!))]],
  },
  composition: {
    title: 'Through two machines', desc: 'A path from x to the graph of g, across to the line y = x, on to the graph of f, and back above x.',
    view: [-4, 6, -3.5, 6.5], equal: true,
    params: { x: ['x', -2, 4.4, 0.05, 3, 'input'], c: ['c', -1, 2, 0.1, 1, 'area'] },
    drag: [['x', 'Input x', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [[0, 'Start at x. Go up to g, then across to the diagonal. The output of g becomes an input.', { x: 3, c: 1 }], [4, 'From there go to f, and carry the height back above x.', { x: 4, c: 1 }], [8, 'As x moves, the emerald points draw the graph of f(g(x)).', { x: -1.5, c: 1 }], [11, 'Change g and the whole composition moves.', { x: -1.5, c: 0 }]],
    draw: ({ x, c }) => {
      const u = x! - c!, y = u * u / 2;
      return [
        el.fn('diag', 'neutral', (v) => v, { dashed: true, label: 'y = x' }), el.fn('gcurve', 'area', (v) => v - c!, 'g'), el.fn('fcurve', 'output', (v) => v * v / 2, 'f'), el.fn('whole', 'slope', (v) => (v - c!) ** 2 / 2, { opacity: 0.55, label: 'f(g(x))' }),
        el.vec('inner.1', 'area', [x!, 0], [x!, u]), el.vec('inner.2', 'area', [x!, u], [u, u]), el.vec('out.1', 'output', [u, u], [u, y]), el.vec('out.2', 'output', [u, y], [x!, y]), el.pt('in', 'input', [x!, 0], 'x'), el.pt('whole.p', 'slope', [x!, y]),
      ];
    },
    readouts: [['g(x)', 'area', (p) => p.x! - p.c!], ['f(g(x))', 'output', (p) => (p.x! - p.c!) ** 2 / 2]],
  },
  transformations: {
    title: 'The transformation sandbox', desc: 'The gray parent curve √x and its image a√(b(x − h)) + k, with a corner that can be dragged.',
    view: [-7, 8, -5, 6],
    params: { a: ['a', -3, 3, 0.1, 1, 'output'], b: ['b', -3, 3, 0.1, 1, 'input'], h: ['h', -4, 4, 0.1, 0, 'input'], k: ['k', -4, 4, 0.1, 0, 'area'] },
    drag: [['corner', 'Corner (h, k)', 'output', (p) => [p.h!, p.k!], ([h, k]) => ({ h, k })]],
    frames: [[0, 'The parent curve √x.', { a: 1, b: 1, h: 0, k: 0 }], [3, 'Shift: 2 to the right and 1 up.', { a: 1, b: 1, h: 2, k: 1 }], [6, 'Stretch the outputs by 2.', { a: 2, b: 1, h: 2, k: 1 }], [9, 'A negative a flips it over.', { a: -1, b: 1, h: 2, k: 1 }], [12, 'A negative b flips it left and right.', { a: -1, b: -1, h: 2, k: 1 }]],
    draw: ({ a, b, h, k }) => {
      const at = (v: number) => a! * Math.sqrt(b! * (v - h!)) + k!, q = Math.abs(b!) > 0.04 ? 1 / b! + h! : null;
      return [
        el.fn('parent', 'neutral', (v) => Math.sqrt(v), { dashed: true, label: '√x' }), el.fn('curve', 'output', (v) => (b! * (v - h!) >= 0 ? at(v) : NaN)),
        el.seg('h', 'input', [0, 0], [h!, 0], Math.abs(h!) > 0.4 ? 'h' : undefined), el.seg('k', 'area', [h!, 0], [h!, k!], Math.abs(k!) > 0.4 ? 'k' : undefined), el.pt('parent.p', 'neutral', [1, 1]),
        q !== null && el.pt('b', 'input', [q, k!]), q !== null && el.seg('a', 'output', [q, k!], [q, a! + k!], Math.abs(a!) > 0.4 ? 'a' : undefined),
      ];
    },
  },
  inverses: {
    title: 'Fold along the diagonal', desc: 'The curve y = ½x² − 1 for x ≥ 0 and its mirror image in the line y = x.',
    view: [-3, 7, -2.5, 6.5], equal: true,
    params: { a: ['a', 0, 3.6, 0.05, 2, 'input'], fold: [r2`\text{fold}`, 0, 1, 0.01, 0, 'output'] },
    drag: [['p', 'Point on f', 'input', (p) => [p.a!, p.a! ** 2 / 2 - 1], ([x]) => ({ a: x })]],
    frames: [[0, 'A curve that passes the horizontal line test.', { a: 2.5, fold: 0 }], [5, 'Fold the plane along y = x. The curve swings over.', { a: 2.5, fold: 1 }], [9, 'Each point (a, b) on f matches a point (b, a) on the inverse.', { a: 1, fold: 1 }], [12, 'Where the curve meets the diagonal, both agree.', { a: 2.73, fold: 1 }]],
    draw: ({ a, fold }) => {
      const c = Math.cos(Math.PI * fold!), f = (x: number) => x * x / 2 - 1, turn = (x: number, y: number) => [(x + y) / 2 + c * (x - y) / 2, (x + y) / 2 - c * (x - y) / 2] as const;
      return [
        el.fn('mirror', 'neutral', (x) => x, { dashed: true, label: 'y = x' }), el.fn('f', 'input', (x) => (x >= 0 ? f(x) : NaN), 'f'), fold! > 0.01 && el.par('inv', 'output', (x) => [...turn(x, f(x))], [0, 4.2], fold! > 0.97 ? 'inverse' : undefined),
        fold! > 0.01 && el.seg('link', 'neutral', [a!, f(a!)], turn(a!, f(a!)), { dashed: true }), el.pt('p', 'input', [a!, f(a!)], '(a, b)'), fold! > 0.01 && el.pt('q', 'output', turn(a!, f(a!)), fold! > 0.97 && Math.abs(a! - 2.73) > 0.3 ? '(b, a)' : undefined),
      ];
    },
  },
};
