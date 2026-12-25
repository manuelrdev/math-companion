import { el, type SceneDef, type SceneElement } from '../../authoring';

const E = Math.E, HALF = Math.PI / 2;
const flow = (k: number, T: number, y0: number) => (x: number) => T + (y0 - T) * Math.exp(k * x);
/** Points along a curve from the origin and back, for a sector. */
const sector = (at: (u: number) => [number, number], u: number): [number, number][] => [[0, 0], ...Array.from({ length: 33 }, (_, i) => at((u * i) / 32))];

export const visuals: Record<string, SceneDef> = {
  'ln-as-integral': {
    title: 'Sliding an area', desc: 'The curve 1/t with a fixed region from 1 to a, and a second region that slides along the curve and keeps its area.',
    view: [-0.4, 9.6, -0.15, 1.45],
    params: { m: [String.raw`\text{slide}`, 0, 1, 0.01, 0, 'slope'], a: ['a', 1.2, 3, 0.05, 2, 'area'], b: ['b', 1.2, 3, 0.05, 2.5, 'input'] },
    frames: [[0, 'The area from 1 to b is ln b.', { m: 0, a: 2, b: 2.5 }], [7, 'Slide it to the right: wider and lower, with the same area.', { m: 1, a: 2, b: 2.5 }], [11, 'Together, the regions reach from 1 to ab.', { m: 1, a: 3, b: 2.5 }], [15, 'So ln(ab) = ln a + ln b.', { m: 1, a: 3, b: 3 }]],
    draw: ({ m, a, b }) => {
      const s = 1 + (a! - 1) * m!, e = s * b!;
      return [
        el.fn('curve', 'neutral', (x) => (x > 0 ? 1 / x : NaN), { label: '1/t', domain: [0.5, 9.6] }),
        el.area('first', 'area', (x) => 1 / x, '0', [1, a!], { opacity: 0.4 + 0.6 * m! }), el.area('slide', 'slope', (x) => 1 / x, '0', [s, e]),
        el.pt('start', 'neutral', [1, 0], '1'), el.pt('left', 'area', [s, 0], m! > 0.98 ? 'a' : undefined), el.pt('right', 'input', [e, 0], m! > 0.98 ? 'ab' : m! < 0.02 ? 'b' : undefined),
      ];
    },
    readouts: [[String.raw`\ln a`, 'area', (p) => Math.log(p.a!)], [String.raw`\ln b`, 'slope', (p) => Math.log(p.b!)], [String.raw`\ln(ab)`, 'neutral', (p) => Math.log(p.a! * p.b!)]],
  },
  'exp-inverse-transcendentals': {
    title: 'Mirrored slopes', desc: 'An exponential curve and its inverse, a logarithm, mirrored in the diagonal. A point and its mirror image carry tangent lines.',
    view: [-3, 5.4, -3, 5.4], equal: true,
    params: { p: ['a', -1.4, 1.4, 0.05, 0.6, 'input'], b: [String.raw`\text{base}`, 1.5, 3.5, 0.001, 2.718, 'neutral'] },
    drag: [['p', 'Point', 'output', (q) => [q.p!, q.b! ** q.p!], ([x]) => ({ p: x })]],
    frames: [[0, 'A curve and its mirror image.', { p: 0, b: 2.718 }], [5, 'A steep point has a flat partner.', { p: 1.3, b: 2.718 }], [10, 'A flat point has a steep partner.', { p: -1, b: 2.718 }], [14, 'Another base, the same rule.', { p: 0.8, b: 2 }]],
    draw: ({ p, b }) => {
      const y = b! ** p!, m = y * Math.log(b!), d = 1.1 / Math.hypot(1, m);
      return [
        el.fn('mirror', 'neutral', 'x', { dashed: true, opacity: 0.6 }), el.fn('exp', 'output', (x) => b! ** x, 'f'), el.fn('log', 'input', (x) => (x > 0 ? Math.log(x) / Math.log(b!) : NaN), 'f⁻¹'),
        el.seg('link', 'neutral', [p!, y], [y, p!], { dashed: true, opacity: 0.6 }),
        el.seg('tan', 'slope', [p! - d, y - m * d], [p! + d, y + m * d]), el.seg('back', 'area', [y - m * d, p! - d], [y + m * d, p! + d]),
        el.pt('P', 'output', [p!, y]), el.pt('Q', 'input', [y, p!]),
      ];
    },
    readouts: [['m', 'slope', (p) => p.b! ** p.p! * Math.log(p.b!)], [String.raw`\tfrac{1}{m}`, 'area', (p) => 1 / (p.b! ** p.p! * Math.log(p.b!))]],
  },
  'separable-ode': {
    title: 'Following a slope field', desc: 'A field of short slope marks and one solution curve through a movable starting point. The rule for the slope can be changed.',
    view: [-0.6, 5.2, -4, 4],
    params: { k: ['k', -1.2, 0.6, 0.05, 0.5, 'slope'], T: ['T', -2, 2, 0.1, 0, 'neutral'], y0: ['y_0', -3.8, 3.8, 0.1, 1, 'output'] },
    drag: [['y0', 'Starting value', 'output', (p) => [0, p.y0!], ([, y]) => ({ y0: y })]],
    frames: [[0, 'Each mark shows a slope. The curve follows them.', { k: 0.5, T: 0, y0: 0.3 }], [5, 'A higher start grows faster.', { k: 0.5, T: 0, y0: 1 }], [9, 'With a negative k, solutions decay.', { k: -0.7, T: 0, y0: 3.5 }], [13, 'Cooling toward the level T.', { k: -0.7, T: 1, y0: 3.5 }], [17, 'From below, the solution warms up to T.', { k: -0.7, T: 1, y0: -3 }]],
    draw: ({ k, T, y0 }) => {
      const marks: SceneElement[] = [];
      for (let i = 0; i <= 10; i++) for (let j = -7; j <= 7; j++) {
        const x = i / 2, y = j / 2, m = k! * (y - T!), d = 0.16 / Math.hypot(1, m * 0.72);
        marks.push(el.seg(`field.${i}.${j + 7}`, 'slope', [x - d, y - m * d], [x + d, y + m * d], { opacity: 0.55 }));
      }
      return [...marks, el.seg('level', 'neutral', [-0.6, T!], [5.2, T!], { dashed: true, label: 'T' }), el.fn('sol', 'output', flow(k!, T!, y0!), { domain: [0, 5.2] }), el.pt('start', 'output', [0, y0!])];
    },
    readouts: [[String.raw`y'(0)`, 'slope', (p) => p.k! * (p.y0! - p.T!)], ['y(2)', 'output', (p) => flow(p.k!, p.T!, p.y0!)(2)]],
  },
  'inverse-trig-calculus': {
    title: 'The area is an angle', desc: 'Above the axis, the area under 1/(1 + t²) from 0 to x. Below it, a right triangle with legs 1 and x, whose angle has the same size.',
    view: [-2.4, 6.4, -1.5, 1.6],
    params: { x: ['x', -2, 6, 0.05, 1, 'input'] },
    drag: [['x', 'x', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [[0, 'No width, no angle.', { x: 0 }], [5, 'At x = 1, both are π/4.', { x: 1 }], [10, 'Farther out, the angle grows more slowly.', { x: 3 }], [15, 'It never reaches a right angle: the area stays below π/2.', { x: 6 }]],
    draw: ({ x }) => {
      const f = (s: number) => 1 / (1 + s * s), R = 0.45, lean = Math.atan(x!), n = 24;
      return [
        el.fn('curve', 'neutral', f, '1/(1 + t²)'), ...(Math.abs(x!) > 1e-3 ? [
          el.area('area', 'area', f, '0', [Math.min(0, x!), Math.max(0, x!)]), el.seg('way', 'input', [0, 0], [x!, 0]),
          el.poly('ang', 'slope', [[0, -1], ...Array.from({ length: n + 1 }, (_, i): [number, number] => [R * Math.sin((lean * i) / n), -1 + R * Math.cos((lean * i) / n)])], 'θ'),
        ] : []),
        el.seg('leg', 'neutral', [0, -1], [0, 0], '1'), el.seg('slant', 'neutral', [0, -1], [x!, 0]), el.pt('end', 'input', [x!, 0], 'x'),
      ];
    },
    readouts: [[String.raw`\text{area}`, 'area', (p) => { let s = 0; const h = p.x! / 200; for (let i = 0; i < 200; i++) s += h / (1 + ((i + 0.5) * h) ** 2); return s; }], [String.raw`\theta`, 'slope', (p) => Math.atan(p.x!)], [String.raw`\tfrac{\pi}{2}`, 'neutral', () => HALF]],
  },
  'hyperbolic-functions': {
    title: 'Circle and hyperbola', desc: 'The unit circle and the right branch of the unit hyperbola. A sector of each has the same area, controlled by one slider.',
    view: [-1.7, 4.3, -2.2, 3.3], equal: true,
    params: { u: ['u', -1.4, 1.8, 0.02, 1.2, 'area'] },
    frames: [[0, 'Both points start at (1, 0).', { u: 0 }], [6, 'Both sectors have the area u/2.', { u: 1.2 }], [11, 'One point goes around. The other runs away.', { u: 1.8 }], [16, 'For negative u, both go below the axis.', { u: -1.2 }]],
    draw: ({ u }) => {
      const v = u!, c = Math.cosh(v), s = Math.sinh(v), on = Math.abs(v) > 0.02;
      return [
        el.circle('round', 'neutral', [0, 0], 1), el.par('hyper', 'neutral', (r) => [Math.cosh(r), Math.sinh(r)], [-2.1, 2.1], 'x² − y² = 1'),
        ...(on ? [el.poly('hsec', 'area', sector((r) => [Math.cosh(r), Math.sinh(r)], v)), el.poly('csec', 'neutral', sector((r) => [Math.cos(r), Math.sin(r)], v), { opacity: 0.6 })] : []),
        el.seg('cosh', 'input', [0, 0], [c, 0], 'cosh u'), ...(on ? [el.seg('sinh', 'output', [c, 0], [c, s], Math.abs(s) > 0.5 ? 'sinh u' : undefined)] : []),
        el.pt('ends.c', 'neutral', [Math.cos(v), Math.sin(v)]), el.pt('ends.h', 'area', [c, s]),
      ];
    },
    readouts: [[String.raw`\cosh u`, 'input', (p) => Math.cosh(p.u!)], [String.raw`\sinh u`, 'output', (p) => Math.sinh(p.u!)], [String.raw`\text{each area}`, 'area', (p) => Math.abs(p.u!) / 2]],
  },
  'relative-growth': {
    title: 'A race, zoomed out', desc: 'A power, an exponential and a logarithm on one scale. The window can grow until the exponential leaves the others behind.',
    view: [-0.12, 1.22, -0.12, 1.16], plane: 'none',
    params: { M: [String.raw`\text{zoom out to}`, 2, 20, 0.1, 5, 'neutral'], p: ['p', 1, 5, 1, 4, 'input', 'integer'] },
    frames: [[0, 'At the start, the power is far ahead.', { M: 5, p: 4 }], [7, 'Zoom out: the exponential catches up.', { M: 9, p: 4 }], [12, 'Now the power is almost nothing.', { M: 18, p: 4 }], [14, 'A fresh race with a smaller power.', { M: 2, p: 2 }], [20, 'The end is always the same.', { M: 14, p: 2 }]],
    draw: ({ M, p }) => {
      const q = Math.round(p!), pow = (x: number) => x ** q, top = Math.max(pow(M!), Math.exp(M!)), sup = ['', '', '²', '³', '⁴', '⁵'][q]!;
      const race = (id: string, cue: 'input' | 'output' | 'area', f: (x: number) => number, name: string): SceneElement[] => {
        const end = f(M!) / top;
        return [el.par(id, cue, (s) => [s, f(s * M!) / top], [id === 'log' ? 1 / M! : 0, 1]), el.pt(`${id}.end`, cue, [1, end], name)];
      };
      return [
        el.vec('ax', 'neutral', [0, 0], [1.15, 0]), el.vec('ay', 'neutral', [0, 0], [0, 1.12]), el.txt('far', 'neutral', [0.94, -0.08], `x = ${M!.toFixed(1)}`),
        ...race('log', 'area', Math.log, 'ln x'), ...race('power', 'input', pow, `x${sup}`), ...race('exp', 'output', Math.exp, 'eˣ'),
      ];
    },
    readouts: [[String.raw`\frac{x^p}{e^x}`, 'input', (p) => p.M! ** Math.round(p.p!) / E ** p.M!], [String.raw`\frac{\ln x}{x^p}`, 'area', (p) => Math.log(p.M!) / p.M! ** Math.round(p.p!)]],
  },
};
