import { el, fig, t, type ExampleDef } from '../../authoring';

const PI = Math.PI;
const W = [-1, 7, -2, 2] as const;
const stretch = (id: string, f: (x: number) => number, a: number, b: number) => el.par(id, 'slope', (x) => [x, f(x)], [a, b]);

export const examples: Record<string, ExampleDef[]> = {
  'sine-cosine-graphs': [
    { level: 'basic', q: t`Sketch one period of $y = \cos x$ with five key points.`,
      fig: fig(W, [[1, ...[1, 0, -1, 0, 1].map((y, i) => el.pt(`key.k${i}`, 'input', [(i * PI) / 2, y]))], [2, el.fn('w', 'output', 'cos(x)', 'cos x')]], { pi: true }),
      steps: [['Points', t`@x:key{(0, 1), \left(\tfrac{\pi}{2}, 0\right), (\pi, -1), \left(\tfrac{3\pi}{2}, 0\right), (2\pi, 1)}`, 'One for each quarter turn.'], ['Join', t`@y:w{\cos x}`, 'Round at the tops and bottoms, almost straight where it crosses the axis.']] },
    { level: 'intermediate', q: t`Where in $[0, 2\pi]$ is $\sin x > \cos x$?`,
      fig: fig(W, [[0, el.fn('s', 'output', 'sin(x)', 'sin x'), el.fn('c', 'input', 'cos(x)', 'cos x')], [1, el.pt('a', 'alert', [PI / 4, Math.SQRT1_2], 'π/4'), el.pt('b', 'alert', [(5 * PI) / 4, -Math.SQRT1_2], '5π/4')], [2, el.band('ok', 'slope', 'x', [PI / 4, (5 * PI) / 4])]], { pi: true }),
      steps: [['Crossings', t`\tan x = 1 \Rightarrow x = @e:a{\tfrac{\pi}{4}}, @e:b{\tfrac{5\pi}{4}}`, 'Divide by $\\cos x$, which is not 0 at a crossing.'], ['Compare', t`@m:ok{\tfrac{\pi}{4} < x < \tfrac{5\pi}{4}}`, 'Test $x = \\pi$: $0 > -1$.']] },
    { level: 'exam', q: t`How many solutions does $\sin x = \frac{x}{10}$ have?`,
      fig: fig([-13, 13, -1.6, 1.6], [[0, el.fn('s', 'output', 'sin(x)', 'sin x'), el.fn('l', 'input', 'x/10', 'x/10')], [2, ...[2.8523, 7.0682, 8.4232].map((x, i) => el.pt(`p.k${i}`, 'slope', [x, x / 10]))], [3, el.pt('z', 'alert', [0, 0]), ...[2.8523, 7.0682, 8.4232].map((x, i) => el.pt(`n.k${i}`, 'area', [-x, -x / 10]))]], { pi: true }),
      steps: [['Where to look', t`\left|\tfrac{x}{10}\right| \le 1 \Rightarrow -10 \le x \le 10`, 'Outside, the line is above 1 or below $-1$.'], ['Positive side', t`@m:p{3 \text{ crossings}}`, 'One on the arch from 0 to $\\pi$. Two on the arch from $2\\pi$ to $3\\pi$: at its top the line is only at 0.785, below 1.'], ['Symmetry', t`3 + @A:n{3} + @e:z{1} = 7`, 'Both functions are odd, and $x = 0$ is a solution.']] },
  ],
  sinusoids: [
    { level: 'basic', q: t`Find amplitude, period and middle line of $y = 2\sin 4x - 1$.`,
      fig: fig([-0.5, 3.6, -4, 2.5], [[0, el.fn('w', 'output', '2sin(4x)-1', 'y')], [1, el.vec('amp', 'output', [PI / 8, -1], [PI / 8, 1], '2')], [2, el.vec('per', 'slope', [0, -3.4], [PI / 2, -3.4], 'π/2')], [3, el.seg('mid', 'area', [-0.5, -1], [3.6, -1], { label: 'y = −1', dashed: true })]], { pi: true }),
      steps: [['Amplitude', t`@y:amp{|A| = 2}`, 'The factor in front.'], ['Period', t`\frac{2\pi}{4} = @m:per{\frac{\pi}{2}}`, 'Four cycles fit between 0 and $2\\pi$.'], ['Middle line', t`@A:mid{y = -1}`, 'The number added at the end.']] },
    { level: 'intermediate', q: t`Find the phase shift of $y = 3\cos\left(2x + \frac{\pi}{3}\right)$ and the first top to the right of 0.`,
      fig: fig([-1.5, 5, -4, 4], [[0, el.fn('w', 'output', '3cos(2x+pi/3)', 'y')], [1, el.pt('c', 'input', [-PI / 6, 3], '−π/6')], [2, el.pt('n', 'slope', [(5 * PI) / 6, 3], '5π/6')]], { pi: true }),
      steps: [['Factor', t`2x + \tfrac{\pi}{3} = 2\left(x + \tfrac{\pi}{6}\right) \Rightarrow @x:c{C = -\tfrac{\pi}{6}}`, 'The cosine has a top where the inside is 0.'], ['Next top', t`-\tfrac{\pi}{6} + \pi = @m:n{\tfrac{5\pi}{6}}`, 'Add one period, $\\frac{2\\pi}{2} = \\pi$.']] },
    { level: 'exam', q: t`The tide is highest, 5.2 m, at 3:00 and lowest, 0.8 m, at 9:12. Model the depth $d$ after $t$ hours.`,
      fig: fig([-1, 17, -1, 7], [[0, el.pt('hi', 'output', [3, 5.2], '3:00'), el.pt('lo', 'input', [9.2, 0.8], '9:12')], [1, el.seg('mid', 'area', [-1, 3], [17, 3], { label: '3', dashed: true })], [2, el.vec('per', 'slope', [3, 6], [15.4, 6], '12.4 h')], [3, el.fn('w', 'output', (x) => 3 + 2.2 * Math.cos((2 * PI * (x - 3)) / 12.4), 'd')]]),
      steps: [['Levels', t`D = \tfrac{5.2 + 0.8}{2} = @A:mid{3}, \quad A = \tfrac{5.2 - 0.8}{2} = 2.2`, 'Average and half the difference.'], ['Period', t`2 \cdot (9.2 - 3) = @m:per{12.4}`, 'From a top to a bottom is only half a period. 9:12 is 9.2 hours.'], ['Equation', t`@y:w{d(t) = 3 + 2.2\cos\left(\tfrac{2\pi}{12.4}(t - 3)\right)}`, 'Use a cosine, because you know where a top is.']] },
  ],
  'other-graphs': [
    { level: 'basic', q: t`Find the period and the walls of $y = \tan 2x$.`,
      fig: fig([-1.8, 3.4, -4, 4], [[0, el.fn('w', 'slope', 'tan(2x)', { breaks: [-PI / 4, PI / 4, (3 * PI) / 4] })], [1, el.seg('per', 'input', [0, 0], [PI / 2, 0], 'π/2')], [2, el.asym('v.a', 'x', PI / 4, 'π/4'), el.asym('v.b', 'x', (3 * PI) / 4, '3π/4'), el.asym('v.c', 'x', -PI / 4, '−π/4')]], { pi: true }),
      steps: [['Period', t`@x:per{\tfrac{\pi}{2}}`, 'The tangent repeats after $\\pi$. Divide by 2.'], ['Walls', t`2x = \tfrac{\pi}{2} + k\pi \Rightarrow @e:v{x = \tfrac{\pi}{4} + \tfrac{k\pi}{2}}`, 'The inside hits a wall of the tangent.']] },
    { level: 'intermediate', q: t`Sketch $y = \sec x$ using $y = \cos x$.`,
      fig: fig([-2, 8, -4, 4], [[0, el.fn('c', 'input', 'cos(x)', { label: 'cos x', dashed: true })], [1, el.asym('v.a', 'x', -PI / 2), el.asym('v.b', 'x', PI / 2, 'π/2'), el.asym('v.c', 'x', (3 * PI) / 2, '3π/2')], [2, el.fn('s', 'area', (x) => 1 / Math.cos(x), { label: 'sec x', breaks: [-PI / 2, PI / 2, (3 * PI) / 2, (5 * PI) / 2] })]], { pi: true }),
      steps: [['Walls', t`@x:c{\cos x} = 0 \Rightarrow @e:v{x = \tfrac{\pi}{2} + k\pi}`, 'No reciprocal of 0.'], ['Branches', t`@A:s{\sec x} = \frac{1}{\cos x}`, 'They touch the cosine at its tops and bottoms and open away from it.']] },
    { level: 'exam', q: t`For which $x$ in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ is $\tan x \ge \sqrt{3}$?`,
      fig: fig([-1.8, 1.8, -5, 5], [[0, el.fn('w', 'slope', (x) => (Math.abs(x) < PI / 2 ? Math.tan(x) : NaN), 'tan x'), el.seg('l', 'output', [-1.8, Math.sqrt(3)], [1.8, Math.sqrt(3)], { label: '√3', dashed: true })], [1, el.pt('p', 'input', [PI / 3, Math.sqrt(3)], 'π/3')], [2, el.band('ok', 'area', 'x', [PI / 3, PI / 2])]], { pi: true }),
      steps: [['Border', t`\tan x = \sqrt{3} \Rightarrow @x:p{x = \tfrac{\pi}{3}}`, 'An exact value.'], ['Direction', t`@A:ok{\left[\tfrac{\pi}{3}, \tfrac{\pi}{2}\right)}`, 'The tangent increases, so larger $x$ give larger values. The wall itself is excluded.']] },
  ],
  'inverse-trig': [
    { level: 'basic', q: t`Find $\arccos\left(-\frac{\sqrt{2}}{2}\right)$.`,
      fig: fig([-1, 7, -1.8, 1.8], [[0, el.fn('c', 'neutral', 'cos(x)', { opacity: 0.5 }), stretch('part', Math.cos, 0, PI)], [1, el.seg('l', 'output', [-1, -Math.SQRT1_2], [7, -Math.SQRT1_2], { label: '−√2/2', dashed: true })], [2, el.pt('p', 'area', [(3 * PI) / 4, -Math.SQRT1_2], '3π/4')]], { pi: true }),
      steps: [['Question', t`\cos\theta = @y:l{-\tfrac{\sqrt{2}}{2}}, \quad @m:part{0 \le \theta \le \pi}`, 'The stretch for the cosine.'], ['Answer', t`@A:p{\theta = \tfrac{3\pi}{4}}`, 'Reference angle $\\frac{\\pi}{4}$, in quadrant II.']] },
    { level: 'intermediate', q: t`Find $\arcsin\left(\sin\frac{7\pi}{6}\right)$.`,
      fig: fig([-2.5, 5, -1.8, 1.8], [[0, el.fn('s', 'neutral', 'sin(x)', { opacity: 0.5 }), el.pt('q', 'alert', [(7 * PI) / 6, -0.5], '7π/6')], [1, el.seg('l', 'output', [-2.5, -0.5], [5, -0.5], { label: '−1/2', dashed: true })], [2, stretch('part', Math.sin, -PI / 2, PI / 2), el.pt('p', 'area', [-PI / 6, -0.5], '−π/6')]], { pi: true }),
      steps: [['Inside first', t`\sin@e:q{\tfrac{7\pi}{6}} = @y:l{-\tfrac{1}{2}}`, 'Quadrant III.'], ['Come back', t`\arcsin\left(-\tfrac{1}{2}\right) = @A:p{-\tfrac{\pi}{6}}`, 'Same height, but on the chosen stretch.']] },
    { level: 'exam', q: t`Write $\cos(2\arctan x)$ without trigonometric functions, using $\cos 2\theta = 2\cos^2\theta - 1$.`,
      fig: fig([-1, 5, -0.8, 3.2], [[0, el.seg('one', 'neutral', [0, 0], [3, 0], '1'), el.seg('x', 'output', [3, 0], [3, 2.2], 'x'), el.arc('t', 'neutral', [0, 0], 0.8, [0, Math.atan2(2.2, 3)], 'θ')], [1, el.seg('h', 'area', [0, 0], [3, 2.2], '√(1 + x²)')]], { equal: true }),
      steps: [['Triangle', t`\tan\theta = @y:x{x} \Rightarrow \cos\theta = \frac{1}{@A:h{\sqrt{1 + x^2}}}`, 'Opposite $x$, adjacent 1.'], ['Substitute', t`2 \cdot \frac{1}{1 + x^2} - 1 = \frac{1 - x^2}{1 + x^2}`, 'Common denominator. Check: $x = 1$ gives $\\cos\\frac{\\pi}{2} = 0$.']] },
  ],
};
