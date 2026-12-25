import { el, fig, t, type ExampleDef } from '../../authoring';

const D = Math.PI / 180, S3 = Math.sqrt(3);
const at = (r: number, d: number) => [r * Math.cos(d * D), r * Math.sin(d * D)] as const;
const CIRCLE = [-5, 5, -4, 4] as const;

export const examples: Record<string, ExampleDef[]> = {
  angles: [
    { level: 'basic', q: t`Find the angle between $0^\circ$ and $360^\circ$ that is coterminal with $-225^\circ$.`,
      fig: fig(CIRCLE, [[0, el.vec('arm', 'output', [0, 0], at(3.2, -225))], [1, el.arc('neg', 'alert', [0, 0], 1.2, [-225 * D, 0], '−225°')], [2, el.arc('pos', 'slope', [0, 0], 2, [0, 135 * D], '135°')]], { equal: true }),
      steps: [['Draw', t`@e:neg{-225^\circ}`, 'Turn clockwise, past the negative horizontal axis.'], ['Add a turn', t`-225^\circ + 360^\circ = @m:pos{135^\circ}`, 'The same arm, reached the other way around.']] },
    { level: 'intermediate', q: t`Find the reference angle of $\frac{11\pi}{6}$.`,
      fig: fig(CIRCLE, [[0, el.vec('arm', 'output', [0, 0], at(3.2, 330)), el.arc('all', 'area', [0, 0], 1.2, [0, 330 * D], '11π/6')], [2, el.arc('ref', 'slope', [0, 0], 2.2, [-30 * D, 0], 'π/6')]], { equal: true }),
      steps: [['Locate', t`\frac{3\pi}{2} < @A:all{\frac{11\pi}{6}} < 2\pi`, 'Quadrant IV.'], ['Measure', t`2\pi - \frac{11\pi}{6} = @m:ref{\frac{\pi}{6}}`, 'The distance to the horizontal axis.']] },
    { level: 'exam', q: t`The arm of an angle $\theta$ between $540^\circ$ and $720^\circ$ has reference angle $40^\circ$ and lies in quadrant III. Find $\theta$.`,
      fig: fig(CIRCLE, [[0, el.vec('arm', 'output', [0, 0], at(3.2, 220)), el.arc('ref', 'slope', [0, 0], 2.4, [180 * D, 220 * D], '40°')], [1, el.arc('one', 'input', [0, 0], 1.2, [0, 220 * D], '220°')], [2, el.circle('turn', 'area', [0, 0], 0.7, '+360°')]], { equal: true }),
      steps: [['Quadrant III', t`180^\circ + @m:ref{40^\circ} = @x:one{220^\circ}`, 'The arm is 40° past the negative horizontal axis.'], ['Add turns', t`220^\circ + @A:turn{360^\circ} = 580^\circ`, 'It lies between 540° and 720°. Another turn would go too far.']] },
  ],
  radians: [
    { level: 'basic', q: t`Convert $210^\circ$ to radians.`,
      fig: fig(CIRCLE, [[0, el.vec('arm', 'output', [0, 0], at(3.2, 210))], [1, el.arc('half', 'input', [0, 0], 1.4, [0, Math.PI], 'π')], [2, el.arc('rest', 'slope', [0, 0], 1.4, [Math.PI, 210 * D], 'π/6')]], { equal: true }),
      steps: [['Multiply', t`210 \cdot \frac{\pi}{180} = \frac{7\pi}{6}`, 'Cancel 30.'], ['Check', t`@x:half{\pi} + @m:rest{\frac{\pi}{6}} = \frac{7\pi}{6}`, 'Half a turn plus 30°.']] },
    { level: 'intermediate', q: t`Which is larger, $2$ radians or $110^\circ$?`,
      fig: fig(CIRCLE, [[1, el.vec('two', 'output', [0, 0], at(3, 2 / D), '2 rad')], [0, el.vec('deg', 'input', [0, 0], at(3.6, 110), '110°')]], { equal: true }),
      steps: [['Convert', t`2 \cdot \frac{180^\circ}{\pi} \approx @y:two{114.6^\circ}`, 'There is no $\\pi$ in the number 2, but it is still an angle.'], ['Compare', t`@y:two{114.6^\circ} > @x:deg{110^\circ}`, 'So 2 radians is larger.']] },
    { level: 'exam', q: t`Through what angle, in radians, does the hour hand of a clock turn from 1:00 to 4:40?`,
      fig: fig(CIRCLE, [[0, el.circle('face', 'neutral', [0, 0], 3.4), el.vec('from', 'input', [0, 0], at(2.6, 60), '1:00')], [1, el.vec('to', 'output', [0, 0], at(2.6, -50), '4:40')], [2, el.arc('a', 'slope', [0, 0], 1.2, [-50 * D, 60 * D], '11π/18')]], { equal: true }),
      steps: [['Per hour', t`\frac{2\pi}{12} = \frac{\pi}{6}`, 'The hour hand needs 12 hours for one turn.'], ['Time', t`3 \text{ h } 40 \text{ min} = \frac{11}{3} \text{ h}`, 'Convert minutes to a fraction of an hour.'], ['Multiply', t`\frac{11}{3} \cdot \frac{\pi}{6} = @m:a{\frac{11\pi}{18}}`, 'Clockwise, so its sign is negative in standard position: $-\\frac{11\\pi}{18}$.']] },
  ],
  'arcs-sectors': [
    { level: 'basic', q: t`Find the arc length and the sector area for $r = 4$ and $\theta = 135^\circ$.`,
      fig: fig([-6, 6, -4.6, 4.6], [[0, el.circle('c', 'neutral', [0, 0], 4, { opacity: 0.5 }), el.arc('th', 'input', [0, 0], 1, [0, 135 * D], '135°')], [2, el.arc('s', 'output', [0, 0], 4, [0, 135 * D], '3π')], [3, el.poly('A', 'area', [[0, 0], ...Array.from({ length: 46 }, (_, i) => at(4, 3 * i))], '6π')]], { equal: true }),
      steps: [['Radians', t`@x:th{135^\circ} = \frac{3\pi}{4}`, 'Both formulas need this.'], ['Arc', t`@y:s{s} = 4 \cdot \frac{3\pi}{4} = @y:s{3\pi}`, '$s = r\\theta$.'], ['Area', t`@A:A{A} = \tfrac{1}{2} \cdot 16 \cdot \frac{3\pi}{4} = @A:A{6\pi}`, 'Three eighths of the circle $16\\pi$.']] },
    { level: 'intermediate', q: t`A car wheel has radius 0.3 m and turns 10 times per second. How fast is the car?`,
      fig: fig([-0.6, 0.6, -0.45, 0.45], [[0, el.circle('w', 'neutral', [0, 0], 0.3), el.seg('r', 'input', [0, 0], [0.3, 0], '0.3 m')], [2, el.vec('v', 'output', [0, -0.3], [0.45, -0.3], 'v')]], { equal: true }),
      steps: [['Turning speed', t`\omega = 10 \cdot 2\pi = 20\pi \text{ rad/s}`, 'Each turn is $2\\pi$ radians.'], ['Rim speed', t`@y:v{v} = @x:r{0.3} \cdot 20\pi = 6\pi \approx 18.8 \text{ m/s}`, 'Without slipping, the car moves as fast as the rim: about 68 km/h.']] },
    { level: 'exam', q: t`A sector has perimeter 20. Which central angle gives the largest area?`,
      fig: fig([-1, 12, -4, 30], [[2, el.fn('A', 'area', (x) => (x >= 0 && x <= 10 ? x * (10 - x) : NaN), 'A(r)')], [3, el.pt('top', 'slope', [5, 25], 'r = 5')]]),
      steps: [['Perimeter', t`2r + s = 20 \Rightarrow s = 20 - 2r`, 'Two radii and one arc.'], ['Area', t`@A:A{A} = \tfrac{1}{2}rs = r(10 - r)`, 'One variable is left, and it is a parabola.'], ['Best radius', t`@m:top{r = 5}, \; s = 10`, 'Halfway between the zeros 0 and 10.'], ['Angle', t`\theta = \frac{s}{r} = 2 \text{ rad}`, 'About 114.6°, for every perimeter.']] },
  ],
  'right-triangles': [
    { level: 'basic', q: t`A right triangle has legs 5 and 12. Find the sine, cosine and tangent of the smaller acute angle.`,
      fig: fig([-1, 14, -2, 8], [[0, el.seg('a', 'input', [0, 0], [12, 0], '12'), el.seg('o', 'output', [12, 0], [12, 5], '5')], [1, el.seg('h', 'area', [0, 0], [12, 5], '13')], [2, el.arc('t', 'neutral', [0, 0], 2, [0, Math.atan2(5, 12)], 'θ')]], { equal: true }),
      steps: [['Hypotenuse', t`\sqrt{25 + 144} = @A:h{13}`, 'Pythagoras.'], ['Ratios', t`\sin\theta = \frac{@y:o{5}}{@A:h{13}}, \; \cos\theta = \frac{@x:a{12}}{@A:h{13}}, \; \tan\theta = \frac{@y:o{5}}{@x:a{12}}`, 'The smaller angle faces the shorter leg.']] },
    { level: 'intermediate', q: t`A 6 m ladder leans against a wall at $70^\circ$ to the ground. How high does it reach, and how far is its foot from the wall?`,
      fig: fig([-1, 7, -0.8, 6.8], [[0, el.seg('l', 'area', [0, 0], at(6, 70), '6 m'), el.arc('t', 'neutral', [0, 0], 0.9, [0, 70 * D], '70°')], [1, el.seg('h', 'output', [6 * Math.cos(70 * D), 0], at(6, 70), '5.64')], [2, el.seg('d', 'input', [0, 0], [6 * Math.cos(70 * D), 0], '2.05')]], { equal: true }),
      steps: [['Height', t`@y:h{h} = 6\sin 70^\circ \approx @y:h{5.64}`, 'Opposite side, with the hypotenuse known.'], ['Distance', t`@x:d{d} = 6\cos 70^\circ \approx @x:d{2.05}`, 'Check: $5.64^2 + 2.05^2 \\approx 36$.']] },
    { level: 'exam', q: t`From a lighthouse 40 m high, two boats in line appear at angles of depression of $25^\circ$ and $50^\circ$. How far apart are they?`,
      fig: fig([-8, 95, -14, 56], [[0, el.seg('T', 'neutral', [0, 0], [0, 40], '40 m')], [1, el.seg('far', 'input', [0, 40], [40 / Math.tan(25 * D), 0], '25°'), el.pt('far.p', 'input', [40 / Math.tan(25 * D), 0])], [2, el.seg('near', 'output', [0, 40], [40 / Math.tan(50 * D), 0], '50°'), el.pt('near.p', 'output', [40 / Math.tan(50 * D), 0])], [3, el.seg('gap', 'slope', [40 / Math.tan(50 * D), 0], [40 / Math.tan(25 * D), 0], '52.2 m')]], { equal: true }),
      steps: [['Far boat', t`@x:far{x_1} = \frac{40}{\tan 25^\circ} \approx 85.8`, 'The angle of depression equals the angle at the boat, by parallel lines.'], ['Near boat', t`@y:near{x_2} = \frac{40}{\tan 50^\circ} \approx 33.6`, 'A steeper view means a closer boat.'], ['Subtract', t`@m:gap{85.8 - 33.6 \approx 52.2 \text{ m}}`, 'Do not subtract the angles first.']] },
  ],
  'special-triangles': [
    { level: 'basic', q: t`The hypotenuse of a 30°-60°-90° triangle is 10. Find the legs.`,
      fig: fig([-2, 8, -1, 10], [[0, el.seg('h', 'area', [5, 0], [0, 5 * S3], '10')], [1, el.seg('s', 'input', [0, 0], [5, 0], '5')], [2, el.seg('l', 'output', [0, 0], [0, 5 * S3], '5√3')]], { equal: true }),
      steps: [['Short leg', t`\frac{@A:h{10}}{2} = @x:s{5}`, 'Half of the hypotenuse, opposite 30°.'], ['Long leg', t`@x:s{5}\sqrt{3} = @y:l{5\sqrt{3}}`, 'About 8.66, between 5 and 10.']] },
    { level: 'intermediate', q: t`Find the exact area of a regular hexagon with side 4.`,
      fig: fig([-6, 6, -4.6, 4.6], [[0, el.poly('hex', 'neutral', [0, 60, 120, 180, 240, 300].map((d) => at(4, d)), { filled: false })], [1, el.poly('one', 'area', [[0, 0], at(4, 0), at(4, 60)], '1 of 6')], [2, el.seg('h', 'output', [0, 0], [3, S3], '2√3')]], { equal: true }),
      steps: [['Split', t`6 \times @A:one{\text{equilateral, side } 4}`, 'Angles at the center are 60°.'], ['Height', t`@y:h{2\sqrt{3}}`, 'Half of the side times $\\sqrt{3}$.'], ['Area', t`6 \cdot \tfrac{1}{2} \cdot 4 \cdot 2\sqrt{3} = 24\sqrt{3}`, 'About 41.6, a bit less than the circle with area $16\\pi \\approx 50.3$.']] },
    { level: 'exam', q: t`In a triangle, two angles are $45^\circ$ and $30^\circ$, and the side opposite $30^\circ$ is 6. Find the side opposite $45^\circ$.`,
      fig: fig([-1, 10, -1, 6], [[0, el.poly('tri', 'neutral', [[0, 0], [3 * Math.SQRT2 + 3 * Math.SQRT2 * S3, 0], [3 * Math.SQRT2, 3 * Math.SQRT2]], { filled: false }), el.arc('a', 'neutral', [0, 0], 1, [0, Math.PI / 4], '45°'), el.txt('b', 'neutral', [8.7, 0.5], '30°'), el.seg('six', 'input', [0, 0], [3 * Math.SQRT2, 3 * Math.SQRT2], '6')], [1, el.seg('h', 'slope', [3 * Math.SQRT2, 0], [3 * Math.SQRT2, 3 * Math.SQRT2], '3√2')], [2, el.seg('x', 'output', [3 * Math.SQRT2, 3 * Math.SQRT2], [3 * Math.SQRT2 * (1 + S3), 0], '6√2')]], { equal: true }),
      steps: [['Drop the height', t`@m:h{h} = \frac{@x:six{6}}{\sqrt{2}} = @m:h{3\sqrt{2}}`, 'It cuts the triangle into two special ones. The left one is 45-45-90 with hypotenuse 6.'], ['Right part', t`@y:x{x} = 2 \cdot 3\sqrt{2} = @y:x{6\sqrt{2}}`, 'In the 30-60-90 triangle the height is the short leg. The larger angle faces the longer side.']] },
  ],
  inclination: [
    { level: 'basic', q: t`Find the slope of a line with inclination $60^\circ$, and its equation through $(1, 2)$.`,
      fig: fig([-3, 6, -2, 7], [[0, el.pt('p', 'input', [1, 2], '(1, 2)')], [1, el.fn('l', 'slope', (x) => 2 + S3 * (x - 1), 'line')], [1, el.arc('a', 'area', [1 - 2 / S3, 0], 0.9, [0, Math.PI / 3], '60°')]], { equal: true }),
      steps: [['Slope', t`m = \tan @A:a{60^\circ} = \sqrt{3}`, 'From the special triangle.'], ['Equation', t`@m:l{y - 2 = \sqrt{3}(x - 1)}`, 'Point-slope form.']] },
    { level: 'intermediate', q: t`Find the inclination of the line $x + 2y = 6$.`,
      fig: fig([-3, 9, -2, 6], [[0, el.fn('l', 'slope', '(6-x)/2', 'line')], [2, el.arc('neg', 'alert', [6, 0], 1.6, [-26.57 * D, 0], '−26.6°')], [3, el.arc('a', 'area', [6, 0], 1, [0, 153.43 * D], '153.4°')]], { equal: true }),
      steps: [['Slope', t`y = -\tfrac{1}{2}x + 3 \Rightarrow m = -\tfrac{1}{2}`, 'Solve for $y$.'], ['Calculator', t`\tan^{-1}\left(-\tfrac{1}{2}\right) \approx @e:neg{-26.6^\circ}`, 'Outside the allowed range.'], ['Correct', t`180^\circ - 26.6^\circ = @A:a{153.4^\circ}`, 'Same line, measured counterclockwise.']] },
    { level: 'exam', q: t`Find the acute angle between $y = 3x$ and $y = \frac{1}{2}x$.`,
      fig: fig([-2, 6, -1, 5], [[0, el.fn('a', 'input', '3x', 'y = 3x'), el.fn('b', 'output', 'x/2', 'y = x/2')], [2, el.arc('g', 'slope', [0, 0], 1.4, [Math.atan(0.5), Math.atan(3)], '45°')]], { equal: true }),
      steps: [['Formula', t`\tan\alpha = \left|\frac{3 - \frac{1}{2}}{1 + 3 \cdot \frac{1}{2}}\right| = \frac{5/2}{5/2} = 1`, 'Put in both slopes.'], ['Angle', t`\alpha = @m:g{45^\circ}`, 'Check with inclinations: $71.6^\\circ - 26.6^\\circ = 45^\\circ$.']] },
  ],
};
