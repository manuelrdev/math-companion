import { el, type SceneDef, type SceneElement } from '../../authoring';

const TAU = 2 * Math.PI;
const wave = (x: number) => 1.6 + 0.9 * Math.sin(1.5 * x) + 0.12 * x, Wave = (b: number) => 1.6 * b + 0.6 * (1 - Math.cos(1.5 * b)) + 0.06 * b * b;
const mean = (b: number) => Wave(b) / b;
/** Where the curve first reaches its average height after x = 1. */
const meet = (b: number) => { const m = mean(b); for (let x = 0.02; x < b; x += 0.01) if ((wave(x) - m) * (wave(x + 0.01) - m) <= 0) return x; return NaN; };
const prof = (x: number) => 0.8 + 0.45 * Math.sqrt(x);
const SHAPE = [1, Math.PI / 8, Math.sqrt(3) / 4];

export const visuals: Record<string, SceneDef> = {
  'area-between': {
    title: 'Sweeping strips', desc: 'The region between a parabola and a line, with a movable strip. Both curves can be shifted together.',
    view: [-3, 4, -3.6, 5],
    params: { x: [String.raw`\text{sweep}`, -1, 2, 0.02, 0.5, 'neutral'], s: [String.raw`\text{shift}`, -3, 0, 0.05, 0, 'area'] },
    drag: [['x', 'Strip', 'neutral', (p) => [p.x!, p.x! + 2 + p.s!], ([x]) => ({ x })]],
    frames: [[0, 'The strip starts where the curves meet.', { x: -1, s: 0 }], [6, 'It sweeps the region up to the other meeting point.', { x: 2, s: 0 }, 'linear'], [10, 'Shift both curves: the strips keep their height, so the area stays the same.', { x: 2, s: -2.5 }]],
    draw: ({ x, s }) => {
      const f = (u: number) => u + 2 + s!, g = (u: number) => u * u + s!, d = 0.09;
      return [
        ...(x! > -0.99 ? [el.area('region', 'area', f, g, [-1, x!])] : [el.pt('region', 'area', [-1, 1 + s!])]), el.fn('top', 'output', f, 'f'), el.fn('bottom', 'input', g, 'g'), el.poly('strip', 'slope', [[x! - d, g(x!)], [x! + d, g(x!)], [x! + d, f(x!)], [x! - d, f(x!)]]),
        el.pt('ends.a', 'neutral', [-1, 1 + s!]), el.pt('ends.b', 'neutral', [2, 4 + s!]),
      ];
    },
    readouts: [[String.raw`f(x) - g(x)`, 'slope', (p) => p.x! + 2 - p.x! ** 2], [String.raw`\text{area so far}`, 'area', (p) => { const F = (u: number) => (u * u) / 2 + 2 * u - u ** 3 / 3; return F(p.x!) - F(-1); }]],
  },
  'average-value': {
    title: 'Settling water', desc: 'The area under a wave, drawn as water that settles to a level surface.',
    view: [-0.6, 7, -0.6, 3.8],
    params: { s: [String.raw`\text{settle}`, 0, 1, 0.01, 0, 'area'], b: ['b', 1.5, 6, 0.05, 5, 'input'] },
    drag: [['b', 'Right end', 'input', (p) => [p.b!, 0], ([x]) => ({ b: x })]],
    frames: [[0, 'The area under the curve, as water.', { s: 0, b: 5 }], [5, 'It settles. The level is the average value.', { s: 1, b: 5 }], [8, 'A different interval has a different average.', { s: 1, b: 2 }]],
    draw: ({ s, b }) => {
      const m = mean(b!), c = meet(b!);
      return [
        el.area('area', 'area', (x) => (1 - s!) * wave(x) + s! * m, '0', [0, b!]), el.fn('curve', 'output', wave, { label: 'f', opacity: 1 - 0.4 * s! }), el.seg('level', 'slope', [0, m], [b!, m], { dashed: true }), el.seg('wall.l', 'neutral', [0, 0], [0, 3.4]), el.seg('wall.r', 'input', [b!, 0], [b!, 3.4]), el.pt('wall.b', 'input', [b!, 0], 'b'),
        ...(Number.isFinite(c) ? [el.pt('hit', 'slope', [c, m], 'f(c)')] : []),
      ];
    },
    readouts: [[String.raw`\text{area}`, 'area', (p) => Wave(p.b!)], [String.raw`\text{average}`, 'slope', (p) => mean(p.b!)]],
  },
  'cross-sections': {
    title: 'Slicing sweeper', desc: 'A solid with a disk as its base, drawn in perspective. A movable slice stands on the base. Its area is plotted below.',
    view: [-3.4, 4.4, -5, 4.6], plane: 'none', equal: true,
    params: { x: ['x', -1.98, 1.98, 0.02, -1, 'input'], kind: [String.raw`\text{slice shape}`, 1, 3, 1, 1, 'neutral', 'integer'] },
    frames: [[0, 'Square slices, small at the edge.', { x: -1.95, kind: 1 }], [6, 'They sweep out the solid.', { x: 1.95, kind: 1 }, 'linear'], [8, 'Half disks on the same base.', { x: 0, kind: 2 }], [12, 'Or triangles.', { x: 0, kind: 3 }]],
    draw: ({ x, kind }) => {
      const k = Math.min(3, Math.max(1, Math.round(kind!))), P = (u: number, v: number, h: number) => [u + 0.42 * v, 0.3 * v + 0.8 * h] as [number, number], half = (u: number) => Math.sqrt(Math.max(0, 4 - u * u));
      const outline = (u: number): [number, number][] => {
        const r = half(u);
        if (k === 1) return [P(u, -r, 0), P(u, r, 0), P(u, r, 2 * r), P(u, -r, 2 * r)];
        if (k === 2) return Array.from({ length: 25 }, (_, i) => P(u, r * Math.cos((Math.PI * i) / 24), r * Math.sin((Math.PI * i) / 24)));
        return [P(u, -r, 0), P(u, r, 0), P(u, 0, Math.sqrt(3) * r)];
      };
      const ghosts: SceneElement[] = [];
      for (let i = 0; i < 13; i++) { const u = -1.95 + 0.325 * i; if (u < x! - 0.05) ghosts.push(el.poly(`solid.${i}`, 'neutral', outline(u), { filled: false, opacity: 0.45 })); }
      const D = -4.6, K = 0.17, A = (u: number) => D + K * SHAPE[k - 1]! * 4 * (4 - u * u), r = half(x!);
      return [
        el.par('base', 'output', (s) => P(2 * Math.cos(s), 2 * Math.sin(s), 0), [0, TAU]), ...ghosts, el.poly('slice', 'area', outline(x!)), el.seg('side', 'slope', P(x!, -r, 0), P(x!, r, 0)), el.pt('base.x', 'input', P(x!, 0, 0)),
        el.seg('graph.ax', 'neutral', [-2.3, D], [2.6, D]), el.txt('graph.l', 'area', [3.3, D + 0.9], 'A(x)'), el.par('graph', 'area', (u) => [u, A(u)], [-2, 2]), ...(x! > -1.95 ? [el.area('graph.f', 'area', A, () => D, [-2, x!])] : []), el.pt('graph.p', 'area', [x!, A(x!)]),
      ];
    },
    readouts: [['A(x)', 'area', (p) => SHAPE[Math.min(2, Math.max(0, Math.round(p.kind!) - 1))]! * 4 * (4 - p.x! ** 2)], [String.raw`\text{volume so far}`, 'neutral', (p) => { const F = (u: number) => 4 * (4 * u - u ** 3 / 3); return SHAPE[Math.min(2, Math.max(0, Math.round(p.kind!) - 1))]! * (F(p.x!) - F(-2)); }]],
  },
  'disks-washers': {
    title: 'Solid of revolution', desc: 'A region that turns around a horizontal axis and forms a solid, drawn in perspective, with a movable slice.',
    view: [-1.4, 6, -2.7, 2.7], plane: 'none', equal: true,
    params: { turn: [String.raw`\text{turn}`, 0, 360, 2, 90, 'area', 'degrees'], x: ['x', 0.1, 4, 0.05, 2, 'neutral'], r: ['r', 0, 0.7, 0.05, 0, 'input'] },
    frames: [[0, 'A region above the axis.', { turn: 0, x: 2, r: 0 }], [7, 'It turns once around.', { turn: 360, x: 2, r: 0 }, 'linear'], [11, 'Each slice is a disk.', { turn: 360, x: 3.8, r: 0 }], [15, 'With a gap below the region, the slice is a washer.', { turn: 360, x: 3.8, r: 0.7 }]],
    draw: ({ turn, x, r }) => {
      const T = Math.max(0.001, (turn! * Math.PI) / 180), P = (u: number, R: number, a: number) => [u - 0.32 * R * Math.sin(a), R * Math.cos(a)] as [number, number], out: SceneElement[] = [];
      for (let i = 0; i <= 8; i++) { const u = i / 2; out.push(el.par(`rings.${i}`, 'output', (a) => P(u, prof(u), a), [0, T], { opacity: 0.35 })); if (r! > 0.02) out.push(el.par(`holes.${i}`, 'input', (a) => P(u, r!, a), [0, T], { opacity: 0.25 })); }
      const n = 48, ring = (R: number, back = false) => Array.from({ length: n + 1 }, (_, i) => P(x!, R, (T * (back ? n - i : i)) / n)), slice = [...ring(prof(x!)), ...(r! > 0.02 ? ring(r!, true) : [P(x!, 0, 0)])];
      const at = (a: number, id: string, o: number) => [el.par(`outer.${id}`, 'output', (u) => P(u, prof(u), a), [0, 4], { opacity: o }), ...(r! > 0.02 ? [el.par(`inner.${id}`, 'input', (u) => P(u, r!, a), [0, 4], { opacity: o })] : [])];
      return [
        el.seg('axis', 'neutral', [-0.8, 0], [5.4, 0], { dashed: true }), ...out, el.area('region', 'area', prof, () => r!, [0, 4]), ...at(0, 'top', 1), ...(turn! > 175 ? at(Math.PI, 'low', 0.7) : []), ...(turn! < 358 ? at(T, 'edge', 0.8) : []),
        el.poly('slice', 'slope', slice), el.seg('outer.r', 'output', [x!, 0], [x!, prof(x!)], 'R'), ...(r! > 0.02 ? [el.seg('inner.r', 'input', [x!, 0], [x!, r!], r! > 0.45 ? 'r' : undefined)] : [el.pt('inner', 'input', [x!, 0])]),
      ];
    },
    readouts: [[String.raw`\pi(R^2 - r^2)`, 'slope', (p) => Math.PI * (prof(p.x!) ** 2 - p.r! ** 2)], [String.raw`V`, 'area', (p) => { let s = 0; for (let i = 0; i < 400; i++) s += (prof((i + 0.5) / 100) ** 2 - p.r! ** 2) / 100; return Math.PI * s; }]],
  },
};
