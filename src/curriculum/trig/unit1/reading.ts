import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  angles: {
    idea: t`An angle is a turn, not only a corner. You can turn past a full circle, or the other way. Different turns can end in the same place.`,
    rule: ['Coterminal angles', [t`Two angles start on the positive $x$-axis.`, t`$k$ is a whole number.`], t`\alpha \text{ and } \beta \text{ end together} \iff \alpha - \beta = 360°k`],
    solve: ['Place any angle', t`Add or subtract full turns until you are between 0° and 360°.`, t`Name the quadrant.`, t`Reference angle: the distance to the nearest half of the $x$-axis.`, t`Sketch it. A wrong quadrant shows at once.`],
    insight: t`"Coterminal" sorts all angles into groups. To prove something for every angle, it is often enough to prove it for one member of each group.`,
    bridge: t`Trig functions repeat because of this. When you solve $f'(x) = 0$ with a sine, you list all angles in the interval, not just one.`,
  },
  radians: {
    idea: t`Lay the radius along the circle. The angle it covers is 1 radian. So an angle in radians simply counts how many radii fit on the arc.`,
    rule: ['Radian measure', [t`The arc has length $s$ on a circle with radius $r > 0$.`], t`\theta = \frac{s}{r}, \quad 180° = \pi`],
    solve: ['Convert between units', t`Remember only $180° = \pi$.`, t`To radians: multiply by $\frac{\pi}{180}$.`, t`To degrees: multiply by $\frac{180}{\pi}$.`, t`Estimate: 1 radian is a little less than 60°.`],
    insight: t`The definition needs a fact: $\frac{s}{r}$ is the same on every circle. Circles are all similar, so it is. A definition like this must be checked before it is used.`,
    bridge: t`$(\sin x)' = \cos x$ is true only in radians. In degrees, a factor $\frac{\pi}{180}$ would follow you through every calculation.`,
  },
  'arcs-sectors': {
    idea: t`A sector is a slice of pizza. If the angle is a third of a full turn, you get a third of the edge and a third of the area.`,
    rule: ['Arc and sector', [t`$\theta$ is in radians, $0 \le \theta \le 2\pi$.`], t`s = r\theta, \quad A = \tfrac{1}{2}r^2\theta`],
    solve: ['Solve sector problems', t`Convert the angle to radians.`, t`Decide what is given and what is asked: $r$, $\theta$, $s$ or $A$.`, t`Use the formula with exactly those letters.`, t`For a circular segment, subtract the triangle.`],
    insight: t`Both formulas are proportions. When a formula is only a proportion in disguise, you never need to memorize it.`,
    bridge: t`Comparing a sector with two triangles gives $\frac{\sin x}{x} \to 1$, the limit behind all trig derivatives.`,
  },
  'right-triangles': {
    idea: t`All right triangles with the same acute angle have the same shape. So the ratios of their sides depend only on the angle. Sine, cosine and tangent are names for those ratios.`,
    rule: ['Ratios', [t`The triangle has a right angle.`, t`$\theta$ is one of the other angles.`], t`\sin\theta = \frac{\text{opposite}}{\text{hypotenuse}}, \quad \cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}}, \quad \tan\theta = \frac{\text{opposite}}{\text{adjacent}}`],
    solve: ['Find a side or an angle', t`Draw the triangle and mark the angle.`, t`Name the sides as seen from that angle.`, t`Choose the ratio with the side you know and the side you want.`, t`Check: the hypotenuse is the longest side.`],
    insight: t`Similar triangles do all the work here. If you know why a definition does not depend on the chosen triangle, you understand it.`,
    bridge: t`Related rates problems, such as a sliding ladder or a rising balloon, begin with one of these ratios.`,
  },
  'special-triangles': {
    idea: t`Cut a square along its diagonal and an equilateral triangle in half. These two pieces give all the exact values you need.`,
    rule: ['Side ratios', [t`Angles 45-45-90 or 30-60-90.`], t`1 : 1 : \sqrt{2} \qquad 1 : \sqrt{3} : 2`],
    solve: ['Recover an exact value', t`Draw the square or the equilateral triangle.`, t`Find the missing side with Pythagoras.`, t`Read the ratio.`, t`Rationalize if you are asked to.`],
    insight: t`Do not learn a table. Learn how to rebuild it in half a minute. What you can derive, you cannot forget.`,
    bridge: t`Integrals such as $\int_0^{\pi/3}\sin x\,dx$ end with exact values. A decimal would hide the answer.`,
  },
  inclination: {
    idea: t`A slope says how far up for one step to the right. The angle with the $x$-axis says how steep. The tangent translates one into the other.`,
    rule: ['Slope and angle', [t`The line is not vertical.`, t`$0 \le \theta < \pi$ is measured from the positive $x$-axis.`], t`m = \tan\theta`],
    solve: ['Go from slope to angle', t`Compute the slope.`, t`Take the arctangent.`, t`If the slope is negative, add 180° (or $\pi$).`, t`For the angle between two lines, subtract the two angles.`],
    insight: t`The arctangent returns only angles between $-90°$ and $90°$. Know which answers a function can give before you trust it.`,
    bridge: t`So $f'(x) = \tan\theta$, where $\theta$ is the direction of the curve. A corner is a point where that angle jumps.`,
  },
};
