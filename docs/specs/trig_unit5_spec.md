# Oblique Triangles, Polar Form and Vectors

Unit `trig.u5`, 5 lessons.

## Law of Sines

In every triangle, sides and sines of opposite angles are in the same proportion. But if you know two sides and an angle not between them, there may be two triangles, one, or none.

- **Scene:** The swinging side. Angle A and side b are fixed. Side a hangs from the top corner C and swings until it meets the ground line.
- **Controls:** $a$ from 1 to 7, $A$ from 20 to 80
- **Formulas:** Law of sines: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$; Area: $\tfrac{1}{2}ab\sin C$; Height test: $h = b\sin A$
- **Skills:** Find sides and angles; Decide the ambiguous case; Find areas
- **Pitfalls:** The calculator shows only the acute angle. Check whether the obtuse one fits as well. Sides are proportional to the sines, not to the angles.
- **Examples:** In a triangle, $A = 45^\circ$, $B = 75^\circ$ and $a = 10$. Find $b$ and $c$. · Solve for $B$: $A = 35^\circ$, $b = 10$, $a = 7$. · From two points 100 m apart on a straight shore, a boat appears at $70^\circ$ and $50^\circ$ to the shore. How far is it from the shore?

## Law of Cosines

This is Pythagoras with a correction for angles that are not right. It handles the cases the law of sines cannot start.

- **Scene:** Pythagoras with a correction. Two sides a and b with an adjustable angle C between them, and the third side c.
- **Controls:** $C$ from 10 to 170, $a$ from 2 to 6, $b$ from 2 to 5
- **Formulas:** Law of cosines: $c^2 = a^2 + b^2 - 2ab\cos C$; Angle from sides: $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$; Heron: $\sqrt{s(s - a)(s - b)(s - c)}, \; s = \tfrac{a + b + c}{2}$
- **Skills:** Find a side from two sides and the angle between; Find an angle from three sides; Choose the right law
- **Pitfalls:** The product comes before the subtraction. The cosine of an obtuse angle is negative.
- **Examples:** Two sides are 5 and 8, with an angle of $60^\circ$ between them. Find the third side. · A triangle has sides 4, 5 and 8. Find its largest angle. · A ship sails 30 km east, turns $40^\circ$ to the left and sails 20 km. How far is it from its start, and in which direction?

## Polar Coordinates and Curves

Say how far and in which direction, instead of how far right and how far up. Circles, spirals and flowers then have very short equations.

- **Scene:** Polar sweeper. An arm turns around the pole. Its length follows a rule r(θ), and its end draws a polar curve.
- **Controls:** $\theta$ from 0 to 6.28, $\text{curve}$ from 1 to 4
- **Formulas:** To rectangular: $x = r\cos\theta, \; y = r\sin\theta$; To polar: $r = \sqrt{x^2 + y^2}, \; \tan\theta = \tfrac{y}{x}$
- **Skills:** Convert points; Convert equations; Recognize polar curves
- **Pitfalls:** The arctangent knows only the right half of the plane. For even $n$, the parts with negative $r$ draw new petals: $2n$ in all.
- **Examples:** Convert $\left(4, \frac{5\pi}{6}\right)$ to rectangular coordinates. · Identify the curve $r = 4\sin\theta$. · Where do the curves $r = 1 + \cos\theta$ and $r = 3\cos\theta$ meet?

## Complex Polar Form

Multiplying complex numbers multiplies their lengths and adds their angles. So powers spiral, and roots are spread evenly around a circle.

- **Scene:** Powers of a complex number. A complex number z and its powers up to n, joined in order.
- **Controls:** $r$ from 0.7 to 1.25, $\theta$ from 0 to 180, $n$ from 1 to 12
- **Formulas:** De Moivre: $\left(r(\cos\theta + i\sin\theta)\right)^n = r^n(\cos n\theta + i\sin n\theta)$; Roots: $\text{length } \sqrt[n]{r}, \text{ angles } \tfrac{\theta + 360^\circ k}{n}$
- **Skills:** Write in trigonometric form; Compute powers and products; Find complex roots
- **Pitfalls:** A power does not distribute over a sum. A nonzero number has exactly $n$ complex $n$-th roots.
- **Examples:** Write $z = -1 + i\sqrt{3}$ in trigonometric form. · Compute $(\sqrt{3} + i)^6$. · Find all cube roots of $-8$.

## Vectors and Dot Products

A vector is a movement: a length and a direction. Add by walking one after the other. The dot product measures how much two directions agree.

- **Scene:** Sum and shadow. Two vectors, their sum, and the projection of the second on the first.
- **Controls:** $v_1$ from -4 to 4, $v_2$ from -3 to 5
- **Formulas:** Components: $\vec v = |\vec v|\langle\cos\theta, \sin\theta\rangle$; Dot product: $\vec u \cdot \vec v = u_1v_1 + u_2v_2 = |\vec u||\vec v|\cos\theta$; Projection: $\text{proj}_{\vec u}\vec v = \frac{\vec u \cdot \vec v}{|\vec u|^2}\vec u$
- **Skills:** Combine vectors; Find lengths and unit vectors; Use the dot product; Project vectors
- **Pitfalls:** Lengths add only when both point the same way. Add the products. The result is one number.
- **Examples:** Let $\vec u = \langle 3, 1 \rangle$ and $\vec v = \langle 1, 4 \rangle$. Find $\vec u + \vec v$ and its length. · Find the angle between $\langle 2, 1 \rangle$ and $\langle 1, 3 \rangle$. · Find the distance from $P(1, 5)$ to the line through $O(0, 0)$ and $Q(4, 2)$.
