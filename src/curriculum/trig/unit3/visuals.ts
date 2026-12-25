import { el, type SceneDef, type SceneElement } from '../../authoring';

const TAU = 2 * Math.PI;
const OX = -1.9;

export const visuals: Record<string, SceneDef> = {
  'sine-cosine-graphs': {
    title: 'Unrolling the circle', desc: 'A point on the unit circle at the left, and its height plotted against the angle on the right.',
    view: [-3.2, 7, -3.4, 3.4], equal: true,
    params: { th: [String.raw`\theta`, 0, 6.28, 0.01, 1, 'input'], f: [String.raw`\text{sin or cos}`, 1, 2, 1, 1, 'neutral', 'integer'] },
    drag: [['P', 'Angle on the axis', 'input', (p) => [p.th!, 0], ([x]) => ({ th: x })]],
    frames: [[0, 'Start at angle 0. The height is 0.', { th: 0, f: 1 }], [4, 'A quarter turn brings the point to the top.', { th: Math.PI / 2, f: 1 }], [9, 'The full circle, unrolled: one sine wave.', { th: 6.28, f: 1 }, 'linear'], [10, 'Turn the circle by 90° and start again.', { th: 0, f: 2 }], [15, 'This time you get the cosine wave.', { th: 6.28, f: 2 }, 'linear']],
    draw: ({ th, f }) => {
      const cos = f! > 1.5, a = th! + (cos ? Math.PI / 2 : 0), P = [OX + Math.cos(a), Math.sin(a)] as const, h = Math.sin(a), s0 = cos ? Math.PI / 2 : 0;
      return [
        el.circle('unit', 'neutral', [OX, 0], 1), el.seg('arm', 'neutral', [OX, 0], P), el.arc('angle', 'input', [OX, 0], 1, [s0, s0 + Math.max(th!, 0.001)]), el.seg('angle.axis', 'input', [0, 0], [th!, 0], th! > 0.8 ? 'θ' : undefined),
        el.fn('ghost', 'neutral', (x) => (x >= 0 && x <= TAU ? Math.sin(x + s0) : NaN), { opacity: 0.3 }), el.par('wave', 'output', (x) => [x, Math.sin(x + s0)], [0, Math.max(th!, 0.001)]),
        el.seg('level', 'neutral', P, [th!, h], { dashed: true, opacity: 0.6 }), el.seg('height', 'output', [th!, 0], [th!, h]), el.pt('height.P', 'output', P), el.pt('height.Q', 'output', [th!, h]),
      ];
    },
    readouts: [[String.raw`\text{height}`, 'output', (p) => (p.f! > 1.5 ? Math.cos(p.th!) : Math.sin(p.th!))]],
  },
  sinusoids: {
    title: 'Wave studio', desc: 'A sine wave with adjustable amplitude A, speed B, shift C and middle line D.',
    view: [-2, 8, -4, 4],
    params: { A: ['A', -3, 3, 0.1, 2, 'output'], B: ['B', 0.5, 4, 0.1, 1, 'slope'], C: ['C', -2, 3, 0.1, 0, 'input'], D: ['D', -1.5, 1.5, 0.1, 0, 'area'] },
    drag: [['start', 'Start of a cycle', 'input', (p) => [p.C!, p.D!], ([x, y]) => ({ C: x, D: y })]],
    frames: [[0, 'A plain sine wave.', { A: 1, B: 1, C: 0, D: 0 }], [3, 'A: taller.', { A: 2.5, B: 1, C: 0, D: 0 }], [6, 'B: twice as fast, half the period.', { A: 2.5, B: 2, C: 0, D: 0 }], [9, 'C: the cycle starts later.', { A: 2.5, B: 2, C: 1.5, D: 0 }], [12, 'D: a new middle level.', { A: 2.5, B: 2, C: 1.5, D: 1 }]],
    draw: ({ A, B, C, D }) => {
      const T = TAU / B!;
      return [
        el.fn('parent', 'neutral', 'sin(x)', { dashed: true, opacity: 0.5 }), el.seg('mid', 'area', [-2, D!], [8, D!], { label: 'D', dashed: true }), el.fn('wave', 'output', (x) => A! * Math.sin(B! * (x - C!)) + D!),
        Math.abs(A!) > 0.15 && el.vec('amp', 'output', [C! + T / 4, D!], [C! + T / 4, D! + A!], 'A'), el.vec('period', 'slope', [C!, -3.4], [C! + T, -3.4], '2π/B'), el.pt('shift', 'input', [C!, D!], 'C'),
      ];
    },
    readouts: [[String.raw`\text{period}`, 'slope', (p) => TAU / p.B!]],
  },
  'other-graphs': {
    title: 'The tangent, unrolled', desc: 'An arm from the unit circle hits a vertical line at height tan θ, which is plotted against the angle.',
    view: [-3.4, 7, -3.5, 3.5], equal: true,
    params: { th: [String.raw`\theta`, 0, 6.28, 0.01, 0.7, 'input'] },
    drag: [['P', 'Angle on the axis', 'input', (p) => [p.th!, 0], ([x]) => ({ th: x })]],
    frames: [[0, 'At angle 0 the height is 0.', { th: 0 }], [3, 'At π/4 the height is 1.', { th: Math.PI / 4 }], [6, 'Close to π/2 it runs away.', { th: 1.35 }], [8, 'Past the wall it comes back from below.', { th: 1.9 }], [12, 'After π everything repeats.', { th: 4.3 }, 'linear']],
    draw: ({ th }) => {
      const T = Math.tan(th!), out: (SceneElement | false)[] = [
        el.circle('unit', 'neutral', [OX, 0], 1), el.seg('line', 'neutral', [OX + 1, -3.5], [OX + 1, 3.5], { opacity: 0.6 }), el.asym('wall.a', 'x', Math.PI / 2, 'π/2'), el.asym('wall.b', 'x', (3 * Math.PI) / 2, '3π/2'),
        el.arc('angle', 'input', [OX, 0], 0.35, [0, Math.max(th!, 0.001)]), el.seg('angle.axis', 'input', [0, 0], [th!, 0]), el.fn('wave', 'slope', (x) => (x >= 0 && x <= th! ? Math.tan(x) : NaN), { breaks: [Math.PI / 2, (3 * Math.PI) / 2] }),
      ];
      if (Math.abs(T) < 60) {
        const far = Math.abs(T) > 3.4 ? (3.4 / Math.abs(T)) : 1;
        out.push(el.seg('arm', 'neutral', [OX, 0], [OX + far, T * far]), el.seg('tan', 'slope', [OX + 1, 0], [OX + 1, Math.max(-3.5, Math.min(3.5, T))], 'tan'), Math.abs(T) < 3.4 && el.seg('level', 'neutral', [OX + 1, T], [th!, T], { dashed: true, opacity: 0.5 }), Math.abs(T) < 3.4 && el.pt('tan.Q', 'slope', [th!, T]));
      }
      return out.filter(Boolean);
    },
    readouts: [[String.raw`\tan\theta`, 'slope', (p) => (Math.abs(Math.cos(p.th!)) < 2e-3 ? NaN : Math.tan(p.th!))]],
  },
  'inverse-trig': {
    title: 'Choose one stretch', desc: 'The sine wave with the stretch from −π/2 to π/2 marked, and a movable horizontal level.',
    view: [-7, 7, -1.8, 1.8],
    params: { y: ['y', -1, 1, 0.01, 0.5, 'output'] },
    drag: [['level', 'Move the level', 'output', () => [0, 0], ([, y]) => ({ y })]],
    frames: [[0, 'The level 0.5 is reached many times.', { y: 0.5 }], [4, 'Only one of those angles is on the marked stretch.', { y: 0.9 }], [7, 'At 1 the answer is π/2.', { y: 1 }], [11, 'Negative values give negative angles.', { y: -0.7 }]],
    draw: ({ y }) => {
      const a = Math.asin(y!);
      return [
        el.fn('wave', 'neutral', 'sin(x)', { opacity: 0.6 }), el.par('part', 'slope', (x) => [x, Math.sin(x)], [-Math.PI / 2, Math.PI / 2], 'sin'), el.seg('value', 'output', [-7, y!], [7, y!], { label: 'y', dashed: true }),
        ...[-TAU, 0, TAU].flatMap((k) => [k !== 0 && el.pt(`others.a${k > 0 ? 'p' : 'm'}`, 'neutral', [a + k, y!]), el.pt(`others.b${k === 0 ? '0' : k > 0 ? 'p' : 'm'}`, 'neutral', [Math.PI - a + k, y!])]).filter(Boolean) as SceneElement[],
        el.seg('angle.drop', 'area', [a, y!], [a, 0], { dashed: true }), el.seg('angle', 'area', [0, 0], [a, 0], Math.abs(a) > 0.4 ? 'arcsin y' : undefined), el.pt('angle.P', 'area', [a, y!]),
      ];
    },
    readouts: [[String.raw`\arcsin y`, 'area', (p) => Math.asin(p.y!)]],
  },
};
