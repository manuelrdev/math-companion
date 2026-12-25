import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'unit-circle': {
    summary: 'Right triangles stop at 90°. On a circle with radius 1 the angle can go anywhere, and cosine and sine are simply the coordinates of the point.',
    connection: [t`P = (@x:cos{\cos\theta}, \; @y:sin{\sin\theta})`, 'Drag the point around. The cyan segment is its horizontal coordinate, the amber one its vertical coordinate. Both can be negative.'],
    steps: [
      [t`\text{radius } 1: \; \cos\theta = \frac{@x:cos{x}}{1}, \; \sin\theta = \frac{@y:sin{y}}{1}`, 'In a triangle with hypotenuse 1, the legs are the cosine and the sine.', { th: 50 }, ['cos', 'sin']],
      [t`P(\theta) = (@x:cos{\cos\theta}, @y:sin{\sin\theta})`, 'Keep this as the definition for every angle. For acute angles it agrees with the triangle.', { th: 140 }, ['cos', 'sin', 'P']],
      [t`@x:cos{\cos^2\theta} + @y:sin{\sin^2\theta} = 1`, 'Pythagoras in the triangle, or the equation of the circle $x^2 + y^2 = 1$.', { th: 140 }, ['cos', 'sin']],
      [t`-1 \le \sin\theta, \cos\theta \le 1`, 'No point of the circle is farther than 1 from an axis.', { th: 270 }, ['P']],
      [t`\cos\theta = \frac{x}{r}, \quad \sin\theta = \frac{y}{r}`, 'For a point at distance $r$ from the origin, divide by $r$ to land on the unit circle.', { th: 60 }],
    ],
    pitfalls: [
      [t`P = (\sin\theta, \cos\theta)`, t`P = (\cos\theta, \sin\theta)`, 'Cosine is horizontal, sine is vertical, in alphabetical order.', 'At $\\theta = 0$ the point is $(1, 0)$ and $\\cos 0 = 1$.'],
      [t`\cos\theta = \tfrac{3}{5} \Rightarrow \sin\theta = \tfrac{4}{5}`, t`\sin\theta = \pm\tfrac{4}{5}`, 'The quadrant decides the sign.', '$(\\frac{3}{5}, -\\frac{4}{5})$ is on the circle too.'],
    ],
    formulas: [['Definition', t`P(\theta) = (\cos\theta, \sin\theta)`], ['Pythagorean identity', t`\sin^2\theta + \cos^2\theta = 1`]],
    skills: { coords: ['Read sine and cosine as coordinates', 'a point on the unit circle'], pythagorean: ['Find sine from cosine', 'a point on the unit circle'], terminal: ['Use a point on the terminal side', 'a point on the unit circle'] },
  },
  signs: {
    summary: 'The sign of each function comes straight from the signs of the two coordinates. One look at the quadrant is enough.',
    connection: [t`\tan\theta = \frac{@y:sin{\sin\theta}}{@x:cos{\cos\theta}}`, 'Move through the four quadrants. A segment that points left or down is negative. The tangent is positive when both signs agree.'],
    steps: [
      [t`\text{I}: \; @x:cos{+}, @y:sin{+}`, 'Everything is positive.', { th: 40 }, ['cos', 'sin']],
      [t`\text{II}: \; @x:cos{-}, @y:sin{+}`, 'Only sine and cosecant are positive.', { th: 140 }, ['cos', 'sin']],
      [t`\text{III}: \; @x:cos{-}, @y:sin{-}`, 'Two negatives: tangent and cotangent are positive.', { th: 220 }, ['cos', 'sin']],
      [t`\text{IV}: \; @x:cos{+}, @y:sin{-}`, 'Only cosine and secant are positive.', { th: 320 }, ['cos', 'sin']],
      [t`f(\theta) = \pm f(\theta_r)`, 'The size comes from the reference angle, the sign from the quadrant.', { th: 220 }, ['P']],
    ],
    pitfalls: [
      [t`\sin(-\theta) < 0`, t`\sin(-\theta) = -\sin\theta`, 'The minus sign flips the sign of the sine. It does not make it negative.', '$\\sin(-200^\\circ) = -\\sin 200^\\circ > 0$.'],
      [t`\tan\theta > 0 \Rightarrow \text{quadrant I}`, t`\text{quadrant I or III}`, 'A quotient of two negatives is positive.', '$\\tan 225^\\circ = 1$.'],
    ],
    formulas: [['Even and odd', t`\cos(-\theta) = \cos\theta, \quad \sin(-\theta) = -\sin\theta`], ['Reference angle', t`|f(\theta)| = f(\theta_r)`]],
    skills: { quadrant: ['Find the quadrant from signs', 'a point that visits all four quadrants'], sign: ['Decide the sign of a value', 'a point that visits all four quadrants'], evenOdd: ['Use even and odd symmetry', 'a point that visits all four quadrants'] },
  },
  'six-functions': {
    summary: 'All six functions are lengths you can point at. Draw the tangent line to the circle at $P$, and the other four appear as segments.',
    connection: [t`@x:cos{\cos}, \; @y:sin{\sin}, \; @m:tan{\tan}, \; @A:sec{\sec}, \; \cot, \; \csc`, 'The emerald segment runs along the tangent line from $P$ to the horizontal axis. That is where the name comes from. The violet one, from the center to that point, is the secant.'],
    steps: [
      [t`@m:tan{\tan\theta} = \frac{@y:sin{\sin\theta}}{@x:cos{\cos\theta}}`, 'The emerald triangle and the inner triangle have the same shape.', { th: 40 }, ['tan', 'sin', 'cos']],
      [t`@A:sec{\sec\theta} = \frac{1}{@x:cos{\cos\theta}}`, 'A short cosine means a long secant. It is never shorter than 1.', { th: 40 }, ['sec', 'cos']],
      [t`@n:cot{\cot\theta} = \frac{\cos\theta}{\sin\theta}, \quad @e:csc{\csc\theta} = \frac{1}{\sin\theta}`, 'The same picture, seen from the vertical axis.', { th: 40 }, ['cot', 'csc']],
      [t`1 + @m:tan{\tan^2\theta} = @A:sec{\sec^2\theta}, \quad 1 + \cot^2\theta = \csc^2\theta`, 'Pythagoras in the two large right triangles. The radius is the side of length 1.', { th: 55 }, ['tan', 'sec']],
      [t`\theta \to 90^\circ: \; @m:tan{\tan\theta} \to \infty`, 'The tangent line becomes horizontal and never meets the axis. Tangent and secant are undefined where the cosine is 0.', { th: 78 }, ['tan', 'sec']],
    ],
    pitfalls: [
      [t`\sec\theta = \frac{1}{\sin\theta}`, t`\sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta}`, 'Each pair has exactly one “co”.', '$\\sec 0 = 1$, but $\\frac{1}{\\sin 0}$ does not exist.'],
      [t`\tan 90^\circ = 0`, t`\tan 90^\circ \text{ is undefined}`, 'The cosine in the denominator is 0.', '$\\tan 89.9^\\circ \\approx 573$.'],
    ],
    formulas: [['Quotients', t`\tan\theta = \frac{\sin\theta}{\cos\theta}, \quad \cot\theta = \frac{\cos\theta}{\sin\theta}`], ['Pythagorean identities', t`1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta`]],
    skills: { all: ['Find all six from one', 'six segments on one circle'], undefined: ['Find where a function is undefined', 'six segments on one circle'], identity: ['Use the Pythagorean identities', 'six segments on one circle'] },
  },
  'exact-values': {
    summary: 'You only need three values: $\\frac{1}{2}$, $\\frac{\\sqrt{2}}{2}$ and $\\frac{\\sqrt{3}}{2}$. Symmetry carries them from the first quadrant around the whole circle.',
    connection: [t`(@x:cos{\cos\theta}, @y:sin{\sin\theta}) = (\pm\cos@A:ref{\theta_r}, \pm\sin@A:ref{\theta_r})`, 'The arm jumps between the sixteen special angles. The dotted rectangle joins the four mirror images that share the same numbers.'],
    steps: [
      [t`\sin: \; \tfrac{\sqrt{0}}{2}, \tfrac{\sqrt{1}}{2}, \tfrac{\sqrt{2}}{2}, \tfrac{\sqrt{3}}{2}, \tfrac{\sqrt{4}}{2}`, 'For 0°, 30°, 45°, 60°, 90°. The cosine reads the list backward.', { k: 2 }, ['sin']],
      [t`@A:ref{\theta_r}`, 'Step 1: find the reference angle.', { k: 7 }, ['ref']],
      [t`@x:cos{\pm}, \; @y:sin{\pm}`, 'Step 2: take the sign from the quadrant.', { k: 7 }, ['cos', 'sin']],
      [t`\sin 210^\circ = -\sin 30^\circ = -\tfrac{1}{2}`, 'Step 3: put them together. $210^\\circ$ is in quadrant III.', { k: 9 }, ['sin', 'ref', 'mirror']],
      [t`\tan 210^\circ = \frac{-1/2}{-\sqrt{3}/2} = \frac{\sqrt{3}}{3}`, 'The other four functions follow from sine and cosine.', { k: 9 }, ['sin', 'cos']],
    ],
    pitfalls: [
      [t`\sin 120^\circ = \tfrac{1}{2}`, t`\sin 120^\circ = \tfrac{\sqrt{3}}{2}`, 'The reference angle is $180^\\circ - 120^\\circ = 60^\\circ$, not 30°.', 'At 120° the point is high on the circle, near the top.'],
      [t`\sin 45^\circ + \sin 45^\circ = \sin 90^\circ`, t`\tfrac{\sqrt{2}}{2} + \tfrac{\sqrt{2}}{2} = \sqrt{2}`, 'Sine does not distribute over sums.', '$\\sqrt{2} > 1$, and no sine is larger than 1.'],
    ],
    formulas: [['First quadrant', t`\sin 30^\circ = \tfrac{1}{2}, \; \sin 45^\circ = \tfrac{\sqrt{2}}{2}, \; \sin 60^\circ = \tfrac{\sqrt{3}}{2}`], ['Everywhere', t`f(\theta) = \pm f(\theta_r)`]],
    skills: { sincos: ['Exact sine and cosine', 'sixteen stops on the circle'], others: ['Exact values of the other four', 'sixteen stops on the circle'], reverse: ['Find angles from a value', 'sixteen stops on the circle'], expression: ['Evaluate expressions exactly', 'sixteen stops on the circle'] },
  },
};
