import { el, fig, t, type ExampleDef, type SceneElement } from '../../authoring';

const D = Math.PI / 180;
const V = [-1.9, 1.9, -1.45, 1.45] as const;
const at = (d: number, r = 1) => [r * Math.cos(d * D), r * Math.sin(d * D)] as const;
const circle = el.circle('unit', 'neutral', [0, 0], 1);
const coords = (d: number, cos: string, sin: string): SceneElement[] => [el.seg('cos', 'input', [0, 0], [at(d)[0], 0], cos), el.seg('sin', 'output', [at(d)[0], 0], at(d), sin)];

export const examples: Record<string, ExampleDef[]> = {
  'unit-circle': [
    { level: 'basic', q: t`Find $\sin 270^\circ$ and $\cos 270^\circ$.`,
      fig: fig(V, [[0, circle, el.vec('arm', 'output', [0, 0], [0, -1], '270°')], [1, el.pt('P', 'output', [0, -1], '(0, −1)')]], { equal: true }),
      steps: [['Locate', t`@y:arm{270^\circ}: \text{ straight down}`, 'Three quarters of a turn.'], ['Read', t`@y:P{(0, -1)} \Rightarrow \cos 270^\circ = 0, \; \sin 270^\circ = -1`, 'Horizontal first, vertical second.']] },
    { level: 'intermediate', q: t`$\cos\theta = -\frac{5}{13}$ and $\theta$ is in quadrant III. Find $\sin\theta$.`,
      fig: fig(V, [[0, circle, el.seg('cos', 'input', [0, 0], [-5 / 13, 0], '−5/13')], [2, el.seg('sin', 'output', [-5 / 13, 0], [-5 / 13, -12 / 13], '−12/13'), el.pt('sin.P', 'output', [-5 / 13, -12 / 13])]], { equal: true }),
      steps: [['Identity', t`\sin^2\theta = 1 - \left(@x:cos{-\tfrac{5}{13}}\right)^2 = \tfrac{144}{169}`, 'From $\\sin^2\\theta + \\cos^2\\theta = 1$.'], ['Sign', t`\sin\theta = @y:sin{-\tfrac{12}{13}}`, 'In quadrant III the point is below the axis.']] },
    { level: 'exam', q: t`The terminal side of $\theta$ lies on the line $y = -2x$ in quadrant II. Find $\sin\theta$ and $\cos\theta$ exactly.`,
      fig: fig([-3, 3, -2.3, 2.3], [[0, el.fn('line', 'slope', '-2x', 'y = −2x'), circle], [1, el.pt('Q', 'area', [-1, 2], '(−1, 2)')], [3, el.pt('P', 'output', [-1 / Math.sqrt(5), 2 / Math.sqrt(5)], 'P')]], { equal: true }),
      steps: [['Pick a point', t`@A:Q{(-1, 2)}`, 'Any point of the line in quadrant II works.'], ['Distance', t`r = \sqrt{1 + 4} = \sqrt{5}`, 'Always positive.'], ['Divide', t`@y:P{P} = \left(-\tfrac{\sqrt{5}}{5}, \tfrac{2\sqrt{5}}{5}\right)`, 'Dividing by $r$ moves the point onto the unit circle: $\\cos\\theta = -\\frac{\\sqrt{5}}{5}$, $\\sin\\theta = \\frac{2\\sqrt{5}}{5}$.']] },
  ],
  signs: [
    { level: 'basic', q: t`Find the quadrant of $\theta$ if $\sin\theta < 0$ and $\tan\theta < 0$.`,
      fig: fig(V, [[0, circle], [1, el.rect('low', 'output', -1.9, -1.45, 3.8, 1.45, { opacity: 0.5 })], [2, el.rect('both', 'slope', 0, -1.45, 1.9, 1.45), el.txt('both.t', 'slope', [1.3, -1.1], 'IV')]], { equal: true }),
      steps: [['Sine', t`@y:low{\sin\theta < 0}: \text{ III or IV}`, 'Below the horizontal axis.'], ['Tangent', t`\tan\theta < 0: \text{ II or IV} \Rightarrow @m:both{\text{IV}}`, 'The signs of the coordinates differ.']] },
    { level: 'intermediate', q: t`$\sin\theta = 0.6$. Find $\sin(-\theta)$, $\sin(180^\circ - \theta)$ and $\sin(180^\circ + \theta)$.`,
      fig: fig(V, [[0, circle, el.pt('P', 'output', [0.8, 0.6], 'θ')], [1, el.pt('neg', 'alert', [0.8, -0.6], '−θ')], [2, el.pt('sup', 'slope', [-0.8, 0.6], '180° − θ')], [3, el.pt('half', 'area', [-0.8, -0.6], '180° + θ')]], { equal: true }),
      steps: [['Mirror below', t`@e:neg{\sin(-\theta)} = -0.6`, 'The height changes sign.'], ['Mirror sideways', t`@m:sup{\sin(180^\circ - \theta)} = 0.6`, 'Same height.'], ['Half turn', t`@A:half{\sin(180^\circ + \theta)} = -0.6`, 'Both coordinates change sign.']] },
    { level: 'exam', q: t`Without a calculator, order $\sin 1$, $\sin 2$, $\sin 3$ and $\sin 4$ (radians).`,
      fig: fig(V, [[0, circle], [1, el.pt('one', 'input', at(1 / D), '1'), el.pt('two', 'output', at(2 / D), '2'), el.pt('three', 'slope', at(3 / D), '3'), el.pt('four', 'alert', at(4 / D), '4')]], { equal: true }),
      steps: [['Place', t`1 \approx 57^\circ, \; 2 \approx 115^\circ, \; 3 \approx 172^\circ, \; 4 \approx 229^\circ`, 'One radian is about 57.3°.'], ['Reference angles', t`@x:one{57^\circ}, \; @y:two{65^\circ}, \; @m:three{8^\circ}, \; @e:four{49^\circ}`, 'The first three points are above the axis, the last one is below.'], ['Order', t`@e:four{\sin 4} < 0 < @m:three{\sin 3} < @x:one{\sin 1} < @y:two{\sin 2}`, 'Above the axis, a larger reference angle means a larger sine.']] },
  ],
  'six-functions': [
    { level: 'basic', q: t`Find $\sec 180^\circ$ and $\csc 180^\circ$.`,
      fig: fig(V, [[0, circle, el.pt('P', 'output', [-1, 0], '(−1, 0)')]], { equal: true }),
      steps: [['Secant', t`\sec 180^\circ = \frac{1}{\cos 180^\circ} = \frac{1}{-1} = -1`, 'The horizontal coordinate of $P$ is $-1$.'], ['Cosecant', t`\csc 180^\circ = \frac{1}{0}: \text{ undefined}`, 'The vertical coordinate is 0.']] },
    { level: 'intermediate', q: t`$\tan\theta = -\frac{3}{4}$ and $\cos\theta > 0$. Find the other five functions.`,
      fig: fig([-6, 6, -4.5, 4.5], [[0, el.circle('c', 'neutral', [0, 0], 5, { opacity: 0.4 })], [1, el.pt('P', 'output', [4, -3], '(4, −3)')], [2, el.seg('r', 'area', [0, 0], [4, -3], '5')]], { equal: true }),
      steps: [['Quadrant and point', t`\text{IV}: \; @y:P{(4, -3)}`, 'Positive cosine and negative tangent. The ratio $\\frac{y}{x}$ is $-\\frac{3}{4}$.'], ['Distance', t`@A:r{r} = 5`, 'A 3-4-5 triangle.'], ['Read', t`\sin\theta = -\tfrac{3}{5}, \; \cos\theta = \tfrac{4}{5}, \; \csc\theta = -\tfrac{5}{3}, \; \sec\theta = \tfrac{5}{4}, \; \cot\theta = -\tfrac{4}{3}`, 'Reciprocals keep their signs.']] },
    { level: 'exam', q: t`In quadrant II, $\sec\theta = -3$. Find $\tan\theta$ and $\sin\theta$ exactly.`,
      fig: fig([-3.6, 2.2, -1.4, 3], [[0, circle, el.seg('sec', 'area', [0, 0], [-3, 0], 'sec'), el.pt('P', 'output', [-1 / 3, Math.sqrt(8) / 3], 'P')], [1, el.seg('tan', 'slope', [-1 / 3, Math.sqrt(8) / 3], [-3, 0], 'tan')], [3, el.seg('sin', 'output', [-1 / 3, 0], [-1 / 3, Math.sqrt(8) / 3], 'sin')]], { equal: true }),
      steps: [['Identity', t`@m:tan{\tan^2\theta} = @A:sec{(-3)^2} - 1 = 8`, '$1 + \\tan^2\\theta = \\sec^2\\theta$.'], ['Sign', t`\tan\theta = -2\sqrt{2}`, 'The tangent is negative in quadrant II.'], ['Sine', t`@y:sin{\sin\theta} = \tan\theta\cos\theta = -2\sqrt{2} \cdot \left(-\tfrac{1}{3}\right) = \tfrac{2\sqrt{2}}{3}`, 'The cosine is $\\frac{1}{\\sec\\theta}$. The result is positive, as it should be.']] },
  ],
  'exact-values': [
    { level: 'basic', q: t`Find $\cos 135^\circ$ and $\sin 135^\circ$.`,
      fig: fig(V, [[0, circle, el.pt('P', 'output', at(135), '135°'), el.arc('ref', 'area', [0, 0], 0.3, [135 * D, Math.PI], '45°')], [2, ...coords(135, '−√2/2', '√2/2')]], { equal: true }),
      steps: [['Reference angle', t`180^\circ - 135^\circ = @A:ref{45^\circ}`, 'Quadrant II.'], ['Signs', t`\cos 135^\circ = @x:cos{-\tfrac{\sqrt{2}}{2}}, \quad \sin 135^\circ = @y:sin{\tfrac{\sqrt{2}}{2}}`, 'Left and up.']] },
    { level: 'intermediate', q: t`Find $\tan\left(-\frac{7\pi}{6}\right)$.`,
      fig: fig(V, [[0, circle, el.arc('a', 'area', [0, 0], 0.4, [-210 * D, 0], '−210°')], [1, el.pt('P', 'output', at(150), '150°')], [2, ...coords(150, '−√3/2', '1/2')]], { equal: true }),
      steps: [['Coterminal', t`@A:a{-\tfrac{7\pi}{6}} + 2\pi = @y:P{\tfrac{5\pi}{6}}`, 'That is 150°, in quadrant II.'], ['Divide', t`\tan\tfrac{5\pi}{6} = \frac{@y:sin{1/2}}{@x:cos{-\sqrt{3}/2}} = -\frac{1}{\sqrt{3}} = -\frac{\sqrt{3}}{3}`, 'Reference angle 30°, negative in quadrant II.']] },
    { level: 'exam', q: t`Find all $\theta$ in $[0, 2\pi)$ with $\sin\theta = -\frac{\sqrt{3}}{2}$.`,
      fig: fig(V, [[0, circle, el.seg('level', 'alert', [-1.6, -Math.sqrt(3) / 2], [1.6, -Math.sqrt(3) / 2], { label: '−√3/2', dashed: true })], [2, el.pt('A', 'output', at(240), '4π/3')], [3, el.pt('B', 'slope', at(300), '5π/3')]], { equal: true }),
      steps: [['Reference angle', t`\sin\theta_r = \tfrac{\sqrt{3}}{2} \Rightarrow \theta_r = \tfrac{\pi}{3}`, 'Ignore the sign for now. The dashed level is below the axis.'], ['Quadrant III', t`\theta = \pi + \tfrac{\pi}{3} = @y:A{\tfrac{4\pi}{3}}`, 'First point on the level.'], ['Quadrant IV', t`\theta = 2\pi - \tfrac{\pi}{3} = @m:B{\tfrac{5\pi}{3}}`, 'Its mirror image. These are all.']] },
  ],
};
