import { el, F, type SceneDef } from '../../authoring';

const line = (x: number) => x + 1;
const pole = F('2x^2/(x^2-1)');

export const visuals: Record<string, SceneDef> = {
  'intuitive-limits': {
    title: 'Two walks toward one point', desc: 'A line with a hole at x = 2. One point approaches from the left and one from the right.',
    view: [-0.8, 4.8, -0.6, 6.2],
    params: { h: ['h', 0.001, 1.8, 0.001, 1.6, 'input'], gap: [String.raw`\text{gap}`, 0, 1.8, 0.1, 0, 'alert'] },
    drag: [['l', 'Left point', 'input', (p) => [2 - p.h!, line(2 - p.h!)], ([x]) => ({ h: 2 - x })],
      ['r', 'Right point', 'input', (p) => [2 + p.h!, line(2 + p.h!) + p.gap!], ([x]) => ({ h: x - 2 })]],
    frames: [
      [0, 'Start with one point on each side of 2.', { h: 1.6, gap: 0 }],
      [3, 'Bring both points in. Their heights get closer together.', { h: 0.5, gap: 0 }],
      [6, 'Both sides close in on height 3, even though the graph has a hole there. The limit is 3.', { h: 0.02, gap: 0 }],
      [8, 'Step back and lift the right piece.', { h: 1, gap: 1.4 }],
      [11, 'Now the sides close in on different heights. There is no two-sided limit.', { h: 0.02, gap: 1.4 }],
    ],
    draw: ({ h, gap }) => {
      const [a, b] = [2 - h!, 2 + h!];
      const [ya, yb] = [line(a), line(b) + gap!];
      return [
        el.fn('left', 'output', (x) => (x < 2 ? line(x) : NaN), { domain: [-10, 2] }),
        el.fn('right', 'output', (x) => (x > 2 ? line(x) + gap! : NaN), { domain: [2, 10] }),
        el.seg('inp.1', 'input', [a, 0], [a, ya], { dashed: true }), el.seg('inp.2', 'input', [b, 0], [b, yb], { dashed: true }),
        el.seg('out.1', 'output', [0, ya], [a, ya], { dashed: true }), el.seg('out.2', 'output', [0, yb], [b, yb], { dashed: true }),
        gap! < 0.05 && el.seg('target', 'slope', [0, 3], [2, 3], h! < 0.4 ? 'L = 3' : undefined),
        gap! >= 0.05 && el.seg('gap', 'alert', [2, 3], [2, 3 + gap!], 'gap'),
        el.hole('hole.1', 'output', [2, 3]), gap! >= 0.05 && el.hole('hole.2', 'output', [2, 3 + gap!]),
      ];
    },
    readouts: [[String.raw`f(2 - h)`, 'output', (p) => 3 - p.h!], [String.raw`f(2 + h)`, 'output', (p) => 3 + p.h! + p.gap!]],
  },
  'limit-laws': {
    title: 'Two bars that vanish together', desc: 'The graphs of x² − 1 and x − 1, both zero at x = 1, with bars showing their heights at x, and the graph of their ratio.',
    view: [-0.6, 3.2, -1.4, 6.4],
    params: { x: ['x', 0, 2.6, 0.001, 2.4, 'input'] },
    drag: [['x', 'Input x', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [
      [0, 'Amber is the top, x² − 1. Cyan is the bottom, x − 1.', { x: 2.4 }],
      [4, 'Move toward 1. Both bars shrink, but the amber one stays about twice as tall.', { x: 1.3 }],
      [7, 'Both are nearly zero, and their ratio is nearly 2. That is the limit.', { x: 1.01 }],
    ],
    draw: ({ x }) => [
      el.fn('top', 'output', (v) => v * v - 1, 'x² − 1'), el.fn('bottom', 'input', (v) => v - 1, 'x − 1'),
      el.fn('ratio', 'slope', (v) => (Math.abs(v - 1) < 1e-9 ? NaN : v + 1), { label: 'ratio', dashed: true }), el.hole('ratio.hole', 'slope', [1, 2]),
      el.seg('top.bar', 'output', [x! - 0.012, 0], [x! - 0.012, x! * x! - 1]), el.seg('bottom.bar', 'input', [x! + 0.012, 0], [x! + 0.012, x! - 1]),
      el.pt('ratio.pt', 'slope', [x!, x! + 1]),
    ],
    readouts: [['x^2 - 1', 'output', (p) => p.x! ** 2 - 1], ['x - 1', 'input', (p) => p.x! - 1], [String.raw`\text{ratio}`, 'slope', (p) => (p.x! ** 2 - 1) / (p.x! - 1)]],
  },
  squeeze: {
    title: 'Pinching sin x / x', desc: 'The curve sin x over x lies between cos x and the constant 1. All three meet at height 1 above x = 0.',
    view: [-3.4, 3.4, -0.7, 1.7],
    params: { x: ['x', 0.01, 3, 0.01, 2.4, 'input'] },
    drag: [['x', 'Input x', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [
      [0, 'The violet strip shows how much room the amber curve has.', { x: 2.4 }],
      [4, 'Move toward 0. The bounds close in from above and below.', { x: 0.8 }],
      [7, 'No room is left. All three curves meet at 1.', { x: 0.02 }],
    ],
    draw: ({ x }) => [
      el.area('room', 'area', () => 1, 'cos(x)', [-x!, x!]),
      el.fn('low', 'input', 'cos(x)', 'cos x'), el.fn('high', 'slope', () => 1, '1'),
      el.fn('mid', 'output', 'sin(x)/x', 'sin x / x'),
      el.pt('low.pt', 'input', [x!, Math.cos(x!)]), el.pt('mid.pt', 'output', [x!, Math.sin(x!) / x!]), el.pt('high.pt', 'slope', [x!, 1]),
      el.hole('mid.hole', 'output', [0, 1]),
    ],
    readouts: [[String.raw`\cos x`, 'input', (p) => Math.cos(p.x!)], [String.raw`\frac{\sin x}{x}`, 'output', (p) => Math.sin(p.x!) / p.x!]],
  },
  infinity: {
    title: 'Walls and horizons', desc: 'The graph of 2x² over x² − 1 with vertical asymptotes at 1 and −1 and the horizontal asymptote y = 2.',
    view: [-4, 9, -7, 11],
    params: { x: ['x', 0, 8.5, 0.001, 3, 'input'] },
    drag: [['x', 'Input x', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [
      [0, 'Start at x = 3 and go right.', { x: 3 }],
      [4, 'The gap to the line y = 2 keeps shrinking.', { x: 8.2 }],
      [7, 'Now come back toward the wall at x = 1.', { x: 1.6 }],
      [9.5, 'The outputs climb past every bound.', { x: 1.12 }],
      [12, 'On the other side of the wall they fall without bound instead.', { x: 0.88 }],
    ],
    draw: ({ x }) => {
      const y = pole(x!);
      return [
        el.asym('wall.1', 'x', 1), el.asym('wall.2', 'x', -1), el.line('level', 'slope', [0, 2], [1, 2], { label: 'y = 2', dashed: true }),
        el.fn('curve', 'output', pole, { label: 'f(x)', breaks: [-1, 1] }),
        el.seg('inp', 'input', [x!, 0], [x!, y], { dashed: true }), x! > 1.3 && el.seg('gap', 'area', [x!, 2], [x!, y], x! < 5 ? 'gap' : undefined), el.pt('curve.pt', 'output', [x!, y]),
      ];
    },
    readouts: [['f(x)', 'output', (p) => pole(p.x!)], [String.raw`f(x) - 2`, 'area', (p) => pole(p.x!) - 2]],
  },
  continuity: {
    title: 'Three ways to break', desc: 'A curve that can be continuous, or have a removable, jump or infinite discontinuity at x = 1.',
    view: [-1.6, 3.6, -1.6, 5.4],
    params: { kind: [String.raw`\text{type}`, 0, 3, 1, 0, 'alert', 'integer'], x: ['x', -1, 0.99, 0.01, -0.5, 'input'] },
    drag: [['x', 'Input x', 'input', (p) => [p.x!, 0], ([x]) => ({ x })]],
    frames: [
      [0, 'Type 0: no break. The value at 1 is exactly where the curve is heading.', { kind: 0, x: -0.5 }],
      [3, 'The curve passes through every height on the way.', { kind: 0, x: 0.98 }],
      [3.1, 'Type 1, removable: one point is out of place.', { kind: 1, x: 0.2 }, 'linear'],
      [6, 'The approach still has a clear target.', { kind: 1, x: 0.98 }],
      [6.1, 'Type 2, jump: the right piece starts somewhere else.', { kind: 2, x: 0.2 }, 'linear'],
      [9, 'Left and right disagree, so no value at 1 can help.', { kind: 2, x: 0.98 }],
      [9.1, 'Type 3, infinite: the curve runs up a wall.', { kind: 3, x: 0 }, 'linear'],
      [12, 'There is no target at all.', { kind: 3, x: 0.7 }],
    ],
    draw: ({ kind, x }) => {
      const k = Math.round(kind!);
      const f = (v: number) => (k === 3 ? 0.35 / (v - 1) ** 2 + 0.5 : k === 2 && v > 1 ? v + 2 : 0.5 * v * v + 1);
      const target = 1.5;
      return [
        k === 3 && el.asym('wall', 'x', 1), k === 0 && el.line('level', 'slope', [0, 1.2], [1, 1.2], { dashed: true, label: 'N' }),
        el.fn('curve', 'output', f, { label: 'f(x)', breaks: k > 1 ? [1] : [] }),
        el.seg('lim', 'output', [0, f(x!)], [x!, f(x!)], { dashed: true }), el.pt('lim.pt', 'output', [x!, f(x!)]),
        k === 0 && el.pt('val', 'input', [1, target], 'f(1)'),
        k === 1 && el.hole('lim.hole', 'output', [1, target]), k === 1 && el.pt('val', 'input', [1, 3], 'f(1)'),
        k === 2 && el.pt('val', 'input', [1, target], 'f(1)'), k === 2 && el.hole('jump', 'alert', [1, 3]),
      ];
    },
  },
  'epsilon-delta': {
    title: 'The epsilon–delta microscope', desc: 'The line 2x + 1 near x = 1, with a horizontal band of half-width epsilon around 3 and a vertical band of half-width delta around 1.',
    view: [-1, 3, -0.2, 6.2],
    params: { eps: [String.raw`\varepsilon`, 0.05, 2, 0.01, 1.2, 'output'], del: [String.raw`\delta`, 0.02, 1.6, 0.01, 1.4, 'input'] },
    drag: [['e', 'Epsilon', 'output', (p) => [1, 3 + p.eps!], ([, y]) => ({ eps: y - 3 })], ['d', 'Delta', 'input', (p) => [1 + p.del!, 0], ([x]) => ({ del: x - 1 })]],
    frames: [
      [0, 'The challenge: stay inside the amber band. This cyan band is too wide, and the coral parts escape.', { eps: 1.2, del: 1.4 }],
      [4, 'Narrow the cyan band until nothing escapes. Here δ = ε/2 = 0.6.', { eps: 1.2, del: 0.6 }],
      [6.5, 'A stricter challenge. The old δ fails again.', { eps: 0.4, del: 0.6 }],
      [9.5, 'The same rule wins: δ = ε/2 = 0.2.', { eps: 0.4, del: 0.2 }],
    ],
    draw: ({ eps, del }) => {
      const f = (x: number) => 2 * x + 1;
      const edge = Math.min(del!, eps! / 2);
      return [
        el.band('eps', 'output', 'y', [3 - eps!, 3 + eps!]), el.band('del', 'input', 'x', [1 - del!, 1 + del!]),
        el.fn('curve', 'neutral', f, 'f(x) = 2x + 1'),
        el.seg('good', 'slope', [1 - edge, f(1 - edge)], [1 + edge, f(1 + edge)]),
        del! > eps! / 2 + 1e-9 && el.seg('bad.1', 'alert', [1 + edge, f(1 + edge)], [1 + del!, f(1 + del!)]),
        del! > eps! / 2 + 1e-9 && el.seg('bad.2', 'alert', [1 - del!, f(1 - del!)], [1 - edge, f(1 - edge)]),
        el.hole('hole', 'neutral', [1, 3]),
      ];
    },
    readouts: [[String.raw`\varepsilon / 2`, 'output', (p) => p.eps! / 2], [String.raw`\delta`, 'input', (p) => p.del!]],
  },
};
