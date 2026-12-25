import { el, type SceneDef } from '../../authoring';

const D = Math.PI / 180;
/** Spiral that shows more than one turn. */
const spiral = (id: string, a: number) => el.par(id, 'area', (s) => { const r = 1 + 0.12 * Math.abs(s); return [r * Math.cos(s), r * Math.sin(s)]; }, a >= 0 ? [0, Math.max(a, 0.001)] : [a, 0]);

export const visuals: Record<string, SceneDef> = {
  angles: {
    title: 'An arm that turns', desc: 'An arm turning from the positive horizontal axis, with an arc for the total turn and the reference angle.',
    view: [-5.5, 5.5, -4.2, 4.2], equal: true,
    params: { th: [String.raw`\theta`, -360, 720, 1, 50, 'area', 'degrees'] },
    drag: [['arm', 'Turn the arm', 'output', (p) => [3.6 * Math.cos(p.th! * D), 3.6 * Math.sin(p.th! * D)], ([x, y], p) => { const now = Math.atan2(y, x) / D, k = Math.round((p.th! - now) / 360); return { th: now + 360 * k }; }]],
    frames: [[0, 'Counterclockwise turns are positive.', { th: 50 }], [5, 'One full turn later the arm is back in the same place.', { th: 410 }], [8, 'At 150° the arm is 30° away from the horizontal axis.', { th: 150 }], [11, 'Clockwise turns are negative.', { th: -60 }]],
    draw: ({ th }) => {
      const a = th! * D, tip = [3.6 * Math.cos(a), 3.6 * Math.sin(a)] as const, near = Math.round(a / Math.PI) * Math.PI;
      return [
        el.vec('start', 'input', [0, 0], [3.6, 0], 'start'), el.vec('arm', 'output', [0, 0], tip), spiral('turn', a),
        Math.abs(a - near) > 0.05 && el.arc('ref', 'output', [0, 0], 0.7, a < near ? [a, near] : [near, a]), el.seg('ref.drop', 'output', tip, [tip[0], 0], { dashed: true }),
      ];
    },
    readouts: [[String.raw`\theta`, 'area', (p) => Math.round(p.th!)], [String.raw`\theta_r`, 'output', (p) => { const a = ((Math.round(p.th!) % 180) + 180) % 180; return a > 90 ? 180 - a : a; }]],
  },
  radians: {
    title: 'Wrap the radius', desc: 'A circle with its radius laid along the rim again and again. Each piece covers one radian.',
    view: [-5.6, 5.6, -4.3, 4.3], equal: true,
    params: { th: [String.raw`\theta`, 0, 6.28, 0.01, 1, 'area'], r: ['r', 1, 4, 0.1, 3, 'input'] },
    drag: [['tip', 'Open the angle', 'output', (p) => [p.r! * Math.cos(p.th!), p.r! * Math.sin(p.th!)], ([x, y]) => ({ th: (Math.atan2(y, x) + 2 * Math.PI) % (2 * Math.PI) })]],
    frames: [[0, 'Start with the radius.', { th: 0, r: 3 }], [3, 'Lay it along the rim: 1 radian, about 57.3°.', { th: 1, r: 3 }], [7, 'Three radii do not quite reach half a turn. It takes π of them.', { th: Math.PI, r: 3 }], [11, 'The full turn takes 2π radii, a little more than six.', { th: 6.28, r: 3 }], [14, 'A smaller circle, but the same angles.', { th: 2, r: 1.6 }]],
    draw: ({ th, r }) => {
      const n = Math.floor(th! + 1e-9), P = (a: number) => [r! * Math.cos(a), r! * Math.sin(a)] as const;
      return [
        el.circle('rim', 'neutral', [0, 0], r!, { opacity: 0.5 }), el.seg('radius', 'input', [0, 0], [r!, 0], 'r'), el.seg('radius.end', 'input', [0, 0], P(th!)),
        th! > 0.02 && el.arc('arc', 'output', [0, 0], r!, [0, th!], th! > 0.6 ? 's' : undefined), ...Array.from({ length: n }, (_, i) => el.pt(`arc.m${i + 1}`, 'output', P(i + 1), `${i + 1}`)), th! > 0.02 && el.arc('angle', 'area', [0, 0], r! * 0.28, [0, th!], 'θ'),
      ];
    },
    readouts: [['s', 'output', (p) => p.r! * p.th!], [String.raw`s / r`, 'area', (p) => p.th!], [String.raw`\text{degrees}`, 'area', (p) => p.th! / D]],
  },
  'arcs-sectors': {
    title: 'A slice of a circle', desc: 'A sector with angle θ and radius r, its arc and its area.',
    view: [-5.8, 5.8, -4.4, 4.4], equal: true,
    params: { th: [String.raw`\theta`, 0.05, 6.28, 0.01, 1.57, 'input'], r: ['r', 1, 4, 0.1, 3, 'neutral'] },
    drag: [['tip', 'Open the slice', 'output', (p) => [p.r! * Math.cos(p.th!), p.r! * Math.sin(p.th!)], ([x, y]) => ({ th: Math.max(0.05, (Math.atan2(y, x) + 2 * Math.PI) % (2 * Math.PI)), r: Math.hypot(x, y) })]],
    frames: [[0, 'A quarter of the circle: a quarter of the rim and of the area.', { th: 1.57, r: 3 }], [4, 'Half as much again: arc and area grow in step.', { th: 2.36, r: 3 }], [8, 'Now halve the radius. The arc halves, the area drops to a quarter.', { th: 2.36, r: 1.5 }], [11, 'A thin slice looks like a triangle.', { th: 0.25, r: 4 }]],
    draw: ({ th, r }) => {
      const n = 60, pts = Array.from({ length: n + 1 }, (_, i) => [r! * Math.cos((th! * i) / n), r! * Math.sin((th! * i) / n)] as const);
      return [el.circle('rim', 'neutral', [0, 0], r!, { opacity: 0.4 }), el.poly('sector', 'area', [[0, 0], ...pts], th! * r! > 3 ? 'A' : undefined), el.arc('arc', 'output', [0, 0], r!, [0, th!], th! > 0.6 ? 's' : undefined), el.arc('angle', 'input', [0, 0], r! * 0.25, [0, th!]), el.seg('r', 'neutral', [0, 0], [r!, 0], 'r')];
    },
    readouts: [['s', 'output', (p) => p.r! * p.th!], ['A', 'area', (p) => (p.r! ** 2 * p.th!) / 2]],
  },
  'right-triangles': {
    title: 'Same angle, same ratios', desc: 'A right triangle with a movable angle and size. The three ratios depend only on the angle.',
    view: [-1, 9.5, -1.2, 7.4], equal: true,
    params: { th: [String.raw`\theta`, 10, 75, 0.5, 35, 'neutral', 'degrees'], s: [String.raw`\text{size}`, 2, 8, 0.1, 6, 'area'] },
    drag: [['tip', 'Top corner', 'area', (p) => [p.s! * Math.cos(p.th! * D), p.s! * Math.sin(p.th! * D)], ([x, y]) => ({ th: Math.atan2(y, x) / D, s: Math.hypot(x, y) })]],
    frames: [[0, 'A small triangle with an angle of 35°.', { th: 35, s: 3 }], [4, 'Make it larger. The sides grow, the ratios do not.', { th: 35, s: 8 }], [8, 'Open the angle: the sine rises and the cosine falls.', { th: 65, s: 7 }], [11, 'At 45° both legs are equal.', { th: 45, s: 7 }]],
    draw: ({ th, s }) => {
      const x = s! * Math.cos(th! * D), y = s! * Math.sin(th! * D), q = 0.3;
      return [
        el.poly('fill', 'neutral', [[0, 0], [x, 0], [x, y]]), el.seg('adj', 'input', [0, 0], [x, 0], 'adjacent'), el.seg('opp', 'output', [x, 0], [x, y], 'opposite'), el.seg('hyp', 'area', [0, 0], [x, y], 'hypotenuse'),
        el.arc('angle', 'neutral', [0, 0], 0.9, [0, th! * D], 'θ'), el.poly('right', 'neutral', [[x - q, 0], [x - q, q], [x, q], [x, 0]], { filled: false }),
      ];
    },
    readouts: [[String.raw`\sin\theta`, 'output', (p) => Math.sin(p.th! * D)], [String.raw`\cos\theta`, 'input', (p) => Math.cos(p.th! * D)], [String.raw`\tan\theta`, 'slope', (p) => Math.tan(p.th! * D)]],
  },
  'special-triangles': {
    title: 'Two halves worth knowing', desc: 'Half of an equilateral triangle (30-60-90) or half of a square (45-45-90), with adjustable size.',
    view: [-5.5, 6.5, -1.2, 7.4], equal: true,
    params: { kind: [String.raw`\text{shape}`, 1, 2, 1, 1, 'neutral', 'integer'], a: ['a', 1, 3.8, 0.1, 2, 'input'] },
    drag: [['a', 'Size a', 'input', (p) => [p.a!, 0], ([x]) => ({ a: x })]],
    frames: [[0, 'An equilateral triangle, cut in half.', { kind: 1, a: 2 }], [4, 'At any size, the hypotenuse is twice the short leg.', { kind: 1, a: 3.5 }], [5, 'A square, cut along its diagonal.', { kind: 2, a: 2 }], [9, 'The legs are equal and the diagonal is √2 times as long.', { kind: 2, a: 3.8 }]],
    draw: ({ kind, a }) => {
      const h = kind! < 1.5 ? a! * Math.sqrt(3) : a!, q = 0.28;
      return [
        kind! < 1.5 ? el.poly('ghost', 'neutral', [[-a!, 0], [a!, 0], [0, h]], { filled: false }) : el.rect('ghost', 'neutral', 0, 0, a!, a!, { filled: false }),
        el.poly('fill', 'neutral', [[0, 0], [a!, 0], [0, h]]), el.seg('short', 'input', [0, 0], [a!, 0], 'a'), el.seg('long', 'output', [0, 0], [0, h], kind! < 1.5 ? 'a√3' : 'a'), el.seg('hyp', 'area', [a!, 0], [0, h], kind! < 1.5 ? '2a' : 'a√2'),
        el.arc('A1', 'neutral', [a!, 0], 0.7, kind! < 1.5 ? [(2 * Math.PI) / 3, Math.PI] : [(3 * Math.PI) / 4, Math.PI], kind! < 1.5 ? '60°' : '45°'), el.poly('right', 'neutral', [[0, 0], [q, 0], [q, q], [0, q]], { filled: false }),
      ];
    },
  },
  inclination: {
    title: 'Slope is a tangent', desc: 'A line through the origin at an adjustable angle, with a slope triangle of run 1 scaled by 2.',
    view: [-6, 6, -4.5, 4.5], equal: true,
    params: { th: [String.raw`\theta`, 0, 179, 0.5, 40, 'area', 'degrees'] },
    drag: [['tip', 'Tilt the line', 'slope', (p) => [3 * Math.cos(p.th! * D), 3 * Math.sin(p.th! * D)], ([x, y]) => ({ th: Math.min(179, Math.max(0, Math.atan2(Math.max(0, y), x) / D)) })]],
    frames: [[0, 'A gentle slope.', { th: 15 }], [3, 'At 45° rise equals run.', { th: 45 }], [6, 'Toward 90° the slope grows without limit.', { th: 78 }], [9, 'Past 90° the line falls and the slope is negative.', { th: 135 }]],
    draw: ({ th }) => {
      const a = th! * D, m = Math.tan(a), run = Math.abs(m) < 2 ? 2 : 4 / Math.abs(m), up = Math.abs(th! - 90) < 0.4;
      return [
        el.line('line', 'slope', [0, 0], [Math.cos(a), Math.sin(a)]), !up && el.seg('run', 'input', [0, 0], [run, 0], run > 0.7 ? 'run' : undefined), !up && el.seg('rise', 'output', [run, 0], [run, run * m], Math.abs(run * m) > 0.7 ? 'rise' : undefined),
        el.arc('angle', 'area', [0, 0], 0.9, [0, Math.max(a, 0.01)], 'θ'),
      ];
    },
    readouts: [[String.raw`m = \tan\theta`, 'slope', (p) => (Math.abs(p.th! - 90) < 0.4 ? NaN : Math.tan(p.th! * D))]],
  },
};
