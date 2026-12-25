import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'linear-equations': {
    summary: 'An equation claims that two expressions meet. Doing the same thing to both sides changes the picture but never moves the meeting point.',
    connection: [t`@y:left{3x + 1} = @x:right{x + 5} \iff x = @m:sol{2}`, 'Each line is one side of the equation. Subtract from both sides and both lines move together. The crossing stays above the same $x$.'],
    steps: [
      [t`@y:left{3x + 1} = @x:right{x + 5}`, 'Solving means finding the $x$ where both sides have the same value.', { s: 0, r: 0 }],
      [t`3x + 1 @g{- 1} = x + 5 @g{- 1}`, 'Subtract 1 from both sides. Both lines drop by 1. The crossing drops too, but its $x$ does not change.', { s: 1, r: 0 }, ['left', 'right']],
      [t`3x @g{- x} = x + 4 @g{- x}`, 'Subtract $x$ from both sides. The amber line gets flatter and the cyan one becomes level.', { s: 1, r: 1 }, ['left', 'right']],
      [t`2x = 4 \;\Rightarrow\; x = @m:sol{2}`, 'Divide by 2. Check in the original: $3(2) + 1 = 7$ and $2 + 5 = 7$.', { s: 1, r: 1 }, ['sol']],
      [t`0 = 5: \text{ no solution}, \qquad 0 = 0: \text{ every } x`, 'If the variable disappears, the lines were parallel. Either they never meet, or they are the same line.', { s: 0, r: 0 }],
    ],
    pitfalls: [
      [t`x^2 = 5x \Rightarrow x = 5`, t`x^2 - 5x = 0 \Rightarrow x = 0 \text{ or } 5`, 'Dividing both sides by $x$ silently assumes $x \\ne 0$ and loses a solution.', '$0^2 = 5 \\cdot 0$ is true.'],
      [t`\frac{x}{x - 2} = \frac{2}{x - 2} \Rightarrow x = 2`, t`\text{no solution}`, 'Clearing a denominator can create a false solution. Check against excluded values.', 'At $x = 2$ both sides divide by zero.'],
    ],
    formulas: [['Linear equation', t`ax + b = 0 \iff x = -\frac{b}{a} \quad (a \ne 0)`]],
    skills: { solve: ['Solve linear equations', 'two lines that keep the same crossing'], fractions: ['Solve equations with fractions', 'two lines that keep the same crossing'], special: ['Recognize no solution and all solutions', 'parallel lines'] },
  },
  'absolute-value': {
    summary: 'Absolute value measures distance. That one idea turns $|x - c| < d$ into “stay close to $c$” and $|x - c| > d$ into “keep away from it”.',
    connection: [t`|x - @x:c{c}| < @y:level{d} \iff c - d < x < @m:near{c + d}`, 'The V measures the distance from $c$. Where it lies under the amber level, $x$ is close enough. That stretch is emerald.'],
    steps: [
      [t`|x - @x:c{c}| = \text{distance from } x \text{ to } c`, 'The V touches zero at $c$ and rises one unit for every unit you walk away.', { c: 1, d: 3 }, ['c', 'vee']],
      [t`|x - 1| = @y:level{3} \iff x - 1 = 3 \text{ or } x - 1 = @s{-}3`, 'Two points lie at distance 3, one on each side.', { c: 1, d: 3 }],
      [t`|x - 1| < 3 \iff @m:near{-2 < x < 4}`, 'Less than: one stretch around the center.', { c: 1, d: 3 }, ['near']],
      [t`|x - 1| > 3 \iff @A:far{x < -2 \text{ or } x > 4}`, 'Greater than: two stretches that point away.', { c: 1, d: 3 }, ['far']],
      [t`-2x < 6 \iff x @s{>} -3`, 'In any inequality, multiplying or dividing by a negative number reflects the line, so the sign turns around.', { c: 0, d: 3 }],
    ],
    pitfalls: [
      [t`|x| > 3 \Rightarrow -3 > x > 3`, t`|x| > 3 \Rightarrow x < -3 \text{ or } x > 3`, 'A chain describes one stretch. Greater than needs two.', 'No number is below $-3$ and above 3 at once.'],
      [t`-x < 2 \Rightarrow x < -2`, t`-x < 2 \Rightarrow x > -2`, 'Dividing by $-1$ must flip the inequality.', '$x = 0$ satisfies $-x < 2$, but it is not less than $-2$.'],
    ],
    formulas: [['Close', t`|u| < d \iff -d < u < d`], ['Far', t`|u| > d \iff u < -d \text{ or } u > d`]],
    skills: { linear: ['Solve linear inequalities', 'a stretch of the line that flips with the sign'], equation: ['Solve absolute value equations', 'two points at the same distance from the center'], inequality: ['Solve absolute value inequalities', 'the V below or above a level'], quadratic: ['Solve polynomial inequalities by sign', 'where a graph lies above the axis'] },
  },
  'distance-midpoint': {
    summary: 'Put the Pythagorean theorem on a grid and you get the distance formula. Fix one point and one distance, and you get the circle.',
    connection: [t`(@x:run{x - h})^2 + (@y:rise{y - k})^2 = @A:radius{r}^2`, 'The point $P$ runs around the circle. The legs change all the time, but the violet hypotenuse always has length $r$.'],
    steps: [
      [t`@x:run{\Delta x = x_2 - x_1}, \quad @y:rise{\Delta y = y_2 - y_1}`, 'Two points on a grid are the ends of a right triangle.', { h: 1, k: 1, r: 3, th: 0.9 }, ['run', 'rise']],
      [t`@A:radius{d} = \sqrt{@x:run{\Delta x}^2 + @y:rise{\Delta y}^2}`, 'The distance is the hypotenuse.', { h: 1, k: 1, r: 3, th: 0.9 }, ['radius']],
      [t`M = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)`, 'The midpoint is the average of the coordinates, one at a time.', { h: 1, k: 1, r: 3, th: 0.9 }, ['mid']],
      [t`(@x:run{x - h})^2 + (@y:rise{y - k})^2 = @A:radius{r^2}`, 'All points at distance $r$ from $(h, k)$ make a circle. Its equation is the distance formula, squared.', { h: 1, k: 1, r: 3, th: 2.3 }, ['circle', 'radius', 'run', 'rise']],
      [t`x^2 - 2x @g{+ 1} + y^2 + 4y @g{+ 4} = 4 @g{+ 1 + 4}`, 'If the equation arrives expanded, complete both squares to read off the center and radius.', { h: 1, k: -1, r: 3, th: 0.7 }],
    ],
    pitfalls: [
      [t`(x - 2)^2 + (y + 5)^2 = 9 \Rightarrow \text{center } (-2, 5)`, t`\text{center } (2, -5)`, 'The form subtracts the center, so $y + 5$ means $y - (-5)$.', 'Put $x = 2$, $y = -5$: the left side is 0, as it must be at the center.'],
      [t`\sqrt{\Delta x^2 + \Delta y^2} = \Delta x + \Delta y`, t`\sqrt{3^2 + 4^2} = 5`, 'Walking diagonally is shorter than going around the corner.', '$5 < 3 + 4$.'],
    ],
    formulas: [['Distance', t`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`], ['Midpoint', t`\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)`], ['Circle', t`(x - h)^2 + (y - k)^2 = r^2`]],
    skills: { distance: ['Find distances and midpoints', 'the right triangle between two points'], circle: ['Write the equation of a circle', 'a point running at a fixed distance'], complete: ['Find center and radius by completing squares', 'a point running at a fixed distance'] },
  },
  lines: {
    summary: 'A line is a graph with one constant rate. Slope is that rate: how much the output changes for each step of input.',
    connection: [t`@m:slope{m} = \frac{@y:rise{\text{rise}}}{@x:run{\text{run}}} = \frac{y_2 - y_1}{x_2 - x_1}`, 'Slide the triangle or change its size. Rise and run change together, and their ratio stays the same everywhere on the line.'],
    steps: [
      [t`@m:slope{m} = \frac{@y:rise{\Delta y}}{@x:run{\Delta x}}`, 'Pick any two points. The slope is the change in output per unit of input.', { m: 0.5, b: 1, run: 2 }, ['rise', 'run', 'slope']],
      [t`y - y_1 = @m:slope{m}(x - x_1)`, 'One point and a slope fix the line. This form is the slope formula with the fraction cleared.', { m: 0.5, b: 1, run: 3 }],
      [t`y = @m:slope{m}x + @A:cut{b}`, 'Solve for $y$ to see where the line crosses the vertical axis.', { m: 0.5, b: 2, run: 2 }, ['cut', 'slope']],
      [t`m_1 = m_2`, 'Parallel lines rise at the same rate.', { m: 0.5, b: -1, run: 2 }],
      [t`m_1 m_2 = -1 \iff m_2 = -\frac{1}{m_1}`, 'Turn the slope triangle a quarter turn: rise and run trade places, and one of them changes sign. The violet line is perpendicular.', { m: 2, b: 1, run: 1 }, ['perp', 'slope']],
    ],
    pitfalls: [
      [t`m = \frac{x_2 - x_1}{y_2 - y_1}`, t`m = \frac{y_2 - y_1}{x_2 - x_1}`, 'Slope is output change over input change.', 'From $(0, 0)$ to $(1, 5)$ the line is steep: $m = 5$, not $\\frac{1}{5}$.'],
      [t`\text{vertical line: } m = 0`, t`\text{vertical: undefined}, \quad \text{horizontal: } m = 0`, 'A vertical line has run 0, and dividing by 0 has no meaning.', 'The line $x = 3$ has no $y$-intercept form at all.'],
    ],
    formulas: [['Point-slope', t`y - y_1 = m(x - x_1)`], ['Slope-intercept', t`y = mx + b`], ['Perpendicular', t`m_1 m_2 = -1`]],
    skills: { slope: ['Compute and interpret slope', 'the rise and run triangle'], equation: ['Write the equation of a line', 'the rise and run triangle'], relation: ['Use parallel and perpendicular slopes', 'a slope triangle turned a quarter turn'] },
  },
  'complex-numbers': {
    summary: 'No real number squares to $-1$, because the number line only has two directions. Add a second axis and multiplying by $i$ becomes a quarter turn.',
    connection: [t`@A:turn{i \cdot (a + bi)} = -b + ai`, 'The violet arrow is the amber one after turning. Each multiplication by $i$ is 90°. Two of them make $-1$, so $i^2 = -1$.'],
    steps: [
      [t`i^2 = -1`, 'Define $i$ by this rule. Everything else is ordinary algebra.', { a: 3, b: 0, n: 2 }],
      [t`@y:z{z = a + bi}`, 'The real part $a$ goes across and the imaginary part $b$ goes up. A complex number is a point in a plane.', { a: 3, b: 2, n: 0 }, ['z']],
      [t`(3 + 2i)(1 + 4i) = 3 + 12i + 2i + 8@s{i^2} = -5 + 14i`, 'Multiply like binomials, then replace $i^2$ by $-1$.', { a: 3, b: 2, n: 1 }],
      [t`@A:turn{i z}`, 'Multiplying by $i$ turns the arrow a quarter turn. Four turns bring it back, so powers of $i$ repeat every four.', { a: 3, b: 2, n: 1 }, ['turn', 'z']],
      [t`@y:z{z}\,@x:conj{\bar z} = (a + bi)(a - bi) = a^2 + b^2`, 'The conjugate is the mirror image. The product is real and positive, which is how we divide.', { a: 3, b: 2, n: 0 }, ['conj', 'z']],
    ],
    pitfalls: [
      [t`\sqrt{-4}\sqrt{-9} = \sqrt{36} = 6`, t`2i \cdot 3i = 6i^2 = -6`, 'The product rule for roots needs nonnegative numbers. Convert to $i$ first.', '$\\sqrt{-1}\\sqrt{-1}$ must be $i^2 = -1$, not $\\sqrt{1} = 1$.'],
      [t`(2 + 3i)^2 = 4 + 9i^2`, t`(2 + 3i)^2 = 4 + 12i + 9i^2 = -5 + 12i`, 'The middle term is still there.', 'It is the same mistake as $(a + b)^2 = a^2 + b^2$.'],
    ],
    formulas: [['Definition', t`i^2 = -1, \quad \sqrt{-p} = i\sqrt{p} \;\; (p > 0)`], ['Conjugate product', t`(a + bi)(a - bi) = a^2 + b^2`], ['Powers of i', t`i^1 = i,\; i^2 = -1,\; i^3 = -i,\; i^4 = 1`]],
    skills: { arithmetic: ['Add and multiply complex numbers', 'arrows in the complex plane'], divide: ['Divide using the conjugate', 'an arrow and its mirror image'], powers: ['Simplify powers of i', 'quarter turns around the origin'] },
  },
  'quadratic-equations': {
    summary: 'Every quadratic can be rewritten as one perfect square. That single trick produces the quadratic formula and tells you how many solutions to expect.',
    connection: [t`@A:sq{x^2} + @x:strip{bx} + @m:corner{\left(\tfrac{b}{2}\right)^2} = \left(x + \tfrac{b}{2}\right)^2`, 'Cut the cyan strip in half and wrap it around the square. The missing corner is exactly $\\left(\\frac{b}{2}\\right)^2$.'],
    steps: [
      [t`uv = 0 \iff u = 0 \text{ or } v = 0`, 'If the quadratic factors, this rule finishes the job. If not, complete the square.', { part: 1, t: 0, c: -3 }],
      [t`@A:sq{x^2} + @x:strip{6x} = 7`, 'Move the constant across. On the left are a square and a strip.', { part: 1, t: 0, c: -3 }, ['sq', 'strip']],
      [t`@A:sq{x^2} + @x:strip{6x} + @m:corner{9} = 7 + @m:corner{9}`, 'Halve the strip and wrap it around. The corner needs $3^2 = 9$. Add it to both sides.', { part: 1, t: 1, c: -3 }, ['corner']],
      [t`(x + 3)^2 = 16 \Rightarrow x = -3 @g{\pm} 4`, 'Now take roots, remembering both signs: $x = 1$ or $x = -7$.', { part: 1, t: 1, c: -3 }],
      [t`x = \frac{-b \pm \sqrt{@e:disc{b^2 - 4ac}}}{2a}`, 'Do the same with letters and you get the formula. The discriminant under the root decides how often the parabola meets the axis.', { part: 2, t: 1, c: -2 }, ['disc', 'curve']],
    ],
    pitfalls: [
      [t`x^2 = 9 \Rightarrow x = 3`, t`x^2 = 9 \Rightarrow x = \pm 3`, 'Two numbers have the square 9.', '$(-3)^2 = 9$ as well.'],
      [t`(x - 1)(x - 4) = 10 \Rightarrow x - 1 = 10 \ldots`, t`x^2 - 5x - 6 = 0 \Rightarrow (x - 6)(x + 1) = 0`, 'The zero product rule works only with zero on the other side.', 'At $x = 11$: $10 \\cdot 7 = 70$, not 10.'],
    ],
    formulas: [['Quadratic formula', t`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`], ['Discriminant', t`b^2 - 4ac \;\begin{cases} > 0 & \text{two real} \\ = 0 & \text{one real} \\ < 0 & \text{two complex} \end{cases}`], ['Completing the square', t`x^2 + bx = \left(x + \tfrac{b}{2}\right)^2 - \tfrac{b^2}{4}`]],
    skills: { factor: ['Solve by factoring', 'where a parabola meets the axis'], square: ['Complete the square', 'the strip wrapped around a square'], formula: ['Use the quadratic formula', 'where a parabola meets the axis'], disc: ['Read the discriminant', 'a parabola rising off the axis'] },
  },
};
