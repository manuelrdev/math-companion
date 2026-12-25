import { el, type SceneDef, type SceneElement } from '../../authoring';

const D = Math.PI / 180, TAU = 2 * Math.PI, OX = -1.9;
const LEFT = (x: number) => (Math.sin(x) ** 2) / (1 - Math.cos(x));
const CLAIMS = [(x: number) => 1 + Math.cos(x), (x: number) => 1 + Math.sin(x), (x: number) => 2 * Math.cos(x / 2)];

export const visuals: Record<string, SceneDef> = {
  'fundamental-identities': {
    title: 'Two squares, one area', desc: 'A right triangle with hypotenuse 1 and squares on both legs, whose areas add to 1.',
    view: [-0.9, 2.1, -1.1, 1.15], equal: true,
    params: { th: [String.raw`\theta`, 5, 85, 1, 35, 'neutral', 'degrees'] },
    drag: [['P', 'Turn the angle', 'neutral', (p) => [Math.cos(p.th! * D), Math.sin(p.th! * D)], ([x, y]) => ({ th: Math.atan2(y, x) / D })]],
    frames: [[0, 'At 35° the cosine square is larger.', { th: 35 }], [4, 'At 45° both have area 1/2.', { th: 45 }], [8, 'At 70° almost everything is in the sine square.', { th: 70 }]],
    draw: ({ th }) => {
      const c = Math.cos(th! * D), s = Math.sin(th! * D);
      return [el.rect('cos2', 'input', 0, -c, c, c, 'cos²θ'), el.rect('sin2', 'output', c, 0, s, s, 'sin²θ'), el.seg('hyp', 'neutral', [0, 0], [c, s], '1'), el.seg('adj', 'input', [0, 0], [c, 0]), el.seg('opp', 'output', [c, 0], [c, s]), el.arc('angle', 'neutral', [0, 0], 0.18, [0, th! * D])];
    },
    readouts: [[String.raw`\cos^2\theta`, 'input', (p) => Math.cos(p.th! * D) ** 2], [String.raw`\sin^2\theta`, 'output', (p) => Math.sin(p.th! * D) ** 2], [String.raw`\text{sum}`, 'neutral', () => 1]],
  },
  verifying: {
    title: 'Test a claim', desc: 'The left side of a claimed identity, three possible right sides, and a probe that shows the gap.',
    view: [-1, 7, -2.4, 2.6],
    params: { k: [String.raw`\text{claim}`, 1, 3, 1, 2, 'output', 'integer'], x: ['x', 0.2, 6.2, 0.05, 2, 'input'] },
    drag: [['x', 'Probe', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [[0, 'Claim 2: 1 + sin x. The curves part at once.', { k: 2, x: 2 }], [4, 'At one point they meet. That proves nothing.', { k: 2, x: 0.8 }], [5, 'Claim 3: 2cos(x/2). Near 0 it looks right.', { k: 3, x: 0.6 }], [9, 'But a little farther there is a gap.', { k: 3, x: 3.8 }], [10, 'Claim 1: 1 + cos x.', { k: 1, x: 0.8 }], [14, 'No gap at any x. Now it is worth looking for a proof.', { k: 1, x: 5.5 }]],
    draw: ({ k, x }) => {
      const g = CLAIMS[Math.min(2, Math.max(0, Math.round(k!) - 1))]!, a = LEFT(x!), b = g(x!);
      return [el.fn('right', 'output', g, 'claim'), el.fn('left', 'input', LEFT, { label: 'left side', dashed: true, breaks: [0, TAU] }), el.seg('probe', 'neutral', [x!, 0], [x!, a], { dashed: true, opacity: 0.5 }), el.seg('gap', 'alert', [x!, a], [x!, b], Math.abs(a - b) > 0.35 ? 'gap' : undefined), el.pt('left.p', 'input', [x!, a]), el.pt('right.p', 'output', [x!, b])];
    },
    readouts: [[String.raw`\text{gap}`, 'alert', (p) => Math.abs(LEFT(p.x!) - CLAIMS[Math.min(2, Math.max(0, Math.round(p.k!) - 1))]!(p.x!))]],
  },
  'sum-difference': {
    title: 'Two stacked triangles', desc: 'A triangle with angle β stands on a ray at angle α. The height of its top corner is sin(α + β), made of two pieces.',
    view: [-0.35, 1.55, -0.18, 1.24], equal: true,
    params: { a: [String.raw`\alpha`, 5, 60, 1, 35, 'neutral', 'degrees'], b: [String.raw`\beta`, 5, 60, 1, 30, 'neutral', 'degrees'] },
    drag: [['P', 'Top corner', 'area', (p) => [Math.cos((p.a! + p.b!) * D), Math.sin((p.a! + p.b!) * D)], ([x, y], p) => ({ b: Math.atan2(y, x) / D - p.a! })]],
    frames: [[0, 'First triangle: angle α, hypotenuse cos β.', { a: 35, b: 30 }], [4, 'Open β: the emerald piece grows.', { a: 35, b: 50 }], [8, 'Open α: the amber piece grows.', { a: 55, b: 30 }], [11, 'With α + β = 90° the total height is 1.', { a: 50, b: 40 }]],
    draw: ({ a, b }) => {
      const A = a! * D, B = b! * D, P = [Math.cos(A + B), Math.sin(A + B)] as const, Q = [Math.cos(B) * Math.cos(A), Math.cos(B) * Math.sin(A)] as const;
      return [
        el.par('circle', 'neutral', (s) => [Math.cos(s), Math.sin(s)], [0, Math.PI / 2 + 0.25], { opacity: 0.4 }), el.seg('radius', 'neutral', [0, 0], P, '1'), el.seg('first', 'area', [0, 0], Q, 'cos β'), el.seg('second', 'alert', Q, P, 'sin β'),
        el.seg('low', 'output', [Q[0], 0], Q, 'sin α cos β'), el.seg('high', 'slope', [Q[0], Q[1]], [Q[0], P[1]], 'cos α sin β'), el.seg('top', 'neutral', P, [Q[0], P[1]], { dashed: true }), el.seg('drop', 'neutral', P, [P[0], 0], { dashed: true, opacity: 0.5 }),
        el.arc('alpha', 'neutral', [0, 0], 0.22, [0, A], 'α'), el.arc('beta', 'neutral', [0, 0], 0.32, [A, A + B], 'β'), el.pt('P', 'neutral', P),
      ];
    },
    readouts: [[String.raw`\sin\alpha\cos\beta`, 'output', (p) => Math.sin(p.a! * D) * Math.cos(p.b! * D)], [String.raw`\cos\alpha\sin\beta`, 'slope', (p) => Math.cos(p.a! * D) * Math.sin(p.b! * D)], [String.raw`\sin(\alpha + \beta)`, 'neutral', (p) => Math.sin((p.a! + p.b!) * D)]],
  },
  'double-half': {
    title: 'One area, computed twice', desc: 'A triangle with two unit sides and the angle 2θ between them, cut in half by the horizontal axis.',
    view: [-1.5, 1.9, -1.25, 1.25], equal: true,
    params: { th: [String.raw`\theta`, 5, 85, 1, 35, 'neutral', 'degrees'] },
    drag: [['P', 'Open the angle', 'area', (p) => [Math.cos(p.th! * D), Math.sin(p.th! * D)], ([x, y]) => ({ th: Math.atan2(Math.abs(y), x) / D })]],
    frames: [[0, 'Two unit sides with the angle 2θ between them.', { th: 20 }], [4, 'The area is largest at 2θ = 90°.', { th: 45 }], [8, 'Open further and the triangle gets flat again.', { th: 75 }]],
    draw: ({ th }) => {
      const c = Math.cos(th! * D), s = Math.sin(th! * D);
      return [el.circle('circle', 'neutral', [0, 0], 1, { opacity: 0.4 }), el.poly('tri', 'area', [[0, 0], [c, s], [c, -s]]), el.seg('cos', 'input', [0, 0], [c, 0], c > 0.35 ? 'cos θ' : undefined), el.seg('sin', 'output', [c, 0], [c, s], s > 0.25 ? 'sin θ' : undefined), el.seg('sin.low', 'output', [c, 0], [c, -s]), el.arc('t2', 'neutral', [0, 0], 0.2, [-th! * D, th! * D], '2θ')];
    },
    readouts: [[String.raw`\sin\theta\cos\theta`, 'area', (p) => Math.sin(p.th! * D) * Math.cos(p.th! * D)], [String.raw`\tfrac{1}{2}\sin 2\theta`, 'area', (p) => Math.sin(2 * p.th! * D) / 2]],
  },
  equations: {
    title: 'Solution finder', desc: 'The wave sin(kx) with a horizontal level c. Solutions are marked on the wave and as directions on a circle.',
    view: [-3.2, 6.8, -2.6, 2.6], equal: true,
    params: { k: ['k', 1, 4, 1, 1, 'slope', 'integer'], c: ['c', -1, 1, 0.01, 0.5, 'output'] },
    drag: [['level', 'Move the level', 'output', () => [6.5, 0], ([, y]) => ({ c: y })]],
    frames: [[0, 'sin x = 1/2: two solutions in one turn.', { k: 1, c: 0.5 }], [4, 'Raise the level to 1: they merge into one.', { k: 1, c: 1 }], [5, 'sin 2x = 1/2: twice as many.', { k: 2, c: 0.5 }], [9, 'sin 3x: six.', { k: 3, c: 0.5 }], [13, 'A negative level moves them to the lower halves.', { k: 3, c: -0.7 }]],
    draw: ({ k, c }) => {
      const n = Math.max(1, Math.round(k!)), a = Math.asin(Math.max(-1, Math.min(1, c!))), out: SceneElement[] = [
        el.circle('unit', 'neutral', [OX, 0], 1), el.fn('wave', 'slope', (x) => (x >= 0 && x <= TAU ? Math.sin(n * x) : NaN), n === 1 ? 'sin x' : `sin ${n}x`), el.seg('level', 'output', [0, c!], [6.5, c!], { label: 'c', dashed: true }),
      ];
      for (let j = 0; j < n; j++) [a, Math.PI - a].forEach((v, i) => {
        const x = (((v + TAU * j) / n) % TAU + TAU) % TAU, id = `${i ? 'b' : 'a'}${j}`;
        out.push(el.seg(`sol.ray${id}`, 'slope', [OX, 0], [OX + Math.cos(x), Math.sin(x)], { opacity: 0.6 }), el.pt(`sol.c${id}`, 'slope', [OX + Math.cos(x), Math.sin(x)]), el.pt(`sol.w${id}`, 'slope', [x, c!]));
      });
      return out;
    },
  },
};
