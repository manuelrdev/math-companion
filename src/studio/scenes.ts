import { integrate } from '../math/evaluate';
import { riemannSum } from '../engine/primitives';
import type { CueLink } from '../engine/cueBus';
import type { AnimationScene, Vec2 } from '../types/curriculum';

type Fn = (x: number) => number;

/** A y-range that shows the interesting part of f, ignoring poles. */
export function frame(f: Fn, [a, b]: Vec2): Vec2 {
  const ys = Array.from({ length: 201 }, (_, i) => f(a + ((b - a) * i) / 200)).filter(Number.isFinite).sort((p, q) => p - q);
  if (!ys.length) return [-5, 5];
  const at = (q: number) => ys[Math.round(q * (ys.length - 1))]!;
  const [lo, hi] = [Math.min(0, at(0.04)), Math.max(0, at(0.96))];
  const pad = Math.max(0.5, (hi - lo) * 0.2);
  return [lo - pad, hi + pad];
}

export interface StudioScene { scene: AnimationScene; tex: string; links: CueLink[]; note: string }

export function secantScene(f: Fn): StudioScene {
  const x: Vec2 = [-3.5, 5.5];
  const slope = (p: Readonly<Record<string, number>>) => (f(p.a! + p.h!) - f(p.a!)) / p.h!;
  return {
    tex: 'f\'(a) \\approx \\frac{\\cue{output}{rise}{f(a+h) - f(a)}}{\\cue{input}{run}{h}} = \\cue{slope}{slope}{m}',
    links: [
      { termId: 'rise', elementIds: ['rise', 'curve'] },
      { termId: 'run', elementIds: ['run'] },
      { termId: 'slope', elementIds: ['secant'] },
    ],
    note: 'As h shrinks, the second point slides toward the first and the secant line settles onto the tangent. Drag either point to try other places on the curve.',
    scene: {
      id: 'studio.secant', title: 'Secant to tangent',
      description: 'A curve with a line through two of its points. The second point slides toward the first until the line touches the curve at one point.',
      viewport: { plane: 'cartesian', x, y: frame(f, x), xTicks: 'decimal', equalAspect: false },
      params: [
        { id: 'a', labelTex: 'a', min: -3, max: 5, step: 0.01, initial: 1, cue: 'input' },
        { id: 'h', labelTex: 'h', min: 0.001, max: 3, step: 0.001, initial: 2.5, cue: 'input' },
      ],
      handles: [
        { id: 'a', label: 'Point on the curve at a', cue: 'input', position: (p) => [p.a!, f(p.a!)], onDrag: ([wx]) => ({ a: wx }) },
        { id: 'q', label: 'Second point, at a plus h', cue: 'output', position: (p) => [p.a! + p.h!, f(p.a! + p.h!)], onDrag: ([wx], p) => ({ h: wx - p.a! }) },
      ],
      keyframes: [
        { id: 'start', at: 0, params: { h: 2.5 }, ease: 'linear', caption: 'The line through two points measures the average rate of change.' },
        { id: 'closer', at: 3, params: { h: 1 }, ease: 'cubic-in-out', caption: 'Bring the points together. The run h shrinks, and so does the rise.' },
        { id: 'near', at: 6, params: { h: 0.2 }, ease: 'cubic-in-out', caption: 'The line barely turns now: its slope is settling on one value.' },
        { id: 'limit', at: 8.5, params: { h: 0.001 }, ease: 'cubic-in-out', caption: 'In the limit, the slope is the derivative at a.' },
      ],
      elements: ({ a, h }) => {
        const [p, q]: Vec2[] = [[a!, f(a!)], [a! + h!, f(a! + h!)]];
        return [
          { id: 'curve', cue: 'output', type: 'function', f, label: 'f(x)' },
          { id: 'run', cue: 'input', type: 'segment', from: p!, to: [q![0], p![1]], ...(h! > 0.3 && { label: 'h' }) },
          { id: 'rise', cue: 'output', type: 'segment', from: [q![0], p![1]], to: q!, dashed: true, ...(h! > 0.3 && { label: 'rise' }) },
          { id: 'secant', cue: 'slope', type: 'line', from: p!, to: q!, label: h! > 0.01 ? 'secant' : 'tangent' },
        ];
      },
      readouts: [
        { labelTex: 'f(a)', cue: 'output', value: (p) => f(p.a!) },
        { labelTex: 'm', cue: 'slope', value: slope },
      ],
    },
  };
}

export function areaScene(f: Fn): StudioScene {
  const x: Vec2 = [-1.5, 6];
  const range = (p: Readonly<Record<string, number>>): Vec2 => [Math.min(p.a!, p.b!), Math.max(p.a!, p.b!)];
  const exact = (p: Readonly<Record<string, number>>) => integrate(f, ...range(p));
  const sum = (p: Readonly<Record<string, number>>) => riemannSum(f, range(p), p.n!, 'left');
  return {
    tex: '\\sum_{i=1}^{\\cue{input}{n}{n}} \\cue{output}{height}{f(x_i)}\\,\\cue{input}{width}{\\Delta x} \\;\\to\\; \\cue{area}{area}{\\int_a^b f(x)\\,dx}',
    links: [
      { termId: 'height', elementIds: ['curve'] },
      { termId: 'width', elementIds: ['strips', 'from', 'to'] },
      { termId: 'n', elementIds: ['strips'] },
      { termId: 'area', elementIds: ['strips'] },
    ],
    note: 'Each strip is as tall as the curve at its left edge. More strips leave less room between the strips and the curve. Area below the axis counts as negative.',
    scene: {
      id: 'studio.area', title: 'Strips under a curve',
      description: 'Rectangles between a curve and the horizontal axis. As their number grows, they fill the region under the curve.',
      viewport: { plane: 'cartesian', x, y: frame(f, x), xTicks: 'decimal', equalAspect: false },
      params: [
        { id: 'a', labelTex: 'a', min: -1, max: 5.5, step: 0.01, initial: 0.5, cue: 'input' },
        { id: 'b', labelTex: 'b', min: -1, max: 5.5, step: 0.01, initial: 4.5, cue: 'input' },
        { id: 'n', labelTex: 'n', min: 1, max: 200, step: 1, initial: 4, cue: 'area', format: 'integer' },
      ],
      handles: [
        { id: 'a', label: 'Left end a', cue: 'input', position: (p) => [p.a!, 0], onDrag: ([wx]) => ({ a: wx }) },
        { id: 'b', label: 'Right end b', cue: 'input', position: (p) => [p.b!, 0], onDrag: ([wx]) => ({ b: wx }) },
      ],
      keyframes: [
        { id: 'few', at: 0, params: { n: 4 }, ease: 'linear', caption: 'Four strips give a rough estimate of the area.' },
        { id: 'more', at: 3, params: { n: 16 }, ease: 'cubic-in-out', caption: 'Thinner strips follow the curve more closely.' },
        { id: 'many', at: 6, params: { n: 60 }, ease: 'cubic-in-out', caption: 'The gaps are now slivers, and the error keeps falling.' },
        { id: 'limit', at: 9, params: { n: 200 }, ease: 'cubic-in-out', caption: 'The sum approaches one number: the definite integral.' },
      ],
      elements: (p) => {
        const [a, b] = range(p);
        return [
          { id: 'strips', cue: 'area', type: 'riemann', f, x: [a, b], n: p.n!, rule: 'left' },
          { id: 'curve', cue: 'output', type: 'function', f, label: 'f(x)' },
          { id: 'from', cue: 'input', type: 'segment', from: [a, 0], to: [a, f(a)], label: p.a! <= p.b! ? 'a' : 'b' },
          { id: 'to', cue: 'input', type: 'segment', from: [b, 0], to: [b, f(b)], label: p.a! <= p.b! ? 'b' : 'a' },
        ];
      },
      readouts: [
        { labelTex: '\\text{sum}', cue: 'area', value: sum },
        { labelTex: '\\text{exact area}', cue: 'area', value: exact },
        { labelTex: '\\text{error}', cue: 'alert', value: (p) => sum(p) - exact(p) },
      ],
    },
  };
}

const TAU = 2 * Math.PI;

export const circleScene: StudioScene = {
  tex: '\\cue{input}{cos}{\\cos^2\\theta} + \\cue{output}{sin}{\\sin^2\\theta} = \\cue{slope}{radius}{1}^2',
  links: [
    { termId: 'cos', elementIds: ['cos'] },
    { termId: 'sin', elementIds: ['sin'] },
    { termId: 'radius', elementIds: ['radius'] },
  ],
  note: 'The point is always one unit from the center. Its shadow on the horizontal axis is the cosine, and its height is the sine.',
  scene: {
    id: 'studio.circle', title: 'Around the unit circle',
    description: 'A point travels around a circle of radius one, with its horizontal and vertical distances from the center drawn as segments.',
    viewport: { plane: 'cartesian', x: [-1.7, 1.7], y: [-1.35, 1.35], xTicks: 'decimal', equalAspect: true },
    params: [{ id: 't', labelTex: '\\theta', min: 0, max: TAU, step: Math.PI / 180, initial: Math.PI / 6, cue: 'area', format: 'pi-multiple' }],
    handles: [{
      id: 't', label: 'Point on the circle', cue: 'area', position: (p) => [Math.cos(p.t!), Math.sin(p.t!)],
      onDrag: ([wx, wy]) => ({ t: (Math.atan2(wy, wx) + TAU) % TAU }),
    }],
    keyframes: [
      { id: 'start', at: 0, params: { t: Math.PI / 6 }, ease: 'linear', caption: 'At π/6 the height is exactly one half.' },
      { id: 'top', at: 2.5, params: { t: Math.PI / 2 }, ease: 'cubic-in-out', caption: 'At the top, all of the radius is height: sine is 1 and cosine is 0.' },
      { id: 'left', at: 5, params: { t: Math.PI }, ease: 'cubic-in-out', caption: 'Past the top the cosine turns negative, because the point is left of center.' },
      { id: 'below', at: 8, params: { t: (3 * Math.PI) / 2 }, ease: 'cubic-in-out', caption: 'Below the axis the sine is negative too.' },
      { id: 'round', at: 11, params: { t: TAU }, ease: 'cubic-in-out', caption: 'After a full turn everything repeats.' },
    ],
    elements: ({ t }) => {
      const p: Vec2 = [Math.cos(t!), Math.sin(t!)];
      return [
        { id: 'circle', cue: 'neutral', type: 'parametric', at: (s) => [Math.cos(s), Math.sin(s)], t: [0, TAU] },
        { id: 'arc', cue: 'area', type: 'arc', center: [0, 0], radius: 0.22, angle: [0, t!], label: 'θ' },
        { id: 'cos', cue: 'input', type: 'segment', from: [0, 0], to: [p[0], 0], ...(Math.abs(p[0]) > 0.15 && { label: 'cos θ' }) },
        { id: 'sin', cue: 'output', type: 'segment', from: [p[0], 0], to: p, ...(Math.abs(p[1]) > 0.15 && { label: 'sin θ' }) },
        { id: 'radius', cue: 'slope', type: 'vector', from: [0, 0], to: p, label: '1' },
      ];
    },
    readouts: [
      { labelTex: '\\cos\\theta', cue: 'input', value: (p) => Math.cos(p.t!) },
      { labelTex: '\\sin\\theta', cue: 'output', value: (p) => Math.sin(p.t!) },
    ],
  },
};

export const roseScene: StudioScene = {
  tex: '\\cue{output}{r}{r} = 3\\cos(\\cue{slope}{k}{k}\\,\\cue{input}{theta}{\\theta})',
  links: [
    { termId: 'r', elementIds: ['r'] },
    { termId: 'theta', elementIds: ['angle'] },
    { termId: 'k', elementIds: ['rose'] },
  ],
  note: 'The arm turns through θ while its length follows r. When r is negative the point lands behind the arm. Odd k gives k petals; even k gives 2k.',
  scene: {
    id: 'studio.rose', title: 'Polar rose',
    description: 'A rotating arm of changing length traces a flower-shaped curve on a polar grid.',
    viewport: { plane: 'polar', x: [-4, 4], y: [-3.7, 3.7], xTicks: 'decimal', equalAspect: true },
    params: [
      { id: 't', labelTex: '\\theta', min: 0, max: TAU, step: Math.PI / 180, initial: 0, cue: 'input', format: 'pi-multiple' },
      { id: 'k', labelTex: 'k', min: 1, max: 8, step: 1, initial: 3, cue: 'slope', format: 'integer' },
    ],
    handles: [],
    keyframes: [
      { id: 'start', at: 0, params: { t: 0 }, ease: 'linear', caption: 'The arm starts at full length, pointing right.' },
      { id: 'quarter', at: 3, params: { t: Math.PI / 2 }, ease: 'linear', caption: 'The length swings through zero and turns negative, so the point crosses the center.' },
      { id: 'half', at: 6, params: { t: Math.PI }, ease: 'linear', caption: 'With odd k the flower is already complete after half a turn.' },
      { id: 'full', at: 11, params: { t: TAU }, ease: 'linear', caption: 'With even k the second half turn fills in the other petals.' },
    ],
    elements: ({ t, k }) => {
      const at = (s: number): Vec2 => { const r = 3 * Math.cos(k! * s); return [r * Math.cos(s), r * Math.sin(s)]; };
      return [
        { id: 'rose', cue: 'slope', type: 'parametric', at, t: [0, Math.max(t!, 1e-4)] },
        { id: 'angle', cue: 'input', type: 'arc', center: [0, 0], radius: 0.7, angle: [0, t!], label: 'θ' },
        { id: 'arm', cue: 'neutral', type: 'segment', from: [0, 0], to: [3.4 * Math.cos(t!), 3.4 * Math.sin(t!)], dashed: true },
        { id: 'r', cue: 'output', type: 'vector', from: [0, 0], to: at(t!), label: 'r' },
      ];
    },
    readouts: [{ labelTex: 'r', cue: 'output', value: (p) => 3 * Math.cos(p.k! * p.t!) }],
  },
};
