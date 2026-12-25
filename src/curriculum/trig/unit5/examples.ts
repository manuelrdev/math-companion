import { el, fig, t, type ExampleDef } from '../../authoring';

const PI = Math.PI, D = PI / 180;
const at = (d: number, r = 1) => [r * Math.cos(d * D), r * Math.sin(d * D)] as const;
const b1 = (10 * Math.sin(75 * D)) / Math.sin(45 * D), c1 = (10 * Math.sin(60 * D)) / Math.sin(45 * D);
const C7 = at(35, 10), W7 = Math.sqrt(49 - C7[1] ** 2);

export const examples: Record<string, ExampleDef[]> = {
  'law-of-sines': [
    { level: 'basic', q: t`In a triangle, $A = 45^\circ$, $B = 75^\circ$ and $a = 10$. Find $b$ and $c$.`,
      fig: fig([-2, 15, -2, 11], [[0, el.poly('tri', 'neutral', [[0, 0], [c1, 0], at(45, b1)], { filled: false }), el.arc('A', 'input', [0, 0], 1.4, [0, 45 * D], '45°'), el.seg('a', 'input', [c1, 0], at(45, b1), '10')], [2, el.seg('b', 'output', [0, 0], at(45, b1), '13.66')], [3, el.seg('c', 'area', [0, 0], [c1, 0], '12.25')]], { equal: true }),
      steps: [['Third angle', t`C = 180^\circ - 45^\circ - 75^\circ = 60^\circ`, 'Now all angles are known.'], ['Side b', t`@y:b{b} = \frac{@x:a{10}\sin 75^\circ}{\sin 45^\circ} \approx @y:b{13.66}`, 'Pair each side with its opposite angle.'], ['Side c', t`@A:c{c} = \frac{10\sin 60^\circ}{\sin 45^\circ} \approx @A:c{12.25}`, 'The order of the sides matches the order of the angles.']] },
    { level: 'intermediate', q: t`Solve for $B$: $A = 35^\circ$, $b = 10$, $a = 7$.`,
      fig: fig([-2, 14, -2, 8], [[0, el.seg('b', 'neutral', [0, 0], C7, '10'), el.arc('A', 'input', [0, 0], 1.4, [0, 35 * D], '35°'), el.seg('g', 'neutral', [0, 0], [14, 0])], [1, el.seg('h', 'slope', C7, [C7[0], 0], { label: '5.74', dashed: true })], [2, el.seg('one', 'output', C7, [C7[0] + W7, 0], '7'), el.pt('one.B', 'output', [C7[0] + W7, 0], '55.0°')], [3, el.seg('two', 'area', C7, [C7[0] - W7, 0], '7'), el.pt('two.B', 'area', [C7[0] - W7, 0], '125.0°')]], { equal: true }),
      steps: [['Height', t`@m:h{h} = 10\sin 35^\circ \approx @m:h{5.74} < 7 < 10`, 'Two triangles.'], ['Acute angle', t`\sin B = \frac{5.74}{7} \Rightarrow @y:one{B \approx 55.0^\circ}`, 'From the calculator.'], ['Obtuse angle', t`180^\circ - 55.0^\circ = @A:two{125.0^\circ}`, 'It fits, because $35^\\circ + 125^\\circ < 180^\\circ$.']] },
    { level: 'exam', q: t`From two points 100 m apart on a straight shore, a boat appears at $70^\circ$ and $50^\circ$ to the shore. How far is it from the shore?`,
      fig: fig([-15, 115, -12, 95], [[0, el.seg('s', 'neutral', [0, 0], [100, 0], '100 m'), el.seg('l', 'input', [0, 0], at(70, 88.46)), el.seg('r', 'neutral', [100, 0], at(70, 88.46)), el.arc('p', 'neutral', [0, 0], 14, [0, 70 * D], '70°'), el.arc('q', 'neutral', [100, 0], 14, [130 * D, PI], '50°')], [2, el.txt('l.t', 'input', [6, 46], '88.5')], [3, el.seg('d', 'output', at(70, 88.46), [at(70, 88.46)[0], 0], '83.1 m')]], { equal: true }),
      steps: [['Angle at the boat', t`180^\circ - 70^\circ - 50^\circ = 60^\circ`, 'It faces the known side.'], ['Distance to the boat', t`@x:l{\frac{100\sin 50^\circ}{\sin 60^\circ} \approx 88.5}`, 'The side opposite 50°.'], ['Height', t`@y:d{88.5\sin 70^\circ \approx 83.1 \text{ m}}`, 'The distance from the shore is measured at a right angle.']] },
  ],
  'law-of-cosines': [
    { level: 'basic', q: t`Two sides are 5 and 8, with an angle of $60^\circ$ between them. Find the third side.`,
      fig: fig([-1, 9, -1, 5.5], [[0, el.seg('a', 'input', [0, 0], [8, 0], '8'), el.seg('b', 'output', [0, 0], at(60, 5), '5'), el.arc('C', 'slope', [0, 0], 1, [0, 60 * D], '60°')], [2, el.seg('c', 'area', [8, 0], at(60, 5), '7')]], { equal: true }),
      steps: [['Substitute', t`c^2 = @x:a{8}^2 + @y:b{5}^2 - 2 \cdot 8 \cdot 5 \cdot \cos @m:C{60^\circ} = 89 - 40 = 49`, 'The correction is $80 \\cdot \\frac{1}{2}$.'], ['Root', t`@A:c{c = 7}`, 'Shorter than $\\sqrt{89} \\approx 9.4$, because the angle is acute.']] },
    { level: 'intermediate', q: t`A triangle has sides 4, 5 and 8. Find its largest angle.`,
      fig: fig([-5, 6, -1, 5.5], [[0, el.seg('a', 'input', [0, 0], [5, 0], '5'), el.seg('b', 'output', [0, 0], at(125.1, 4), '4'), el.seg('c', 'area', [5, 0], at(125.1, 4), '8')], [2, el.arc('C', 'slope', [0, 0], 0.8, [0, 125.1 * D], '125.1°')]], { equal: true }),
      steps: [['Set up', t`\cos C = \frac{@x:a{25} + @y:b{16} - @A:c{64}}{2 \cdot 5 \cdot 4} = -\frac{23}{40}`, 'The largest angle faces the longest side, 8.'], ['Angle', t`C = \arccos(-0.575) \approx @m:C{125.1^\circ}`, 'Negative cosine, obtuse angle. The law of sines would have hidden this.']] },
    { level: 'exam', q: t`A ship sails 30 km east, turns $40^\circ$ to the left and sails 20 km. How far is it from its start, and in which direction?`,
      fig: fig([-5, 55, -8, 30], [[0, el.vec('a', 'input', [0, 0], [30, 0], '30'), el.vec('b', 'output', [30, 0], [30 + 20 * Math.cos(40 * D), 20 * Math.sin(40 * D)], '20')], [1, el.arc('C', 'slope', [30, 0], 4, [40 * D, PI], '140°')], [2, el.seg('c', 'area', [0, 0], [30 + 20 * Math.cos(40 * D), 20 * Math.sin(40 * D)], '47.1')], [3, el.arc('t', 'alert', [0, 0], 14, [0, 15.8 * D], '15.8°')]], { equal: true }),
      steps: [['Inner angle', t`180^\circ - 40^\circ = @m:C{140^\circ}`, 'The turn is the outer angle of the triangle.'], ['Distance', t`@A:c{c^2} = 900 + 400 - 1200\cos 140^\circ \approx 2219 \Rightarrow @A:c{c \approx 47.1}`, 'The cosine is negative, so the correction adds.'], ['Direction', t`\sin\theta = \frac{20\sin 140^\circ}{47.1} \Rightarrow @e:t{\theta \approx 15.8^\circ}`, 'North of east. It faces a short side, so it is acute.']] },
  ],
  polar: [
    { level: 'basic', q: t`Convert $\left(4, \frac{5\pi}{6}\right)$ to rectangular coordinates.`,
      fig: fig([-5, 5, -3.8, 3.8], [[0, el.vec('r', 'area', [0, 0], at(150, 4), '4'), el.arc('t', 'slope', [0, 0], 0.8, [0, 150 * D], '5π/6')], [1, el.seg('x', 'input', [0, 0], [at(150, 4)[0], 0], '−2√3')], [2, el.seg('y', 'output', [at(150, 4)[0], 0], at(150, 4), '2')]], { plane: 'polar' }),
      steps: [['Horizontal', t`@x:x{x} = 4\cos\tfrac{5\pi}{6} = @x:x{-2\sqrt{3}}`, 'To the left.'], ['Vertical', t`@y:y{y} = 4\sin\tfrac{5\pi}{6} = @y:y{2}`, 'Check: $12 + 4 = 16 = 4^2$.']] },
    { level: 'intermediate', q: t`Identify the curve $r = 4\sin\theta$.`,
      fig: fig([-5, 5, -2.2, 5.2], [[0, el.par('c', 'area', (s) => [4 * Math.sin(s) * Math.cos(s), 4 * Math.sin(s) ** 2], [0, PI], 'r = 4sin θ')], [3, el.pt('m', 'output', [0, 2], '(0, 2)'), el.seg('m.r', 'output', [0, 2], [2, 2], '2')]], { plane: 'polar' }),
      steps: [['Multiply by r', t`r^2 = 4r\sin\theta`, 'Now every piece can be replaced.'], ['Replace', t`x^2 + y^2 = 4y`, 'Rectangular form.'], ['Complete the square', t`x^2 + (y - 2)^2 = 4`, 'The circle with center $(0, 2)$ and radius 2. One trip needs only half a turn.']] },
    { level: 'exam', q: t`Where do the curves $r = 1 + \cos\theta$ and $r = 3\cos\theta$ meet?`,
      fig: fig([-2.4, 4.2, -2.4, 2.4], [[0, el.par('card', 'input', (s) => [(1 + Math.cos(s)) * Math.cos(s), (1 + Math.cos(s)) * Math.sin(s)], [0, 2 * PI], '1 + cos θ'), el.par('circ', 'output', (s) => [3 * Math.cos(s) ** 2, 3 * Math.cos(s) * Math.sin(s)], [0, PI], '3cos θ')], [2, el.pt('a', 'slope', at(60, 1.5), 'π/3'), el.pt('b', 'slope', at(-60, 1.5), '5π/3')], [3, el.pt('o', 'alert', [0, 0], 'pole')]], { plane: 'polar' }),
      steps: [['Set equal', t`1 + \cos\theta = 3\cos\theta \Rightarrow \cos\theta = \tfrac{1}{2}`, 'Same direction, same distance.'], ['Points', t`@m:a{\left(\tfrac{3}{2}, \tfrac{\pi}{3}\right)}, \; @m:b{\left(\tfrac{3}{2}, \tfrac{5\pi}{3}\right)}`, 'Put the angles into either equation.'], ['The pole', t`@e:o{r = 0}: \; \theta = \pi \text{ and } \theta = \tfrac{\pi}{2}`, 'Both curves pass through it, but at different angles. Equations alone miss this point. A sketch does not.']] },
  ],
  'de-moivre': [
    { level: 'basic', q: t`Write $z = -1 + i\sqrt{3}$ in trigonometric form.`,
      fig: fig([-3, 3, -2.2, 2.2], [[0, el.vec('z', 'area', [0, 0], at(120, 2), 'z')], [1, el.txt('r', 'area', [-1, 0.5], '2')], [2, el.arc('t', 'slope', [0, 0], 0.5, [0, 120 * D], '120°')]], { equal: true }),
      steps: [['Length', t`r = \sqrt{1 + 3} = @A:r{2}`, 'Distance from the origin.'], ['Angle', t`\tan\theta = -\sqrt{3}, \text{ quadrant II} \Rightarrow @m:t{\theta = 120^\circ}`, 'So $z = 2(\\cos 120^\\circ + i\\sin 120^\\circ)$.']] },
    { level: 'intermediate', q: t`Compute $(\sqrt{3} + i)^6$.`,
      fig: fig([-3, 3, -2.2, 2.2], [[0, el.vec('z', 'area', [0, 0], at(30, 2), 'z'), el.arc('t', 'slope', [0, 0], 0.7, [0, 30 * D], '30°')], [2, el.arc('six', 'output', [0, 0], 1.2, [0, PI], '6 · 30°')]], { equal: true }),
      steps: [['Trigonometric form', t`@A:z{z} = 2(\cos @m:t{30^\circ} + i\sin @m:t{30^\circ})`, 'Length $\\sqrt{3 + 1} = 2$.'], ['De Moivre', t`2^6(\cos @y:six{180^\circ} + i\sin @y:six{180^\circ})`, 'Power of the length, multiple of the angle.'], ['Result', t`64 \cdot (-1) = -64`, 'A real number.']] },
    { level: 'exam', q: t`Find all cube roots of $-8$.`,
      fig: fig([-3.4, 3.4, -2.5, 2.5], [[0, el.circle('c', 'neutral', [0, 0], 2)], [2, el.pt('a', 'output', at(60, 2), '1 + i√3'), el.pt('b', 'input', [-2, 0], '−2'), el.pt('d', 'slope', at(300, 2), '1 − i√3')], [3, el.poly('p', 'area', [at(60, 2), [-2, 0], at(300, 2)], { filled: false })]], { equal: true }),
      steps: [['Form', t`-8 = 8(\cos 180^\circ + i\sin 180^\circ)`, 'All roots have length $\\sqrt[3]{8} = 2$.'], ['Angles', t`\tfrac{180^\circ + 360^\circ k}{3} = @y:a{60^\circ}, @x:b{180^\circ}, @m:d{300^\circ}`, 'For $k = 0, 1, 2$.'], ['Rectangular form', t`@y:a{1 + i\sqrt{3}}, \; @x:b{-2}, \; @m:d{1 - i\sqrt{3}}`, 'The corners of an equilateral triangle. The two complex roots are conjugates.']] },
  ],
  vectors: [
    { level: 'basic', q: t`Let $\vec u = \langle 3, 1 \rangle$ and $\vec v = \langle 1, 4 \rangle$. Find $\vec u + \vec v$ and its length.`,
      fig: fig([-1, 7, -0.7, 5.6], [[0, el.vec('u', 'input', [0, 0], [3, 1], 'u'), el.vec('v', 'output', [3, 1], [4, 5], 'v')], [1, el.vec('s', 'area', [0, 0], [4, 5], 'u + v')]], { equal: true }),
      steps: [['Add', t`@x:u{\langle 3, 1 \rangle} + @y:v{\langle 1, 4 \rangle} = @A:s{\langle 4, 5 \rangle}`, 'Component by component, or head to tail.'], ['Length', t`\sqrt{16 + 25} = \sqrt{41} \approx 6.4`, 'Less than $|\\vec u| + |\\vec v| \\approx 7.3$.']] },
    { level: 'intermediate', q: t`Find the angle between $\langle 2, 1 \rangle$ and $\langle 1, 3 \rangle$.`,
      fig: fig([-1, 4, -0.5, 3.5], [[0, el.vec('u', 'input', [0, 0], [2, 1], 'u'), el.vec('v', 'output', [0, 0], [1, 3], 'v')], [2, el.arc('t', 'slope', [0, 0], 0.6, [Math.atan2(1, 2), Math.atan2(3, 1)], '45°')]], { equal: true }),
      steps: [['Dot product and lengths', t`\vec u \cdot \vec v = 2 + 3 = 5, \quad |\vec u| = \sqrt{5}, \; |\vec v| = \sqrt{10}`, 'Three numbers are enough.'], ['Cosine', t`\cos\theta = \frac{5}{\sqrt{50}} = \frac{\sqrt{2}}{2} \Rightarrow @m:t{\theta = 45^\circ}`, 'An exact value you know.']] },
    { level: 'exam', q: t`Find the distance from $P(1, 5)$ to the line through $O(0, 0)$ and $Q(4, 2)$.`,
      fig: fig([-1.5, 6.5, -1, 5.8], [[0, el.line('l', 'neutral', [0, 0], [4, 2]), el.vec('u', 'input', [0, 0], [4, 2], 'u'), el.vec('v', 'output', [0, 0], [1, 5], 'v')], [2, el.vec('p', 'slope', [0, 0], [2.8, 1.4], 'proj')], [3, el.seg('d', 'alert', [1, 5], [2.8, 1.4], '4.02')]], { equal: true }),
      steps: [['Vectors', t`@x:u{\vec u = \langle 4, 2 \rangle}, \quad @y:v{\vec v = \langle 1, 5 \rangle}`, 'Both start on the line, at the origin.'], ['Projection', t`@m:p{\frac{14}{20}\langle 4, 2 \rangle = \langle 2.8, 1.4 \rangle}`, 'The foot of the perpendicular.'], ['Rest', t`\vec v - @m:p{\text{proj}} = \langle -1.8, 3.6 \rangle, \quad @e:d{\sqrt{16.2} \approx 4.02}`, 'Perpendicular to the line: $4(-1.8) + 2(3.6) = 0$.']] },
  ],
};
