import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'law-of-sines': {
    idea: t`In every triangle, the longest side is opposite the largest angle. The law of sines makes that exact: each side divided by the sine of its opposite angle gives the same number.`,
    rule: ['Law of sines', [t`Side $a$ is opposite the angle $A$, and so on.`], t`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}`],
    solve: ['Solve a triangle', t`You need one complete pair: a side and its opposite angle.`, t`Set up one proportion with one unknown.`, t`If you find an angle, consider $180° - B$ as well.`, t`Keep only triangles whose angles add up to 180°.`],
    insight: t`Two angles can have the same sine. So "$\sin B = 0.6$" does not tell you $B$. Count the solutions before you name one.`,
    bridge: t`Rarely used in Calculus 1, but it solves related rates problems with triangles that have no right angle.`,
  },
  'law-of-cosines': {
    idea: t`Pythagoras works for right angles. If the angle is larger, the opposite side is longer. If it is smaller, the side is shorter. The correction term measures by how much.`,
    rule: ['Law of cosines', [t`$C$ is the angle between the sides $a$ and $b$.`], t`c^2 = a^2 + b^2 - 2ab\cos C`],
    solve: ['Choose the law', t`Two sides and the angle between them, or three sides: law of cosines.`, t`One full pair: law of sines.`, t`With three sides, find the largest angle first.`, t`Check with $C = 90°$: Pythagoras comes back.`],
    insight: t`Put the triangle into a coordinate system with one corner at the origin. The proof is then just the distance formula. Good coordinates are half of a proof.`,
    bridge: t`Two ships leave a harbor at an angle of 60°. How fast does their distance grow? Differentiate this law with respect to time.`,
  },
  polar: {
    idea: t`"Go 5 km to the northeast" gives a direction and a distance. Polar coordinates do the same. Circles and spirals, clumsy in $x$ and $y$, become simple.`,
    rule: ['Conversion', [t`$\theta$ is in radians.`], t`x = r\cos\theta, \quad y = r\sin\theta, \quad r^2 = x^2 + y^2`],
    solve: ['Draw a polar curve', t`Make a table of $r$ for the main angles.`, t`Find where $r = 0$: the curve passes through the origin in that direction.`, t`For negative $r$, go the opposite way.`, t`Use symmetry to save half of the work.`],
    insight: t`One point has many addresses. So two curves can meet at a point although their equations have no common solution. Draw them before you trust the algebra.`,
    bridge: t`In Calculus 2, areas in polar form use thin sectors, $\frac{1}{2}r^2\,d\theta$, instead of thin rectangles.`,
  },
  'de-moivre': {
    idea: t`Multiplying by a complex number turns and stretches the plane. Do it twice, and you turn twice as far. So powers are easy in polar form.`,
    rule: ['De Moivre’s theorem', [t`$n$ is a whole number.`], t`\left(r(\cos\theta + i\sin\theta)\right)^n = r^n(\cos n\theta + i\sin n\theta)`],
    solve: ['Find powers and roots', t`Convert to polar form. Check the quadrant.`, t`Power: raise $r$, multiply the angle.`, t`Roots: take the $n$th root of $r$, divide the angle by $n$.`, t`Then add steps of $\frac{2\pi}{n}$ until you have $n$ roots.`],
    insight: t`The proof is by induction: true for $n = 1$, and each step follows from the sum formulas. When a claim holds "for all $n$", think of induction first.`,
    bridge: t`Not needed in Calculus 1. Later it connects $e^x$ with sine and cosine: $e^{i\theta} = \cos\theta + i\sin\theta$.`,
  },
  vectors: {
    idea: t`A vector is an instruction: go this far in this direction. Two instructions one after the other give the sum. The dot product measures how much two directions agree.`,
    rule: ['Dot product', [t`$\theta$ is the angle between the vectors.`, t`Neither vector is zero.`], t`\vec{u} \cdot \vec{v} = u_1v_1 + u_2v_2 = |\vec{u}||\vec{v}|\cos\theta`],
    solve: ['Work with vectors', t`Split each vector into components.`, t`Add components separately.`, t`Angle: divide the dot product by both lengths.`, t`Dot product 0 means a right angle.`],
    insight: t`The dot product has a formula with numbers and one with an angle. That both agree is the law of cosines. Two descriptions of one thing are worth more than one.`,
    bridge: t`Velocity along a path has two components, each a derivative. Work is force times distance only along the direction of motion: a dot product.`,
  },
};
