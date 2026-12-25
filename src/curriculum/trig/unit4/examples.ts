import { el, fig, t, type ExampleDef } from '../../authoring';

const PI = Math.PI, D = PI / 180;
const at = (d: number, r = 1) => [r * Math.cos(d * D), r * Math.sin(d * D)] as const;
const C = [-1.9, 1.9, -1.45, 1.45] as const;
const unit = el.circle('unit', 'neutral', [0, 0], 1);

export const examples: Record<string, ExampleDef[]> = {
  'fundamental-identities': [
    { level: 'basic', q: t`Simplify $\cos x + \sin x\tan x$.`,
      fig: fig([-5, 5, -4, 4], [[0, el.fn('L', 'input', (x) => Math.cos(x) + Math.sin(x) * Math.tan(x), { label: 'expression', breaks: [-1.5 * PI, -PI / 2, PI / 2, 1.5 * PI] })], [3, el.fn('R', 'output', (x) => 1 / Math.cos(x), { label: 'sec x', dashed: true, breaks: [-1.5 * PI, -PI / 2, PI / 2, 1.5 * PI] })]], { pi: true }),
      steps: [['Rewrite', t`\cos x + \sin x \cdot \frac{\sin x}{\cos x}`, 'Everything with sine and cosine.'], ['Common denominator', t`\frac{\cos^2 x + \sin^2 x}{\cos x}`, 'Pythagoras is waiting in the numerator.'], ['Finish', t`\frac{1}{\cos x} = @y:R{\sec x}`, 'The two curves are the same.']] },
    { level: 'intermediate', q: t`Write $\frac{1}{1 + \sin x}$ without a sum in the denominator.`,
      fig: fig([-1, 7, -1, 6], [[0, el.fn('L', 'input', (x) => 1 / (1 + Math.sin(x)), { label: 'f', breaks: [1.5 * PI] })], [1, el.asym('w', 'x', 1.5 * PI, '3π/2')]], { pi: true }),
      steps: [['Conjugate', t`\frac{1 - \sin x}{(1 + \sin x)(1 - \sin x)}`, 'The denominator becomes $1 - \\sin^2 x$. It is 0 at the wall $x = \\frac{3\\pi}{2}$, as before.'], ['Pythagoras', t`\frac{1 - \sin x}{\cos^2 x}`, 'One square below.'], ['Split', t`\sec^2 x - \sec x\tan x`, 'In calculus, both terms are derivatives you know.']] },
    { level: 'exam', q: t`$\sin x + \cos x = \frac{1}{5}$ with $0 < x < \pi$. Find $\sin x$ and $\cos x$.`,
      fig: fig(C, [[0, unit, el.fn('l', 'area', (x) => 0.2 - x, 'x + y = 1/5')], [3, el.pt('P', 'output', [-0.6, 0.8], '(−3/5, 4/5)')], [3, el.pt('no', 'alert', [0.8, -0.6], '(4/5, −3/5)')]], { equal: true }),
      steps: [['Square', t`1 + 2\sin x\cos x = \tfrac{1}{25} \Rightarrow \sin x\cos x = -\tfrac{12}{25}`, 'You know the sum and the product of two numbers.'], ['Quadratic', t`u^2 - \tfrac{1}{5}u - \tfrac{12}{25} = 0 \Rightarrow u = \tfrac{4}{5} \text{ or } -\tfrac{3}{5}`, 'Both numbers solve this equation.'], ['Choose', t`@y:P{\sin x = \tfrac{4}{5}, \; \cos x = -\tfrac{3}{5}}`, 'The sine is positive between 0 and $\\pi$. That excludes the lower point.']] },
  ],
  verifying: [
    { level: 'basic', q: t`Prove $(1 - \cos^2 x)(1 + \cot^2 x) = 1$.`,
      fig: fig([-1, 7, -1, 4], [[0, el.fn('L', 'input', (x) => Math.sin(x) ** 2 * (1 + 1 / Math.tan(x) ** 2), { label: 'left side', breaks: [0, PI, 2 * PI] }), el.hole('L.a', 'input', [0, 1]), el.hole('L.b', 'input', [PI, 1])]], { pi: true }),
      steps: [['Two identities', t`@x:L{(1 - \cos^2 x)(1 + \cot^2 x)} = \sin^2 x \cdot \csc^2 x`, 'Each bracket is one of the Pythagorean identities.'], ['Reciprocals', t`\sin^2 x \cdot \frac{1}{\sin^2 x} = 1`, 'Valid where the cotangent is defined, so not at multiples of $\\pi$.']] },
    { level: 'intermediate', q: t`Prove $\frac{1}{1 - \sin x} + \frac{1}{1 + \sin x} = 2\sec^2 x$.`,
      fig: fig([-5, 5, -1, 9], [[0, el.fn('L', 'input', (x) => 2 / Math.cos(x) ** 2, { label: 'left side', breaks: [-1.5 * PI, -PI / 2, PI / 2, 1.5 * PI] })], [3, el.pt('p', 'output', [0, 2], '2')]], { pi: true }),
      steps: [['Common denominator', t`\frac{(1 + \sin x) + (1 - \sin x)}{(1 - \sin x)(1 + \sin x)}`, 'Start with the left side, the more complicated one.'], ['Simplify', t`\frac{2}{1 - \sin^2 x} = \frac{2}{\cos^2 x}`, 'The sines cancel above and make a square below.'], ['Finish', t`2\sec^2 x`, 'Quick check at $x = 0$: both sides are 2.']] },
    { level: 'exam', q: t`Prove $\frac{\sin x}{1 - \cos x} - \cot x = \csc x$.`,
      fig: fig([-1, 7, -5, 5], [[0, el.fn('L', 'input', (x) => 1 / Math.sin(x), { label: 'left side', breaks: [0, PI, 2 * PI] })]], { pi: true }),
      steps: [['Conjugate', t`\frac{\sin x(1 + \cos x)}{(1 - \cos x)(1 + \cos x)} = \frac{\sin x(1 + \cos x)}{\sin^2 x}`, 'Only the first term needs work.'], ['Cancel and split', t`\frac{1 + \cos x}{\sin x} = \csc x + \cot x`, 'Two fractions.'], ['Subtract', t`\csc x + @c{\cot x} - @c{\cot x} = \csc x`, 'Only now does the second term come in.']] },
  ],
  'sum-difference': [
    { level: 'basic', q: t`Find $\cos 75^\circ$ exactly.`,
      fig: fig(C, [[0, unit, el.arc('a', 'area', [0, 0], 0.35, [0, 45 * D], '45°'), el.arc('b', 'slope', [0, 0], 0.5, [45 * D, 75 * D], '30°')], [2, el.seg('c', 'input', [0, 0], [Math.cos(75 * D), 0], '0.26'), el.pt('P', 'output', at(75), '75°')]], { equal: true }),
      steps: [['Split', t`\cos(@A:a{45^\circ} + @m:b{30^\circ}) = \cos 45^\circ\cos 30^\circ - \sin 45^\circ\sin 30^\circ`, 'Minus sign for the cosine of a sum.'], ['Values', t`\tfrac{\sqrt{2}}{2} \cdot \tfrac{\sqrt{3}}{2} - \tfrac{\sqrt{2}}{2} \cdot \tfrac{1}{2} = @x:c{\tfrac{\sqrt{6} - \sqrt{2}}{4}}`, 'About 0.26. Small and positive, as the picture shows.']] },
    { level: 'intermediate', q: t`$\sin\alpha = \frac{3}{5}$ in quadrant II and $\cos\beta = -\frac{5}{13}$ in quadrant III. Find $\sin(\alpha + \beta)$.`,
      fig: fig(C, [[0, unit, el.pt('A', 'input', [-0.8, 0.6], 'α')], [1, el.pt('B', 'area', [-5 / 13, -12 / 13], 'β')], [3, el.pt('S', 'slope', [56 / 65, 33 / 65], 'α + β')]], { equal: true }),
      steps: [['Cosine of α', t`@x:A{\cos\alpha = -\tfrac{4}{5}}`, 'Negative in quadrant II.'], ['Sine of β', t`@A:B{\sin\beta = -\tfrac{12}{13}}`, 'Negative in quadrant III.'], ['Formula', t`\tfrac{3}{5}\left(-\tfrac{5}{13}\right) + \left(-\tfrac{4}{5}\right)\left(-\tfrac{12}{13}\right) = \tfrac{-15 + 48}{65} = @m:S{\tfrac{33}{65}}`, 'The height of the point at $\\alpha + \\beta$.']] },
    { level: 'exam', q: t`Show that $\arctan\frac{1}{2} + \arctan\frac{1}{3} = \frac{\pi}{4}$.`,
      fig: fig([-0.4, 3.2, -0.4, 2.4], [[0, el.seg('a', 'input', [0, 0], [2, 1], 'slope 1/2'), el.seg('b', 'output', [0, 0], [2.4, 0.8], 'slope 1/3')], [2, el.seg('s', 'slope', [0, 0], [2, 2], 'slope 1')]], { equal: true }),
      steps: [['Tangent of the sum', t`\frac{@x:a{\tfrac{1}{2}} + @y:b{\tfrac{1}{3}}}{1 - \tfrac{1}{2} \cdot \tfrac{1}{3}} = \frac{5/6}{5/6} = 1`, 'Call the angles $\\alpha$ and $\\beta$.'], ['Which angle?', t`@m:s{\alpha + \beta = \tfrac{\pi}{4}}`, 'Both angles are between 0 and $\\frac{\\pi}{4}$, so the sum is below $\\frac{\\pi}{2}$. There, only $\\frac{\\pi}{4}$ has tangent 1.']] },
  ],
  'double-half': [
    { level: 'basic', q: t`$\cos\theta = \frac{4}{5}$ and $\theta$ is acute. Find $\sin 2\theta$ and $\cos 2\theta$.`,
      fig: fig(C, [[0, unit, el.pt('P', 'input', [0.8, 0.6], 'θ')], [2, el.pt('Q', 'output', [7 / 25, 24 / 25], '2θ')]], { equal: true }),
      steps: [['Sine', t`@x:P{\sin\theta = \tfrac{3}{5}}`, 'From Pythagoras, positive.'], ['Double', t`\sin 2\theta = 2 \cdot \tfrac{3}{5} \cdot \tfrac{4}{5} = @y:Q{\tfrac{24}{25}}, \quad \cos 2\theta = \tfrac{16}{25} - \tfrac{9}{25} = @y:Q{\tfrac{7}{25}}`, 'Check: $24^2 + 7^2 = 25^2$.']] },
    { level: 'intermediate', q: t`Find $\tan 22.5^\circ$ exactly.`,
      fig: fig([-0.4, 1.8, -0.3, 1.3], [[0, el.seg('b', 'input', [0, 0], [1, 1], '45°')], [1, el.seg('h', 'output', [0, 0], [1.4, 1.4 * (Math.SQRT2 - 1)], '22.5°')], [2, el.seg('t', 'slope', [1, 0], [1, Math.SQRT2 - 1], '√2 − 1')]], { equal: true }),
      steps: [['Formula', t`\tan\tfrac{\theta}{2} = \frac{1 - \cos\theta}{\sin\theta}`, 'It follows from $\\sin^2$ and $\\sin\\cos$ of the half angle, and it needs no sign. Use it with $\\theta = 45^\\circ$.'], ['Substitute', t`\frac{1 - \frac{\sqrt{2}}{2}}{\frac{\sqrt{2}}{2}} = \frac{2 - \sqrt{2}}{\sqrt{2}} = @m:t{\sqrt{2} - 1}`, 'About 0.41.']] },
    { level: 'exam', q: t`Write $\cos^4 x$ without powers.`,
      fig: fig([-1, 7, -0.4, 1.4], [[0, el.fn('f', 'output', (x) => Math.cos(x) ** 4, 'cos⁴x')], [3, el.seg('m', 'area', [-1, 3 / 8], [7, 3 / 8], { label: '3/8', dashed: true })]], { pi: true }),
      steps: [['Square of a square', t`@y:f{\cos^4 x} = \left(\frac{1 + \cos 2x}{2}\right)^2 = \frac{1 + 2\cos 2x + \cos^2 2x}{4}`, 'Lower the power once.'], ['Again', t`\cos^2 2x = \frac{1 + \cos 4x}{2}`, 'The same formula with $2x$ inside.'], ['Collect', t`@A:m{\tfrac{3}{8}} + \tfrac{1}{2}\cos 2x + \tfrac{1}{8}\cos 4x`, 'Check at 0: $\\frac{3}{8} + \\frac{4}{8} + \\frac{1}{8} = 1$. The first number is the average height of the curve.']] },
  ],
  equations: [
    { level: 'basic', q: t`Solve $2\cos x + 1 = 0$ on $[0, 2\pi)$.`,
      fig: fig(C, [[0, unit, el.seg('l', 'input', [-0.5, -1.3], [-0.5, 1.3], { label: '−1/2', dashed: true })], [1, el.pt('a', 'slope', at(120), '2π/3')], [2, el.pt('b', 'output', at(240), '4π/3')]], { equal: true }),
      steps: [['Isolate', t`\cos x = @x:l{-\tfrac{1}{2}} \Rightarrow @m:a{x = \tfrac{2\pi}{3}}`, 'Reference angle $\\frac{\\pi}{3}$, quadrant II.'], ['Partner', t`2\pi - \tfrac{2\pi}{3} = @y:b{\tfrac{4\pi}{3}}`, 'Same horizontal coordinate, below the axis.']] },
    { level: 'intermediate', q: t`Solve $\sin 2x = \frac{1}{2}$ on $[0, 2\pi)$.`,
      fig: fig([-0.5, 6.8, -1.6, 1.6], [[0, el.fn('w', 'slope', 'sin(2x)', 'sin 2x'), el.seg('l', 'output', [-0.5, 0.5], [6.8, 0.5], { label: '1/2', dashed: true })], [2, ...[15, 75, 195, 255].map((d, i) => el.pt(`s.k${i}`, 'area', [d * D, 0.5]))]], { pi: true }),
      steps: [['Two turns', t`2x = \tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{13\pi}{6}, \tfrac{17\pi}{6}`, 'When $x$ runs through one turn, $2x$ runs through two.'], ['Divide', t`x = @A:s{\tfrac{\pi}{12}, \tfrac{5\pi}{12}, \tfrac{13\pi}{12}, \tfrac{17\pi}{12}}`, 'Four meeting points, as the picture shows.']] },
    { level: 'exam', q: t`Solve $\cos 2x + 3\sin x = 2$ on $[0, 2\pi)$.`,
      fig: fig([-0.5, 6.8, -5, 3], [[0, el.fn('f', 'output', (x) => Math.cos(2 * x) + 3 * Math.sin(x), 'left side'), el.seg('l', 'input', [-0.5, 2], [6.8, 2], { label: '2', dashed: true })], [3, ...[30, 90, 150].map((d, i) => el.pt(`s.k${i}`, 'slope', [d * D, 2]))]], { pi: true }),
      steps: [['One function', t`1 - 2\sin^2 x + 3\sin x = 2`, 'Choose the form of $\\cos 2x$ that contains only the sine.'], ['Factor', t`2\sin^2 x - 3\sin x + 1 = (2\sin x - 1)(\sin x - 1) = 0`, 'A quadratic in $\\sin x$.'], ['Solve', t`x = @m:s{\tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{\pi}{2}}`, 'From $\\sin x = \\frac{1}{2}$ and $\\sin x = 1$.']] },
  ],
};
