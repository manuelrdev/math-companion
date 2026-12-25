import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'law-of-sines': {
    summary: 'In every triangle, sides and sines of opposite angles are in the same proportion. But if you know two sides and an angle not between them, there may be two triangles, one, or none.',
    connection: [t`\frac{@y:a{a}}{\sin @x:A{A}} = \frac{@n:b{b}}{\sin B} \qquad @m:h{h} = b\sin @x:A{A}`, 'The amber side hangs from the top corner and swings. Count how often its arc meets the ground line to the right of A.'],
    steps: [
      [t`@m:h{h} = b\sin A = a\sin B`, 'Write the height of the triangle in two ways.', { a: 4, A: 40 }, ['h', 'b', 'a']],
      [t`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}`, 'Divide. The same works for the third side. Use it when you know a side and its opposite angle.'],
      [t`@y:a{a} < @m:h{h}: \text{ no triangle}`, 'The side is too short to reach the ground.', { a: 2.5, A: 40 }, ['a', 'h']],
      [t`@m:h{h} < @y:a{a} < b: \text{ two triangles}`, 'It touches down on both sides of the foot of the height. The two angles at B add to 180°.', { a: 4, A: 40 }, ['a', 'h', 'hits']],
      [t`@y:a{a} \ge b: \text{ one triangle}`, 'The second meeting point falls behind A and does not count.', { a: 6, A: 40 }, ['a', 'hits']],
    ],
    pitfalls: [
      [t`\sin B = 0.8 \Rightarrow B = 53.1^\circ`, t`B = 53.1^\circ \text{ or } 126.9^\circ`, 'The calculator shows only the acute angle. Check whether the obtuse one fits as well.', '$\\sin 126.9^\\circ = 0.8$ too.'],
      [t`\frac{a}{b} = \frac{A}{B}`, t`\frac{a}{b} = \frac{\sin A}{\sin B}`, 'Sides are proportional to the sines, not to the angles.', 'In a 30-60-90 triangle the angles 30° and 90° have ratio 3, but the sides have ratio 2.'],
    ],
    formulas: [['Law of sines', t`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}`], ['Area', t`\tfrac{1}{2}ab\sin C`], ['Height test', t`h = b\sin A`]],
    skills: { side: ['Find sides and angles', 'a side that swings like a pendulum'], ambiguous: ['Decide the ambiguous case', 'a side that swings like a pendulum'], area: ['Find areas', 'a side that swings like a pendulum'] },
  },
  'law-of-cosines': {
    summary: 'This is Pythagoras with a correction for angles that are not right. It handles the cases the law of sines cannot start.',
    connection: [t`@A:c{c^2} = @x:a{a^2} + @y:b{b^2} - 2ab\cos @m:C{C}`, 'Open the angle C. At 90° the correction vanishes. Below 90° the violet side is shorter than Pythagoras says, above 90° it is longer.'],
    steps: [
      [t`@m:C{C} = 90^\circ: \; @A:c{c^2} = a^2 + b^2`, 'The cosine of 90° is 0.', { C: 90, a: 4, b: 3 }, ['C', 'c']],
      [t`c^2 = (b\cos C - a)^2 + (b\sin C)^2`, 'Put C at the origin and side $a$ on the axis. Then use the distance formula.', { C: 60, a: 4, b: 3 }, ['a', 'b', 'c']],
      [t`= b^2(\cos^2 C + \sin^2 C) + a^2 - 2ab\cos C`, 'Expand. Pythagoras removes the angle from the first part.', { C: 60, a: 4, b: 3 }],
      [t`C > 90^\circ \Rightarrow \cos C < 0`, 'The correction becomes positive.', { C: 130, a: 4, b: 3 }, ['C', 'c']],
      [t`\cos C = \frac{a^2 + b^2 - c^2}{2ab}`, 'Three known sides give every angle. The arccosine has no double answer in a triangle.', { C: 130, a: 4, b: 3 }],
    ],
    pitfalls: [
      [t`c^2 = 25 + 9 - 30\cos 60^\circ = 4\cos 60^\circ`, t`c^2 = 34 - 30\cos 60^\circ = 34 - 15 = 19`, 'The product comes before the subtraction.', '$4\\cos 60^\\circ = 2$, which would give a side of 1.4. But sides 5 and 3 need a third side longer than 2.'],
      [t`C = 120^\circ: \; c^2 = a^2 + b^2 - ab`, t`c^2 = a^2 + b^2 + ab`, 'The cosine of an obtuse angle is negative.', 'An obtuse angle must face a side longer than $\\sqrt{a^2 + b^2}$.'],
    ],
    formulas: [['Law of cosines', t`c^2 = a^2 + b^2 - 2ab\cos C`], ['Angle from sides', t`\cos C = \frac{a^2 + b^2 - c^2}{2ab}`], ['Heron', t`\sqrt{s(s - a)(s - b)(s - c)}, \; s = \tfrac{a + b + c}{2}`]],
    skills: { side: ['Find a side from two sides and the angle between', 'an angle that opens between two sides'], angle: ['Find an angle from three sides', 'an angle that opens between two sides'], choose: ['Choose the right law', 'an angle that opens between two sides'] },
  },
  polar: {
    summary: 'Say how far and in which direction, instead of how far right and how far up. Circles, spirals and flowers then have very short equations.',
    connection: [t`(@x:x{x}, @y:y{y}) = (@A:r{r}\cos@m:th{\theta}, @A:r{r}\sin@m:th{\theta})`, 'The violet arm turns, and its length follows the rule of the curve. The pen draws the path. When $r$ is negative, the pen is on the opposite side.'],
    steps: [
      [t`(@A:r{r}, @m:th{\theta})`, 'Turn to the direction $\\theta$, then walk the distance $r$.', { th: 0.8, k: 1 }, ['r', 'th']],
      [t`@x:x{x} = r\cos\theta, \quad @y:y{y} = r\sin\theta`, 'Polar to rectangular: a right triangle.', { th: 0.8, k: 1 }, ['x', 'y']],
      [t`r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x}`, 'Rectangular to polar. Look at the quadrant before you accept an angle.', { th: 2.4, k: 2 }, ['r', 'x', 'y']],
      [t`r = 3\cos\theta \Rightarrow r^2 = 3r\cos\theta \Rightarrow x^2 + y^2 = 3x`, 'Multiply by $r$, then replace. This curve is a circle.', { th: 3.14, k: 1 }, ['path']],
      [t`(r, \theta) = (r, \theta + 2\pi) = (-r, \theta + \pi)`, 'One point has many polar names.', { th: 2.4, k: 3 }, ['r']],
    ],
    pitfalls: [
      [t`(-1, -1): \; \theta = \arctan 1 = \tfrac{\pi}{4}`, t`\theta = \tfrac{5\pi}{4}`, 'The arctangent knows only the right half of the plane.', '$\\left(\\sqrt{2}, \\frac{\\pi}{4}\\right)$ is the point $(1, 1)$.'],
      [t`r = 4\cos 2\theta \text{ has 2 petals}`, t`4 \text{ petals}`, 'For even $n$, the parts with negative $r$ draw new petals: $2n$ in all.', 'For odd $n$, the negative parts retrace the old petals, so there are only $n$.'],
    ],
    formulas: [['To rectangular', t`x = r\cos\theta, \; y = r\sin\theta`], ['To polar', t`r = \sqrt{x^2 + y^2}, \; \tan\theta = \tfrac{y}{x}`]],
    skills: { points: ['Convert points', 'an arm that turns and changes its length'], equations: ['Convert equations', 'an arm that turns and changes its length'], curves: ['Recognize polar curves', 'an arm that turns and changes its length'] },
  },
  'de-moivre': {
    summary: 'Multiplying complex numbers multiplies their lengths and adds their angles. So powers spiral, and roots are spread evenly around a circle.',
    connection: [t`@y:pow{z^n} = @A:one{r}^n(\cos n@m:arg{\theta} + i\sin n@m:arg{\theta})`, 'Each amber point is one more multiplication by $z$. With $r = 1$ the powers walk around the circle in equal steps.'],
    steps: [
      [t`@A:one{z} = r(\cos@m:arg{\theta} + i\sin@m:arg{\theta})`, 'The point $a + bi$ in polar form: $r = \\sqrt{a^2 + b^2}$.', { r: 1.1, th: 40, n: 1 }, ['one', 'arg']],
      [t`z_1z_2 = r_1r_2(\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2))`, 'Multiply out. The sum formulas collect the terms.', { r: 1.1, th: 40, n: 2 }, ['pow']],
      [t`@y:pow{z^n} = r^n(\cos n\theta + i\sin n\theta)`, 'Repeat it. This is De Moivre’s formula.', { r: 1.1, th: 40, n: 6 }, ['pow']],
      [t`(1 + i)^8 = (\sqrt{2})^8(\cos 360^\circ + i\sin 360^\circ) = 16`, 'Much faster than expanding eight brackets.', { r: 1.1, th: 45, n: 8 }, ['pow']],
      [t`w^n = z: \; w_k = \sqrt[n]{r}\left(\cos\tfrac{\theta + 360^\circ k}{n} + i\sin\tfrac{\theta + 360^\circ k}{n}\right)`, 'For $k = 0, 1, \\dots, n - 1$. The $n$ roots are the corners of a regular polygon.', { r: 1, th: 60, n: 6 }, ['pow']],
    ],
    pitfalls: [
      [t`(1 + i)^4 = 1 + i^4 = 2`, t`(1 + i)^4 = (\sqrt{2})^4(\cos 180^\circ + i\sin 180^\circ) = -4`, 'A power does not distribute over a sum.', '$(1 + i)^2 = 2i$, and $(2i)^2 = -4$.'],
      [t`\sqrt[3]{8} \text{ in } \mathbb{C}: \text{ only } 2`, t`2, \; -1 \pm i\sqrt{3}`, 'A nonzero number has exactly $n$ complex $n$-th roots.', '$(-1 + i\\sqrt{3})^3 = 8$: length $2^3$, angle $3 \\cdot 120^\\circ = 360^\\circ$.'],
    ],
    formulas: [['De Moivre', t`\left(r(\cos\theta + i\sin\theta)\right)^n = r^n(\cos n\theta + i\sin n\theta)`], ['Roots', t`\text{length } \sqrt[n]{r}, \text{ angles } \tfrac{\theta + 360^\circ k}{n}`]],
    skills: { form: ['Write in trigonometric form', 'powers that walk around a circle'], power: ['Compute powers and products', 'powers that walk around a circle'], roots: ['Find complex roots', 'powers that walk around a circle'] },
  },
  vectors: {
    summary: 'A vector is a movement: a length and a direction. Add by walking one after the other. The dot product measures how much two directions agree.',
    connection: [t`@x:u{\vec u} \cdot @y:v{\vec v} = |\vec u||\vec v|\cos\theta`, 'The emerald arrow is the shadow of the amber vector on the line of the cyan one. When the shadow vanishes, the vectors are perpendicular and the dot product is 0.'],
    steps: [
      [t`@x:u{\vec u} + @y:v{\vec v} = @A:sum{\langle u_1 + v_1, u_2 + v_2 \rangle}`, 'Head to tail: put the start of the second at the tip of the first.', { vx: 1, vy: 3 }, ['u', 'v', 'sum']],
      [t`|\vec v| = \sqrt{v_1^2 + v_2^2}`, 'The length, by Pythagoras. Dividing a vector by its length gives a unit vector.', { vx: 3, vy: 4 }, ['v']],
      [t`\vec u \cdot \vec v = u_1v_1 + u_2v_2`, 'A number, not a vector.', { vx: 1, vy: 3 }, ['u', 'v']],
      [t`\cos\theta = \frac{\vec u \cdot \vec v}{|\vec u||\vec v|}`, 'From the law of cosines in the triangle with sides $\\vec u$, $\\vec v$ and $\\vec u - \\vec v$.', { vx: 1, vy: 3 }, ['angle']],
      [t`@m:proj{\text{proj}_{\vec u}\vec v} = \frac{\vec u \cdot \vec v}{|\vec u|^2}\vec u`, 'The shadow. What is left over is perpendicular to $\\vec u$.', { vx: 1, vy: 3 }, ['proj', 'rest']],
    ],
    pitfalls: [
      [t`|\vec u + \vec v| = |\vec u| + |\vec v|`, t`|\vec u + \vec v| \le |\vec u| + |\vec v|`, 'Lengths add only when both point the same way.', '3 steps east and 4 steps north bring you 5 steps away, not 7.'],
      [t`\langle 1, 2 \rangle \cdot \langle 3, 4 \rangle = \langle 3, 8 \rangle`, t`3 + 8 = 11`, 'Add the products. The result is one number.', 'Only a single number can equal $|\\vec u||\\vec v|\\cos\\theta$.'],
    ],
    formulas: [['Components', t`\vec v = |\vec v|\langle\cos\theta, \sin\theta\rangle`], ['Dot product', t`\vec u \cdot \vec v = u_1v_1 + u_2v_2 = |\vec u||\vec v|\cos\theta`], ['Projection', t`\text{proj}_{\vec u}\vec v = \frac{\vec u \cdot \vec v}{|\vec u|^2}\vec u`]],
    skills: { add: ['Combine vectors', 'two arrows, head to tail'], length: ['Find lengths and unit vectors', 'two arrows, head to tail'], dot: ['Use the dot product', 'two arrows, head to tail'], project: ['Project vectors', 'two arrows, head to tail'] },
  },
};
