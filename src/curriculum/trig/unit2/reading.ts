import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'unit-circle': {
    idea: t`Walk around a circle with radius 1. Your position after the angle $\theta$ has two coordinates. Call the first one cosine and the second one sine. Now they exist for every angle, not only in triangles.`,
    rule: ['Definition on the circle', [t`The circle has radius 1 and its center at the origin.`, t`The walk starts at $(1, 0)$.`], t`(x, y) = (\cos\theta, \sin\theta), \quad \cos^2\theta + \sin^2\theta = 1`],
    solve: ['Read values', t`Place the angle.`, t`Drop a line to the $x$-axis. You see a special triangle.`, t`Take the lengths from the triangle and the signs from the quadrant.`, t`Check that both values are between $-1$ and 1.`],
    insight: t`The new definition must agree with the old one for acute angles. Check it once: the hypotenuse is 1, so the ratios are the coordinates.`,
    bridge: t`Limits of integration are often $\frac{\pi}{6}$, $\frac{\pi}{2}$ or $\pi$. You need these values without thinking.`,
  },
  signs: {
    idea: t`The four quadrants are mirror images. The lengths repeat and only the signs change. So one quarter of the circle tells you everything.`,
    rule: ['Reference angle', [t`$\theta'$ is the reference angle of $\theta$.`], t`|\sin\theta| = \sin\theta', \quad |\cos\theta| = \cos\theta'`],
    solve: ['Find a value in any quadrant', t`Find the quadrant.`, t`Find the reference angle.`, t`Take the value for that acute angle.`, t`Add the sign: sine is positive above the axis, cosine to the right.`],
    insight: t`A symmetry is a proof that you do only once. Reflect the picture and the statement for quadrant I becomes three more statements.`,
    bridge: t`Sign charts for $f'(x) = \cos x$ and signed areas under a sine curve use exactly this.`,
  },
  'six-functions': {
    idea: t`Draw the tangent line to the circle and extend the radius. All six functions appear as lengths in one picture, and their names start to make sense.`,
    rule: ['The other four', [t`No denominator is 0.`], t`\tan\theta = \frac{\sin\theta}{\cos\theta}, \quad \cot\theta = \frac{\cos\theta}{\sin\theta}, \quad \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta}`],
    solve: ['Find all six from one', t`Write the given value as a ratio.`, t`Find the third side with Pythagoras.`, t`Use the quadrant for the signs.`, t`Take reciprocals for the last three.`],
    insight: t`Ask where each function does not exist. $\tan$ and $\sec$ fail where cosine is 0, $\cot$ and $\csc$ where sine is 0. The definition already contains the domain.`,
    bridge: t`Those gaps become vertical asymptotes. The pair $\tan$ and $\sec$ belongs together: $(\tan x)' = \sec^2 x$.`,
  },
  'exact-values': {
    idea: t`Sixteen angles look like a lot to memorize. But they are only two triangles, turned and reflected. The sines at 0, 30, 45, 60 and 90 degrees even follow a pattern.`,
    rule: ['Pattern', [t`The angles are 0°, 30°, 45°, 60°, 90°, in this order.`], t`\sin\theta = \frac{\sqrt{0}}{2}, \frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}, \frac{\sqrt{4}}{2}`],
    solve: ['Answer in ten seconds', t`Reduce to one turn.`, t`Reference angle: 30°, 45° or 60°?`, t`Small, middle or large value: $\frac{1}{2}$, $\frac{\sqrt{2}}{2}$, $\frac{\sqrt{3}}{2}$.`, t`Then the sign.`],
    insight: t`A pattern helps your memory, but it is not a reason. The reason is the two triangles.`,
    bridge: t`The fundamental theorem asks for a function at two end points. With trig functions, that means exact values.`,
  },
};
