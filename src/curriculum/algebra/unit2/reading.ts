import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'linear-equations': {
    idea: t`An equation is a scale in balance. Whatever you do to one side, you do to the other. You undo the operations on $x$ in reverse order, like taking off shoes before socks.`,
    rule: ['Linear equations', [t`$a$, $b$ and $c$ are real numbers.`, t`$a \ne 0$.`], t`ax + b = c \iff x = \frac{c - b}{a}`],
    solve: ['Solve a linear equation', t`Clear parentheses and denominators.`, t`Bring all $x$ to one side, all numbers to the other.`, t`Divide by the number in front of $x$.`, t`If $x$ disappears: a true statement means every number, a false one means no solution.`],
    insight: t`Each step should be reversible. Then the last line has exactly the solutions of the first. Multiplying by an expression that may be 0 breaks this.`,
    bridge: t`Implicit differentiation ends with a linear equation for $y'$. You collect the terms with $y'$ and divide.`,
  },
  'absolute-value': {
    idea: t`$|x - a|$ is the distance from $x$ to $a$. So "less than" describes one stretch around $a$, and "greater than" describes two rays pointing away from it.`,
    rule: ['Absolute value inequalities', [t`$r > 0$.`], t`|x - a| < r \iff -r < x - a < r`],
    solve: ['Solve an inequality', t`Isolate the absolute value.`, t`Translate it into a distance and sketch it.`, t`Write one double inequality for "less", two separate ones for "greater".`, t`Flip the sign when you multiply or divide by a negative number.`],
    insight: t`The triangle inequality $|a + b| \le |a| + |b|$ says that a detour is never shorter. It is the workhorse of almost every limit proof.`,
    bridge: t`The definition of a limit is made of two of these: $|x - a| < \delta$ must force $|f(x) - L| < \varepsilon$.`,
  },
  'distance-midpoint': {
    idea: t`Two points are the corners of a right triangle whose legs run along the grid. Pythagoras gives the distance. A circle is all points at one fixed distance.`,
    rule: ['Distance and circle', [t`The two axes use the same unit.`, t`$r > 0$.`], t`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \quad (x - h)^2 + (y - k)^2 = r^2`],
    solve: ['Find a circle', t`Group the $x$ terms and the $y$ terms.`, t`Complete the square in each group, and add the same numbers on the other side.`, t`Read the center with opposite signs.`, t`If the right side is not positive, there is no circle.`],
    insight: t`A curve and its equation say the same thing in two languages. A point is on the curve exactly when its coordinates make the equation true. Check both directions.`,
    bridge: t`Arc length adds up many small distances of this kind. Circles are the first curves for implicit differentiation.`,
  },
  lines: {
    idea: t`A line climbs at the same rate everywhere. So one point and one number, the slope, fix it completely.`,
    rule: ['Point-slope form', [t`The line is not vertical.`, t`It passes through $(x_1, y_1)$ with slope $m$.`], t`y - y_1 = m(x - x_1)`],
    solve: ['Find the equation of a line', t`Get the slope: from two points, or from a parallel or perpendicular line.`, t`Put one point into the point-slope form.`, t`Simplify only if you are asked to.`, t`Check with the second point.`],
    insight: t`Similar triangles are the reason that the slope does not depend on the two points you choose. Without that fact, the definition would make no sense.`,
    bridge: t`The derivative gives a slope and the function gives a point. So a tangent line is always $y = f(a) + f'(a)(x - a)$, and the normal line has slope $-\frac{1}{f'(a)}$.`,
  },
  'complex-numbers': {
    idea: t`No real number has the square $-1$. So invent one, call it $i$, and keep all other rules of arithmetic. The new numbers fill a plane instead of a line.`,
    rule: ['Conjugates', [t`$a$ and $b$ are real numbers.`], t`(a + bi)(a - bi) = a^2 + b^2`],
    solve: ['Calculate with complex numbers', t`Treat $i$ like a letter.`, t`Replace $i^2$ by $-1$ at once.`, t`To divide, multiply top and bottom by the conjugate of the bottom.`, t`Finish in the form $a + bi$.`],
    insight: t`Write $\sqrt{-4}$ as $2i$ before you multiply. The rule $\sqrt{a}\sqrt{b} = \sqrt{ab}$ was only proved for numbers that are not negative.`,
    bridge: t`Calculus 1 stays with real numbers. Here you learn to recognize a quadratic without real roots, which later means: this sign never changes, and this integral gives an arctangent.`,
  },
  'quadratic-equations': {
    idea: t`$x^2 + bx$ is a square with a corner missing. Fill in the corner, $\left(\frac{b}{2}\right)^2$, and the equation becomes "a square equals a number", which you can solve by taking a root.`,
    rule: ['Quadratic formula', [t`$ax^2 + bx + c = 0$ with $a \ne 0$.`, t`For real solutions: $b^2 - 4ac \ge 0$.`], t`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`],
    solve: ['Solve a quadratic equation', t`Bring everything to one side.`, t`Try to factor for a few seconds.`, t`Otherwise use the formula, and compute $b^2 - 4ac$ first.`, t`Check that the solutions add up to $-\frac{b}{a}$.`],
    insight: t`Taking a root on both sides gives $\pm$, because $\sqrt{u^2} = |u|$. Forgetting one sign loses half of the answer.`,
    bridge: t`The derivative of a cubic is quadratic. Its roots are the critical points and the end points for a sign chart.`,
  },
};
