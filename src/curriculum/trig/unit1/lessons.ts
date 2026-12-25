import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  angles: {
    summary: 'An angle is an amount of turning. Start at the positive horizontal axis and turn: counterclockwise is positive, clockwise is negative.',
    connection: [t`@A:turn{\theta} \;\text{ and }\; @A:turn{\theta} + 360^\circ \cdot k`, 'Turn past one full round. The arm comes back to the same place, but the violet arc remembers how far you went. The amber arc is the reference angle.'],
    steps: [
      [t`@x:start{\text{initial side}} \to @y:arm{\text{terminal side}}`, 'In standard position the vertex is at the origin and the first side lies on the positive horizontal axis.', { th: 50 }, ['start', 'arm', 'turn']],
      [t`@A:turn{-60^\circ}`, 'A negative angle turns clockwise.', { th: -60 }, ['turn']],
      [t`@A:turn{410^\circ} = 50^\circ + 360^\circ`, 'Coterminal angles end on the same side. They differ by full turns.', { th: 410 }, ['turn', 'arm']],
      [t`@y:ref{\theta_r}`, 'The reference angle is the acute angle between the arm and the horizontal axis. It is never negative.', { th: 150 }, ['ref']],
      [t`150^\circ \to 30^\circ, \quad 230^\circ \to 50^\circ, \quad 300^\circ \to 60^\circ`, 'Quadrant II: $180^\\circ - \\theta$. Quadrant III: $\\theta - 180^\\circ$. Quadrant IV: $360^\\circ - \\theta$.', { th: 230 }, ['ref']],
    ],
    pitfalls: [
      [t`\theta = 200^\circ: \; \theta_r = 270^\circ - 200^\circ = 70^\circ`, t`\theta_r = 200^\circ - 180^\circ = 20^\circ`, 'Always measure to the horizontal axis, never to the vertical one.', 'The arm at 200° lies only 20° below the negative horizontal axis.'],
      [t`-30^\circ \text{ and } 30^\circ \text{ are coterminal}`, t`-30^\circ \text{ and } 330^\circ \text{ are coterminal}`, 'Coterminal angles differ by whole turns.', '$30 - (-30) = 60$, which is not a multiple of 360.'],
    ],
    formulas: [['Coterminal angles', t`\theta + 360^\circ k`], ['Reference angle', t`0^\circ \le \theta_r \le 90^\circ`]],
    skills: { coterminal: ['Find coterminal angles', 'an arm that turns more than once'], reference: ['Find reference angles', 'the angle between the arm and the horizontal axis'], quadrant: ['Locate the terminal side', 'an arm that turns more than once'] },
  },
  radians: {
    summary: 'Take the radius, bend it around the circle, and look at the angle it covers. That angle is one radian. It does not depend on the size of the circle.',
    connection: [t`@A:angle{\theta} = \frac{@y:arc{s}}{@x:radius{r}}`, 'Each amber piece of the rim is as long as the cyan radius. A half turn takes a bit more than three of them: exactly $\\pi$.'],
    steps: [
      [t`@y:arc{s} = @x:radius{r} \Rightarrow @A:angle{\theta} = 1 \text{ rad} \approx 57.3^\circ`, 'One radius along the rim.', { th: 1, r: 3 }, ['radius', 'arc', 'angle']],
      [t`@A:angle{\theta} = \frac{@y:arc{s}}{@x:radius{r}}`, 'Count how many radii fit along the arc. The units cancel, so a radian is a pure number.', { th: 2, r: 3 }, ['arc', 'radius']],
      [t`@A:angle{\pi} \text{ rad} = 180^\circ`, 'Half of the circumference is $\\pi r$, so half a turn is $\\pi$ radians.', { th: 3.14, r: 3 }, ['angle']],
      [t`150^\circ \cdot \frac{\pi}{180^\circ} = \frac{5\pi}{6}`, 'To get radians, multiply by $\\frac{\\pi}{180^\\circ}$. To get degrees, multiply by $\\frac{180^\\circ}{\\pi}$.', { th: 2.62, r: 3 }, ['angle']],
      [t`r \to 2r: \; @A:angle{\theta} \text{ stays}`, 'On a larger circle the arc and the radius grow together. The ratio does not change.', { th: 2.62, r: 1.8 }, ['radius', 'arc']],
    ],
    pitfalls: [
      [t`\pi = 180`, t`\pi \text{ rad} = 180^\circ`, 'The number $\\pi$ is about 3.14. Only the angles are equal.', 'An angle of 180 radians is more than 28 full turns.'],
      [t`\sin 30 = 0.5 \text{ in radian mode}`, t`\sin 30^\circ = 0.5, \quad \sin 30 \approx -0.988`, 'Without a degree sign, an angle is in radians. Check your calculator mode.', '30 radians is almost five full turns.'],
    ],
    formulas: [['Radian measure', t`\theta = \frac{s}{r}`], ['Conversion', t`180^\circ = \pi \text{ rad}`]],
    skills: { toRadians: ['Convert degrees to radians', 'radii wrapped around the rim'], toDegrees: ['Convert radians to degrees', 'radii wrapped around the rim'], meaning: ['Use the definition of a radian', 'radii wrapped around the rim'] },
  },
  'arcs-sectors': {
    summary: 'A slice of a circle takes the same share of the rim as of the area. In radians, both formulas become very short.',
    connection: [t`@y:arc{s} = r@x:angle{\theta}, \qquad @A:sector{A} = \tfrac{1}{2}r^2@x:angle{\theta}`, 'Open the angle. Arc and area grow in step with it. Double the radius: the arc doubles, but the area becomes four times as large.'],
    steps: [
      [t`\frac{@x:angle{\theta}}{2\pi}`, 'This is the share of the full turn. The slice takes the same share of everything.', { th: 1.57, r: 3 }, ['angle', 'sector']],
      [t`@y:arc{s} = \frac{\theta}{2\pi} \cdot 2\pi r = r@x:angle{\theta}`, 'Share times circumference. The factor $2\\pi$ cancels.', { th: 2, r: 3 }, ['arc', 'angle']],
      [t`@A:sector{A} = \frac{\theta}{2\pi} \cdot \pi r^2 = \tfrac{1}{2}r^2@x:angle{\theta}`, 'Share times the area of the circle.', { th: 2, r: 3 }, ['sector']],
      [t`@A:sector{A} = \tfrac{1}{2}r@y:arc{s}`, 'It looks like the area of a triangle with base $s$ and height $r$. A thin slice almost is one.', { th: 0.3, r: 4 }, ['sector', 'arc']],
      [t`v = r\omega`, 'Divide $s = r\\theta$ by time. The speed on the rim is the radius times the turning speed in radians per second.', { th: 2, r: 4 }, ['arc']],
    ],
    pitfalls: [
      [t`\theta = 60^\circ, \; r = 3: \; s = 180`, t`s = 3 \cdot \frac{\pi}{3} = \pi`, 'These formulas need radians.', 'The whole circumference is only about 18.8.'],
      [t`r \to 2r \Rightarrow A \to 2A`, t`A \to 4A`, 'The radius is squared in the area.', 'A pizza of twice the width has four times the area.'],
    ],
    formulas: [['Arc length', t`s = r\theta`], ['Sector area', t`A = \tfrac{1}{2}r^2\theta`], ['Speed on the rim', t`v = r\omega`]],
    skills: { arc: ['Find arc lengths', 'a slice that opens'], area: ['Find sector areas', 'a slice that opens'], speed: ['Relate rim speed and turning speed', 'a slice that opens'] },
  },
  'right-triangles': {
    summary: 'All right triangles with the same acute angle have the same shape. So the ratios of their sides depend only on the angle, and these ratios have names.',
    connection: [t`\sin\theta = \frac{@y:opp{\text{opp}}}{@A:hyp{\text{hyp}}}, \quad \cos\theta = \frac{@x:adj{\text{adj}}}{@A:hyp{\text{hyp}}}, \quad \tan\theta = \frac{@y:opp{\text{opp}}}{@x:adj{\text{adj}}}`, 'Make the triangle larger. All sides grow, but the three ratios below the picture stand still. Only the angle changes them.'],
    steps: [
      [t`@y:opp{\text{opposite}}, \; @x:adj{\text{adjacent}}, \; @A:hyp{\text{hypotenuse}}`, 'Name the sides as seen from the angle $\\theta$.', { th: 35, s: 6 }, ['opp', 'adj', 'hyp']],
      [t`\sin\theta = \frac{@y:opp{o}}{@A:hyp{h}}`, 'Scaling the triangle multiplies top and bottom by the same number.', { th: 35, s: 8 }, ['opp', 'hyp']],
      [t`\tan\theta = \frac{@y:opp{o}}{@x:adj{a}} = \frac{\sin\theta}{\cos\theta}`, 'The tangent is the slope of the hypotenuse.', { th: 50, s: 6 }, ['opp', 'adj']],
      [t`\csc\theta = \frac{1}{\sin\theta}, \quad \sec\theta = \frac{1}{\cos\theta}, \quad \cot\theta = \frac{1}{\tan\theta}`, 'The three reciprocals. Note that secant goes with cosine.', { th: 50, s: 6 }],
      [t`\sin\theta = \cos(90^\circ - \theta)`, 'From the other acute angle, opposite and adjacent trade names. That is what “co” means.', { th: 55, s: 6 }, ['opp', 'adj']],
    ],
    pitfalls: [
      [t`\sin 40^\circ = \frac{x}{12} \Rightarrow x = \frac{12}{\sin 40^\circ}`, t`x = 12\sin 40^\circ`, 'Multiply both sides by 12.', 'A leg must be shorter than the hypotenuse 12. $\\frac{12}{0.64}$ is longer.'],
      [t`\sin^{-1} x = \frac{1}{\sin x}`, t`\sin^{-1}(0.5) = 30^\circ, \quad \frac{1}{\sin x} = \csc x`, 'The $-1$ marks the inverse function, which gives back the angle.', '$\\frac{1}{\\sin 30^\\circ} = 2$.'],
    ],
    formulas: [['Ratios', t`\sin\theta = \frac{o}{h}, \; \cos\theta = \frac{a}{h}, \; \tan\theta = \frac{o}{a}`], ['Cofunctions', t`\sin\theta = \cos(90^\circ - \theta)`]],
    skills: { ratio: ['Write ratios from sides', 'a triangle that scales'], side: ['Find a missing side', 'a triangle that scales'], complete: ['Find the other ratios from one', 'a triangle that scales'], model: ['Solve height and distance problems', 'a triangle that scales'] },
  },
  'special-triangles': {
    summary: 'Cut a square or an equilateral triangle in half and you get two triangles whose ratios you can write down exactly.',
    connection: [t`@A:hyp{2a}, \; @x:short{a}, \; @y:long{a\sqrt{3}} \qquad 30^\circ\text{-}60^\circ\text{-}90^\circ`, 'Half of an equilateral triangle: the short side is half of the hypotenuse. Switch to the square and both legs are equal.'],
    steps: [
      [t`\text{equilateral triangle with side } @A:hyp{2a}`, 'All angles are 60°. Cut it down the middle.', { kind: 1, a: 2 }, ['hyp', 'ghost']],
      [t`@x:short{a}, \quad @y:long{\sqrt{(2a)^2 - a^2}} = @y:long{a\sqrt{3}}`, 'The cut halves the base. Pythagoras gives the height.', { kind: 1, a: 2 }, ['short', 'long']],
      [t`\sin 30^\circ = \frac{@x:short{a}}{@A:hyp{2a}} = \tfrac{1}{2}, \quad \cos 30^\circ = \tfrac{\sqrt{3}}{2}`, 'The size $a$ cancels. For 60° the two values trade places.', { kind: 1, a: 3 }, ['short', 'hyp']],
      [t`\text{square: } @x:short{a}, \; @y:long{a}, \; @A:hyp{a\sqrt{2}}`, 'Cut a square along its diagonal: 45°-45°-90°.', { kind: 2, a: 3 }, ['short', 'long', 'hyp']],
      [t`\sin 45^\circ = \cos 45^\circ = \tfrac{\sqrt{2}}{2}, \quad \tan 45^\circ = 1`, 'With $\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$ after rationalizing.', { kind: 2, a: 3 }, ['hyp']],
    ],
    pitfalls: [
      [t`30^\circ: \; \text{the side } a\sqrt{3} \text{ is opposite}`, t`30^\circ: \; \text{the side } a \text{ is opposite}`, 'The smallest angle faces the shortest side.', '$\\sqrt{3} > 1$, so $a\\sqrt{3}$ faces the larger angle, 60°.'],
      [t`\sin 60^\circ = 2\sin 30^\circ`, t`\sin 60^\circ = \tfrac{\sqrt{3}}{2}, \quad 2\sin 30^\circ = 1`, 'Doubling an angle does not double its sine.', 'No sine is above 1, so $\\sin 90^\\circ = 3\\sin 30^\\circ$ would be impossible.'],
    ],
    formulas: [['30-60-90', t`a : a\sqrt{3} : 2a`], ['45-45-90', t`a : a : a\sqrt{2}`]],
    skills: { sides: ['Find sides of special triangles', 'half of a square or of an equilateral triangle'], values: ['Give exact values', 'half of a square or of an equilateral triangle'], apply: ['Use special triangles in figures', 'half of a square or of an equilateral triangle'] },
  },
  inclination: {
    summary: 'The slope of a line and the angle it makes with the horizontal axis are two ways to say how steep it is. The tangent translates between them.',
    connection: [t`@m:line{m} = \frac{@y:rise{\text{rise}}}{@x:run{\text{run}}} = \tan @A:angle{\theta}`, 'Divide the amber rise by the cyan run. That is the slope, and it is the tangent of the violet angle. Near 90° it grows without limit.'],
    steps: [
      [t`@m:line{m} = \frac{@y:rise{\Delta y}}{@x:run{\Delta x}} = \tan @A:angle{\theta}`, 'In the slope triangle, rise is opposite and run is adjacent.', { th: 40 }, ['rise', 'run', 'angle', 'line']],
      [t`@A:angle{\theta} = 45^\circ \iff m = 1`, 'Doubling the angle does not double the slope.', { th: 45 }, ['angle', 'line']],
      [t`90^\circ < @A:angle{\theta} < 180^\circ \Rightarrow m < 0`, 'The inclination is measured from the positive axis up to the line, between 0° and 180°. Falling lines have obtuse angles.', { th: 135 }, ['angle']],
      [t`m < 0: \; \theta = 180^\circ + \tan^{-1} m`, 'A calculator gives a negative angle for a negative slope. Add 180°.', { th: 120 }, ['angle']],
      [t`\tan\alpha = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right|`, 'The acute angle between two lines. If $1 + m_1m_2 = 0$, they are perpendicular.', { th: 30 }],
    ],
    pitfalls: [
      [t`100\,\% \text{ grade} = 90^\circ`, t`100\,\%: \; m = 1, \; \theta = 45^\circ`, 'A grade is a slope: rise over run.', 'A vertical wall has no finite grade.'],
      [t`m = -1 \Rightarrow \theta = -45^\circ`, t`\theta = 135^\circ`, 'An inclination lies between 0° and 180°.', 'Both describe the same line, but only 135° fits the definition.'],
    ],
    formulas: [['Slope and angle', t`m = \tan\theta, \quad 0^\circ \le \theta < 180^\circ`], ['Angle between lines', t`\tan\alpha = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right|`]],
    skills: { slope: ['Find a slope from an angle', 'a line that tilts'], angle: ['Find an angle from a slope', 'a line that tilts'], between: ['Find the angle between lines', 'a line that tilts'] },
  },
};
