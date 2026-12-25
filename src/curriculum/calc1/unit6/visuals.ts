import { el, type SceneDef, type SceneElement } from '../../authoring';

const TAU = 2 * Math.PI;
const wave = (x: number) => 1.6 + 0.9 * Math.sin(1.5 * x) + 0.12 * x, Wave = (b: number) => 1.6 * b + 0.6 * (1 - Math.cos(1.5 * b)) + 0.06 * b * b;
const mean = (b: number) => Wave(b) / b;
/** Where the curve first reaches its average height after x = 1. */
const meet = (b: number) => { const m = mean(b); for (let x = 0.02; x < b; x += 0.01) if ((wave(x) - m) * (wave(x + 0.01) - m) <= 0) return x; return NaN; };
const prof = (x: number) => 0.8 + 0.45 * Math.sqrt(x);
const SHAPE = [1, Math.PI / 8, Math.sqrt(3) / 4];

const hill = (x: number) => 3 * x - 1.5 * x * x;
const road = (x: number) => 1.6 + 1.1 * Math.sin(1.3 * x);
const vase = (x: number) => 1.1 + 0.55 * Math.sin(1.5 * x), vaseSlope = (x: number) => 0.825 * Math.cos(1.5 * x);
const sum = (f: (x: number) => number, a: number, b: number, n = 400) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };
const chords = (n: number) => { let s = 0; for (let i = 0; i < n; i++) s += Math.hypot(5 / n, road((5 * (i + 1)) / n) - road((5 * i) / n)); return s; };
const whole = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(n)));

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
  'cylindrical-shells': {
    title: 'Unrolling a tube', desc: 'A region next to an upright axis and the tube that one of its strips sweeps out, drawn in perspective. The tube can be cut open and unrolled into a flat sheet.',
    view: [-6.6, 6.6, -2.6, 3.6], plane: 'none', equal: true,
    params: { u: [String.raw`\text{unroll}`, 0, 1, 0.01, 0, 'area'], x: ['x', 0.3, 1.9, 0.02, 1.2, 'input'] },
    frames: [[0, 'A strip of the region, turned around the axis, makes a tube.', { u: 0, x: 1.2 }], [6, 'Cut it open and unroll it: a flat sheet.', { u: 1, x: 1.2 }], [9, 'Roll it up again.', { u: 0, x: 1.2 }], [13, 'Tubes farther out are longer.', { u: 0, x: 1.9 }], [17, 'All tubes together fill the solid.', { u: 1, x: 1.9 }]],
    draw: ({ u, x }) => {
      const k = (1 - u!) / x!, h = hill(x!) * 1.3, half = Math.PI * x!, y0 = -1.4 + 0.5 * (1 - u!);
      // The cut is at the back, so the tube opens like a scroll. Its length never changes.
      const at = (s: number, up: number): [number, number] => (k < 1e-4 ? [s, y0 + up] : [Math.sin(k * s) / k, y0 + up + (0.3 * (1 - Math.cos(k * s))) / k - 0.3 * x! * (1 - u!)]);
      const ghost = 0.55 * (1 - u!);
      return [
        el.seg('axis', 'neutral', [0, -2.3], [0, 3], { dashed: true, opacity: 0.3 + ghost }),
        ...(ghost > 0.02 ? [el.par('region', 'neutral', (r) => [r, y0 + 1.3 * hill(r)], [0, 2], { opacity: ghost }), el.par('mirror', 'neutral', (r) => [-r, y0 + 1.3 * hill(r)], [0, 2], { opacity: ghost }), el.par('foot', 'neutral', (a) => [2 * Math.cos(a), y0 + 0.6 * Math.sin(a)], [0, TAU], { opacity: ghost })] : []),
        // Three pieces: a rolled wall in one piece would fill its rings instead of its side.
        ...[[-half, -half / 2], [half / 2, half], [-half / 2, half / 2]].map(([a, b], j) => { const e = Array.from({ length: 21 }, (_, i) => a! + ((b! - a!) * i) / 20); return el.poly(`wall.${j}`, 'area', [...e.map((s) => at(s, 0)), ...e.reverse().map((s) => at(s, h))]); }),
        el.par('circ', 'input', (s) => at(s, 0), [-half, half], u! > 0.9 ? { label: '2πx' } : {}), el.par('rim', 'area', (s) => at(s, h), [-half, half], { opacity: 0.7 }),
        el.seg('height', 'output', at(half * u!, 0), at(half * u!, h), 'f(x)'),
      ];
    },
    readouts: [[String.raw`2\pi x`, 'input', (p) => TAU * p.x!], [String.raw`f(x)`, 'output', (p) => hill(p.x!)], [String.raw`V \text{ up to } x`, 'area', (p) => TAU * (p.x! ** 3 - 0.375 * p.x! ** 4)]],
  },
  'arc-length': {
    title: 'Chords along a curve', desc: 'A curved road and a chain of chords with corners on it. One chord is shown as the hypotenuse of a right triangle.',
    view: [-0.5, 5.6, -0.4, 3.6], equal: true,
    params: { n: [String.raw`\text{chords}`, 1, 24, 1, 3, 'slope', 'integer'], x: [String.raw`\text{triangle at}`, 0.05, 4.95, 0.05, 1, 'input'] },
    frames: [[0, 'One chord: much too short.', { n: 1, x: 1 }], [4, 'Four chords follow the road better.', { n: 4, x: 1 }, 'linear'], [7, 'Each chord is the hypotenuse of a right triangle.', { n: 4, x: 3.4 }], [13, 'With many chords, you cannot see a difference.', { n: 24, x: 3.4 }, 'linear']],
    draw: ({ n, x }) => {
      const m = whole(n!, 1, 24), h = 5 / m, i = Math.min(m - 1, Math.floor(x! / h)), a = i * h, b = a + h, ya = road(a), yb = road(b), big = h > 0.45;
      return [
        el.fn('curve', 'neutral', road, { domain: [0, 5], label: 'f' }), ...Array.from({ length: m }, (_, j) => el.seg(`chord.${j}`, 'area', [j * h, road(j * h)], [(j + 1) * h, road((j + 1) * h)])),
        ...Array.from({ length: m + 1 }, (_, j) => el.pt(`corner.${j}`, 'area', [j * h, road(j * h)], { opacity: m > 12 ? 0.5 : 1 })),
        el.seg('dx', 'input', [a, ya], [b, ya], big ? 'Δx' : undefined), el.seg('dy', 'output', [b, ya], [b, yb], big && Math.abs(yb - ya) > 0.3 ? 'Δy' : undefined), el.seg('ds', 'slope', [a, ya], [b, yb], big ? 'Δs' : undefined),
      ];
    },
    readouts: [[String.raw`\text{chords}`, 'area', (p) => chords(whole(p.n!, 1, 24))], [String.raw`\text{true length}`, 'neutral', () => sum((x) => Math.hypot(1, 1.43 * Math.cos(1.3 * x)), 0, 5)]],
  },
  'surface-area': {
    title: 'A band on a vase', desc: 'A curve that turns around a horizontal axis and forms the surface of a vase, drawn in perspective, with one movable band.',
    view: [-1.4, 5.6, -2.2, 2.4], plane: 'none', equal: true,
    params: { turn: [String.raw`\text{turn}`, 0, 360, 2, 200, 'area', 'degrees'], x: ['x', 0, 3.2, 0.05, 2, 'neutral'], w: [String.raw`\text{band}`, 0.1, 0.8, 0.05, 0.6, 'slope'] },
    frames: [[0, 'A curve above the axis.', { turn: 0, x: 1.6, w: 0.6 }], [6, 'It turns once around and forms a surface.', { turn: 360, x: 1.6, w: 0.6 }, 'linear'], [10, 'Where the curve is steep, a band is wider than it looks.', { turn: 360, x: 0, w: 0.6 }], [14, 'Narrower bands are closer to flat strips.', { turn: 360, x: 0, w: 0.1 }]],
    draw: ({ turn, x, w }) => {
      const T = Math.max(0.001, (turn! * Math.PI) / 180), Q = (u: number, a: number): [number, number] => [u - 0.3 * vase(u) * Math.sin(a), vase(u) * Math.cos(a)], a = x!, b = x! + w!, n = 48;
      const ring = (u: number, from: number, to: number) => Array.from({ length: n + 1 }, (_, i) => Q(u, from + ((to - from) * i) / n));
      const half = (id: string, from: number, to: number) => el.poly(id, 'area', [...ring(a, from, to), ...ring(b, to, from)]);
      return [
        el.seg('axis', 'neutral', [-0.9, 0], [5.2, 0], { dashed: true }), ...Array.from({ length: 9 }, (_, i) => el.par(`rings.${i}`, 'neutral', (s) => Q(i / 2, s), [0, T], { opacity: 0.35 })),
        ...(T > Math.PI ? [half('band.back', Math.PI, T)] : []), half('band.front', 0, Math.min(T, Math.PI)), el.par('curve', 'output', (u) => [u, vase(u)], [0, 4]), ...(turn! > 175 ? [el.par('low', 'output', (u) => [u, -vase(u)], [0, 4], { opacity: 0.6 })] : []),
        el.seg('radius', 'output', [a + w! / 2, 0], [a + w! / 2, vase(a + w! / 2)], 'f(x)'), el.seg('ds', 'slope', [a, vase(a)], [b, vase(b)], w! > 0.3 ? 'ds' : undefined), el.pt('ends.a', 'slope', [a, vase(a)]), el.pt('ends.b', 'slope', [b, vase(b)]),
      ];
    },
    readouts: [[String.raw`2\pi f(x)`, 'output', (p) => TAU * vase(p.x! + p.w! / 2)], [String.raw`ds`, 'slope', (p) => Math.hypot(p.w!, vase(p.x! + p.w!) - vase(p.x!))], [String.raw`S`, 'area', () => sum((x) => TAU * vase(x) * Math.hypot(1, vaseSlope(x)), 0, 4)]],
  },
  'work-moments': {
    title: 'Spring, tank and balance', desc: 'Three pictures: a stretched spring above the graph of its force, a tank with one layer of water on its way up, and a triangular plate on a movable support.',
    view: [-1.2, 6.4, -1.4, 7.4], plane: 'none',
    params: { kind: [String.raw`\text{picture}`, 1, 3, 1, 1, 'neutral', 'integer'], s: [String.raw`\text{move}`, 0, 1, 0.01, 0.6, 'input'] },
    frames: [[0, 'A relaxed spring needs no force.', { kind: 1, s: 0 }], [5, 'The farther you stretch it, the harder it pulls. The area is the work.', { kind: 1, s: 1 }, 'linear'], [6, 'A layer near the top has a short way out of the tank.', { kind: 2, s: 0.1 }], [10, 'A deep layer has a long way.', { kind: 2, s: 0.95 }], [11, 'With the support too far left, the plate tips to the right.', { kind: 3, s: 0.3 }], [16, 'At two thirds of its length, it balances.', { kind: 3, s: 0.667 }]],
    draw: ({ kind, s }) => {
      const k = whole(kind!, 1, 3), v = s!;
      if (k === 1) {
        const x = 3 * v, end = 2.2 + x, coil = 12;
        return [
          el.seg('wall', 'neutral', [0, 5.1], [0, 6.9]), el.par('coil', 'neutral', (r) => [end * r, 6 + 0.45 * Math.sin(coil * TAU * r) * Math.min(1, 12 * r, 12 * (1 - r))], [0, 1]), el.rect('hand', 'neutral', end, 5.6, 0.5, 0.8),
          el.seg('ax', 'neutral', [2.2, 0], [5.8, 0]), el.seg('ay', 'neutral', [2.2, 0], [2.2, 4.6]), el.txt('ayl', 'neutral', [1.6, 4.3], 'force'),
          el.seg('force', 'output', [2.2, 0], [5.4, 4.27], 'F = kx'), ...(x > 0.03 ? [el.poly('work', 'area', [[2.2, 0], [end, 0], [end, (4 / 3) * x]])] : []), el.pt('tip', 'output', [end, (4 / 3) * x]), el.seg('way', 'input', [2.2, -0.35], [end + 0.001, -0.35], x > 0.6 ? 'x' : undefined),
        ];
      }
      if (k === 2) {
        const y = 5 * (1 - v);
        return [
          el.seg('tank.l', 'neutral', [0.4, 0], [0.4, 5.6]), el.seg('tank.r', 'neutral', [4, 0], [4, 5.6]), el.seg('tank.b', 'neutral', [0.4, 0], [4, 0]), el.rect('water', 'neutral', 0.4, 0, 3.6, 5, { opacity: 0.35 }),
          el.rect('layer', 'area', 0.4, Math.max(0, y - 0.3), 3.6, 0.3), el.vec('way', 'input', [4.7, Math.max(0, y - 0.15)], [4.7, 5.6], 'way up'), el.seg('rim', 'neutral', [0.1, 5.6], [5.4, 5.6], { dashed: true }),
        ];
      }
      const p = 4.8 * v, tilt = Math.max(-0.35, Math.min(0.35, (p - 3.2) * 0.35)), R = (x: number, y: number): [number, number] => [0.4 + p + (x - p) * Math.cos(tilt) - y * Math.sin(tilt), 2 + (x - p) * Math.sin(tilt) + y * Math.cos(tilt)];
      return [
        el.poly('plate', 'area', [R(0, 0), R(4.8, 0), R(4.8, 3.6)]), el.poly('support', 'neutral', [[0.4 + p, 2], [0.05 + p, 1.1], [0.75 + p, 1.1]]), el.seg('ground', 'neutral', [-0.6, 1.1], [6, 1.1]),
        el.pt('center', 'slope', R(3.2, 1.2), 'center'), el.seg('plumb', 'slope', R(3.2, 1.2), [R(3.2, 1.2)[0], 1.1], { dashed: true }), el.seg('way', 'input', [0.4, 0.5], [0.4 + p + 0.001, 0.5]),
      ];
    },
    readouts: [[String.raw`\text{share of the way}`, 'input', (p) => p.s!], [String.raw`\text{work | way up | offset}`, 'area', (p) => [2 / 3 * (3 * p.s!) ** 2, 5 * p.s! + 0.6, 4.8 * (p.s! - 2 / 3)][whole(p.kind!, 1, 3) - 1]!]],
  },
};
