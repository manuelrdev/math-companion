import { el, type SceneDef, type SceneElement } from '../../authoring';
import { refAngle, SPECIAL } from '../values';

const D = Math.PI / 180;
const turn = (x: number, y: number) => (Math.atan2(y, x) / D + 360) % 360;

/** Unit circle with the point P and its two coordinates as segments. */
function base(deg: number): SceneElement[] {
  const c = Math.cos(deg * D), s = Math.sin(deg * D);
  return [
    el.circle('unit', 'neutral', [0, 0], 1), el.seg('arm', 'neutral', [0, 0], [c, s]),
    el.seg('cos', 'input', [0, 0], [c, 0], Math.abs(c) > 0.3 ? 'cos' : undefined), el.seg('sin', 'output', [c, 0], [c, s], Math.abs(s) > 0.3 ? 'sin' : undefined), el.pt('P', 'output', [c, s], 'P'),
  ];
}
const drag = [['P', 'Point P', 'output', (p: Readonly<Record<string, number>>) => [Math.cos(p.th! * D), Math.sin(p.th! * D)], ([x, y]: readonly [number, number]) => ({ th: turn(x, y) })]] as SceneDef['drag'];
const COORDS: SceneDef['readouts'] = [[String.raw`\cos\theta`, 'input', (p) => Math.cos(p.th! * D)], [String.raw`\sin\theta`, 'output', (p) => Math.sin(p.th! * D)]];

export const visuals: Record<string, SceneDef> = {
  'unit-circle': {
    title: 'Coordinates on the unit circle', desc: 'A point P on the unit circle with its horizontal coordinate cos θ and vertical coordinate sin θ.',
    view: [-1.9, 1.9, -1.45, 1.45], equal: true,
    params: { th: [String.raw`\theta`, 0, 360, 1, 50, 'area', 'degrees'] }, drag,
    frames: [[0, 'In the first quadrant this is the right triangle you know.', { th: 50 }], [3, 'At 90° the triangle is gone, but P is still there: (0, 1).', { th: 90 }], [6, 'Now the cosine is negative.', { th: 140 }], [10, 'All the way around, both stay between −1 and 1.', { th: 360 }, 'linear']],
    draw: ({ th }) => [...base(th!), el.arc('angle', 'area', [0, 0], 0.22, [0, Math.max(th! * D, 0.01)], 'θ')], readouts: COORDS,
  },
  signs: {
    title: 'Four quadrants, four sign patterns', desc: 'The same point moving through the quadrants, with the names of the positive functions in each one.',
    view: [-1.9, 1.9, -1.45, 1.45], equal: true,
    params: { th: [String.raw`\theta`, 0, 360, 1, 40, 'area', 'degrees'] }, drag,
    frames: [[0, 'Quadrant I: all positive.', { th: 40 }], [3, 'Quadrant II: only the sine.', { th: 140 }], [6, 'Quadrant III: only the tangent.', { th: 220 }], [9, 'Quadrant IV: only the cosine.', { th: 320 }]],
    draw: ({ th }) => {
      const q = Math.floor(((th! % 360) + 360) % 360 / 90);
      return [...base(th!), ...(['all', 'sin', 'tan', 'cos'] as const).map((n, i) => el.txt(`q.${n}`, i === q ? 'slope' : 'neutral', [[1.3, 1.1], [-1.3, 1.1], [-1.3, -1.1], [1.3, -1.1]][i] as [number, number], `${n} +`))];
    },
    readouts: [...COORDS, [String.raw`\tan\theta`, 'slope', (p) => (Math.abs(Math.cos(p.th! * D)) < 1e-9 ? NaN : Math.tan(p.th! * D))]],
  },
  'six-functions': {
    title: 'All six on one circle', desc: 'The tangent line at P meets both axes. The segments on it and on the axes are the six trigonometric functions.',
    view: [-3.4, 3.4, -2.6, 2.6], equal: true,
    params: { th: [String.raw`\theta`, 0, 360, 1, 40, 'neutral', 'degrees'] }, drag,
    frames: [[0, 'The tangent line at P meets both axes.', { th: 40 }], [4, 'At 45° tangent and cotangent are equal.', { th: 45 }], [7, 'Near 90° tangent and secant run away.', { th: 72 }], [10, 'In quadrant II the tangent line meets the negative side.', { th: 130 }]],
    draw: ({ th }) => {
      const c = Math.cos(th! * D), s = Math.sin(th! * D), out: SceneElement[] = [...base(th!)];
      if (Math.abs(c) > 0.02) out.push(el.seg('tan', 'slope', [c, s], [1 / c, 0], 'tan'), el.seg('sec', 'area', [0, 0], [1 / c, 0], { label: Math.abs(c) < 0.95 ? 'sec' : undefined, dashed: true }), el.pt('sec.end', 'area', [1 / c, 0]));
      if (Math.abs(s) > 0.02) out.push(el.seg('cot', 'neutral', [c, s], [0, 1 / s], 'cot'), el.seg('csc', 'alert', [0, 0], [0, 1 / s], 'csc'), el.pt('csc.end', 'alert', [0, 1 / s]));
      return out;
    },
    readouts: [[String.raw`\tan\theta`, 'slope', (p) => (Math.abs(Math.cos(p.th! * D)) < 1e-9 ? NaN : Math.tan(p.th! * D))], [String.raw`\sec\theta`, 'area', (p) => (Math.abs(Math.cos(p.th! * D)) < 1e-9 ? NaN : 1 / Math.cos(p.th! * D))], [String.raw`\csc\theta`, 'alert', (p) => (Math.abs(Math.sin(p.th! * D)) < 1e-9 ? NaN : 1 / Math.sin(p.th! * D))]],
  },
  'exact-values': {
    title: 'Sixteen stops', desc: 'The point P at one of the sixteen special angles, with its mirror images and reference angle.',
    view: [-1.9, 1.9, -1.45, 1.45], equal: true,
    params: { k: [String.raw`\text{stop}`, 0, 15, 1, 2, 'area', 'integer'] },
    drag: [['P', 'Point P', 'output', (p) => { const a = SPECIAL[Math.round(p.k!)]! * D; return [Math.cos(a), Math.sin(a)]; }, ([x, y]) => { const a = turn(x, y); let best = 0; SPECIAL.forEach((d, i) => { const gap = (v: number) => Math.min(Math.abs(a - v), 360 - Math.abs(a - v)); if (gap(d) < gap(SPECIAL[best]!)) best = i; }); return { k: best }; }]],
    frames: [[0, '45°: both coordinates are √2/2.', { k: 2 }], [4, '150°: the numbers of 30°, with a negative cosine.', { k: 7 }], [8, '240°: the numbers of 60°, both negative.', { k: 10 }], [12, '330°: the numbers of 30°, with a negative sine.', { k: 15 }]],
    draw: ({ k }) => {
      const d = SPECIAL[Math.max(0, Math.min(15, Math.round(k!)))]!, c = Math.cos(d * D), s = Math.sin(d * D), near = Math.round(d / 180) * 180;
      return [
        ...SPECIAL.map((a) => el.pt(`stop.s${a}`, 'neutral', [Math.cos(a * D), Math.sin(a * D)])), ...base(d), el.txt('deg', 'area', [c * 1.28, s * 1.22], `${d}°`),
        d % 90 !== 0 && el.poly('mirror', 'neutral', [[c, s], [-c, s], [-c, -s], [c, -s]], { filled: false, opacity: 0.6 }),
        refAngle(d) > 0 && el.arc('ref', 'area', [0, 0], 0.3, d < near ? [d * D, near * D] : [near * D, d * D], `${refAngle(d)}°`),
      ].filter(Boolean);
    },
    readouts: [[String.raw`\cos\theta`, 'input', (p) => Math.cos(SPECIAL[Math.round(p.k!)]! * D)], [String.raw`\sin\theta`, 'output', (p) => Math.sin(SPECIAL[Math.round(p.k!)]! * D)]],
  },
};
