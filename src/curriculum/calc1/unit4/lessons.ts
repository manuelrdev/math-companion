import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'extreme-values': {
    summary: 'On a closed interval, a continuous function always has a highest and a lowest point. They can hide in only two kinds of places: critical points and end points.',
    connection: [t`@x:ends{\text{ends}} \; \text{ or } \; @m:crit{f'(x) = 0 \text{ or undefined}}`, 'Move the ends of the interval. The highest and the lowest point jump between the candidates, but never sit anywhere else.'],
    steps: [
      [t`f \text{ continuous on } @x:ends{[a, b]}`, 'Then a largest and a smallest value exist. This is the extreme value theorem.', { a: -2.6, b: 2.4 }, ['curve', 'ends']],
      [t`@m:crit{f'(c) = 0}`, 'At an inside point where $f$ is differentiable, a peak must have a level tangent. Otherwise you could climb higher on one side.', { a: -2.6, b: 2.4 }, ['crit']],
      [t`f'(c) \text{ undefined}`, 'Corners and cusps are candidates too. Together these are the critical points.'],
      [t`f(a), \; f(b), \; f(c_1), \dots`, 'Compute the height at every candidate and compare. No further test is needed.', { a: -2.6, b: 2.4 }, ['max', 'min', 'ends', 'crit']],
      [t`f'(c) = 0 \not\Rightarrow \text{extreme}`, 'A level tangent is only a candidate. For $x^3$ at 0, the curve just pauses.'],
    ],
    pitfalls: [
      [t`f'(c) = 0 \Rightarrow \text{maximum or minimum at } c`, t`f'(c) = 0 \Rightarrow c \text{ is a candidate}`, 'The statement works in the other direction only.', '$f(x) = x^3$ has $f\'(0) = 0$ and keeps rising.'],
      [t`\text{Only solve } f'(x) = 0`, t`\text{Also check the ends}`, 'On an interval, the largest value is often at an end.', '$f(x) = x$ on $[0, 1]$ has its maximum at 1, where the slope is 1.'],
    ],
    formulas: [['Closed interval method', t`\text{compare } f(a), f(b), f(c) \text{ for all critical } c`], ['Critical point', t`f'(c) = 0 \text{ or } f'(c) \text{ undefined}`]],
    skills: { critical: ['Find critical points', 'an interval with movable ends'], closed: ['Find absolute extremes on an interval', 'an interval with movable ends'], idea: ['Understand the theorem', 'an interval with movable ends'] },
  },
  'mean-value': {
    summary: 'If you average 80 km/h on a trip, then at some moment your speedometer showed exactly 80. That is the mean value theorem.',
    connection: [t`@m:tangent{f'(c)} = @A:secant{\frac{f(b) - f(a)}{b - a}}`, 'Slide the point along the curve until its tangent is parallel to the violet line. The theorem says there is always such a place.'],
    steps: [
      [t`@A:secant{\frac{f(b) - f(a)}{b - a}}`, 'The average rate of change: the slope of the line through the ends.', { c: -1.5 }, ['secant']],
      [t`f \text{ continuous on } [a, b], \text{ differentiable on } (a, b)`, 'The two conditions. A jump or a corner can break the conclusion.'],
      [t`@m:tangent{f'(c)} = @A:secant{\text{average slope}}`, 'For at least one $c$ strictly between the ends.', { c: -1.19 }, ['tangent', 'secant']],
      [t`g(x) = f(x) - \text{line}: \; g(a) = g(b) = 0`, 'Why: subtract the line. The difference starts and ends at 0, so it has a peak or a valley, where its slope is 0.', { c: -1.19 }, ['gap']],
      [t`f' = 0 \text{ on an interval} \Rightarrow f \text{ constant}`, 'The most important consequence. Also: $f\' > 0$ means rising.'],
    ],
    pitfalls: [
      [t`f(x) = |x| \text{ on } [-1, 1]: \; f'(c) = 0 \text{ for some } c`, t`\text{not differentiable at } 0: \text{ no such } c`, 'Check the conditions first.', 'The slopes of $|x|$ are only $-1$ and 1.'],
      [t`c = \frac{a + b}{2}`, t`c \text{ solves } f'(c) = \tfrac{f(b) - f(a)}{b - a}`, 'The midpoint is right for parabolas only.', 'For $x^3$ on $[0, 1]$: $3c^2 = 1$, so $c \\approx 0.577$.'],
    ],
    formulas: [['Mean value theorem', t`f'(c) = \frac{f(b) - f(a)}{b - a}`], ['Rolle', t`f(a) = f(b) \Rightarrow f'(c) = 0`]],
    skills: { find: ['Find the point c', 'a tangent parallel to a secant'], conditions: ['Check the conditions', 'a tangent parallel to a secant'], bound: ['Draw conclusions from slopes', 'a tangent parallel to a secant'] },
  },
  'first-derivative': {
    summary: 'The sign of the derivative tells you where a function climbs and where it falls. A change of sign marks a peak or a valley.',
    connection: [t`@m:up{f' > 0}: \text{ rising}, \quad @e:down{f' < 0}: \text{ falling}`, 'Move the scanner. Above you see the curve, below its derivative. Whenever the lower graph crosses the axis, the upper one turns.'],
    steps: [
      [t`f'(x) = 0 \text{ or undefined}`, 'Find all critical points first. They cut the axis into pieces.', { x: -1 }, ['laser']],
      [t`@m:up{f' > 0}`, 'One test value for each piece is enough, because the sign cannot change inside.', { x: -1.8 }, ['up', 'laser']],
      [t`+ \to -: \text{ maximum}`, 'Climbing, then falling.', { x: -1 }, ['laser']],
      [t`- \to +: \text{ minimum}`, 'Falling, then climbing.', { x: 2 }, ['laser']],
      [t`+ \to + \text{ or } - \to -: \text{ neither}`, 'The function only pauses, as $x^3$ does at 0.'],
    ],
    pitfalls: [
      [t`f' \text{ rising} \Rightarrow f \text{ rising}`, t`f' > 0 \Rightarrow f \text{ rising}`, 'Look at the sign of $f\'$, not at its direction.', '$f(x) = x^2$ at $x = -1$: $f\' = 2x$ is rising, but $f$ is falling.'],
      [t`\text{Test only the critical points}`, t`\text{Also mark where } f \text{ is undefined}`, 'The sign can change across a gap as well.', '$f(x) = \\frac{1}{x^2}$ has no critical point, but rises on the left of 0 and falls on the right.'],
    ],
    formulas: [['First derivative test', t`+ \to -: \text{ max}, \quad - \to +: \text{ min}`]],
    skills: { intervals: ['Find where a function rises', 'a scanner over f and its derivative'], classify: ['Classify critical points', 'a scanner over f and its derivative'], read: ['Read a graph of f′', 'a scanner over f and its derivative'] },
  },
  concavity: {
    summary: 'The second derivative describes the bend. Positive: the curve opens like a bowl. Negative: like a hill. Where the bend switches, you have an inflection point.',
    connection: [t`@A:bend{f'' > 0} \iff @m:f1{f'} \text{ rising} \iff @y:f{f} \text{ bends up}`, 'One scanner line runs through three stacked graphs: $f$, $f\'$ and $f\'\'$. Find the place where all three show the inflection point.'],
    steps: [
      [t`f'' = (f')'`, 'The rate at which the slope changes.', { x: -1 }, ['f', 'f1', 'f2']],
      [t`f'' > 0: \; \cup, \qquad f'' < 0: \; \cap`, 'Bending up, the curve lies above its tangents. Bending down, below them.', { x: 1.4 }, ['tangent', 'f2']],
      [t`f'' \text{ changes sign}: \text{ inflection point}`, 'There the slope itself is largest or smallest.', { x: 0 }, ['laser']],
      [t`f'(c) = 0, \; f''(c) > 0 \Rightarrow \text{minimum}`, 'Second derivative test: a level tangent at the bottom of a bowl. With $f\'\'(c) < 0$ it is a maximum.', { x: 1 }, ['laser', 'tangent']],
      [t`f'(c) = 0, \; f''(c) = 0: \text{ no information}`, 'Use the first derivative test instead. Compare $x^3$, $x^4$ and $-x^4$ at 0.'],
    ],
    pitfalls: [
      [t`f''(c) = 0 \Rightarrow \text{inflection point}`, t`f'' \text{ must change its sign at } c`, 'Zero alone is not enough.', '$f(x) = x^4$ has $f\'\'(0) = 0$ and is a bowl everywhere.'],
      [t`f''(c) > 0 \Rightarrow \text{maximum (positive = high)}`, t`f'(c) = 0, \; f''(c) > 0 \Rightarrow \text{minimum}`, 'Think of the bowl: it holds the lowest point.', '$x^2$ has $f\'\' = 2 > 0$ and a minimum.'],
    ],
    formulas: [['Bend', t`f'' > 0: \cup \quad f'' < 0: \cap`], ['Second derivative test', t`f'(c) = 0: \; f''(c) < 0 \Rightarrow \text{max}, \; f''(c) > 0 \Rightarrow \text{min}`]],
    skills: { inflection: ['Find inflection points', 'three stacked graphs'], test: ['Use the second derivative test', 'three stacked graphs'], relate: ['Relate f, f′ and f″', 'three stacked graphs'] },
  },
  lhopital: {
    summary: 'When both the top and the bottom go to 0, what matters is which one gets there faster. Compare their slopes.',
    connection: [t`\lim_{x \to 0}\frac{@y:f{f(x)}}{@x:g{g(x)}} = \frac{@y:f{f'(0)}}{@x:g{g'(0)}}`, 'Zoom in at the common zero. Both curves become straight lines, and the ratio of their heights becomes the ratio of their slopes.'],
    steps: [
      [t`\frac{0}{0} \text{ or } \frac{\infty}{\infty}`, 'Put in the number first. The rule applies only to these two forms.', { z: 0 }, ['f', 'g']],
      [t`\frac{f(x)}{g(x)} \approx \frac{f'(a)(x-a)}{g'(a)(x-a)}`, 'Near a common zero, replace both functions by their tangents.', { z: 1.5 }, ['f', 'g']],
      [t`\lim\frac{f}{g} = \lim\frac{f'}{g'}`, 'Differentiate the top and the bottom separately. If the right limit exists, so does the left.', { z: 2 }, ['ratio']],
      [t`0 \cdot \infty: \; f \cdot g = \frac{f}{1/g}`, 'Turn a product into a fraction. For $\\infty - \\infty$, use a common denominator.'],
      [t`1^\infty, \; 0^0, \; \infty^0: \; y = f^g \Rightarrow \ln y = g\ln f`, 'Take the logarithm, find its limit $L$, and answer $e^L$.'],
    ],
    pitfalls: [
      [t`\lim_{x \to 0}\frac{\cos x}{x + 1} = \lim_{x \to 0}\frac{-\sin x}{1} = 0`, t`\lim_{x \to 0}\frac{\cos x}{x + 1} = \frac{1}{1} = 1`, 'Check the form first. Here it is $\\frac{1}{1}$, so just put in the number.', 'Near 0 the fraction is close to 1, as a calculator shows.'],
      [t`\lim\frac{f}{g} = \lim\left(\frac{f}{g}\right)'`, t`\lim\frac{f}{g} = \lim\frac{f'}{g'}`, 'This is not the quotient rule.', 'For $\\frac{x}{x}$ the ratio is 1, but the derivative of the quotient is 0.'],
    ],
    formulas: [['L’Hôpital', t`\frac{0}{0}, \frac{\infty}{\infty}: \; \lim\frac{f}{g} = \lim\frac{f'}{g'}`], ['Powers', t`\lim f^g = e^{\lim g\ln f}`]],
    skills: { basic: ['Use the rule for 0/0', 'two lines under a microscope'], infinity: ['Compare growth', 'two lines under a microscope'], forms: ['Rewrite other forms', 'two lines under a microscope'] },
  },
  'curve-sketching': {
    summary: 'A handful of facts fixes the shape of a graph: zeros, asymptotes, turning points and bends. Collect them in order, then connect the dots.',
    connection: [t`f(x) = \frac{x^2 + @x:zeros{c}}{x^2 + 1} \;\to\; @e:asym{1}`, 'Change $c$ and watch which facts survive. The asymptote stays. Zeros appear and vanish, and at $c = 1$ the hill flips into a valley.'],
    steps: [
      [t`\text{1. Domain, symmetry, intercepts}`, 'Cheap facts first. This function is even.', { c: -2 }, ['zeros']],
      [t`\text{2. Asymptotes: } @e:asym{\lim_{x \to \pm\infty} f(x)}`, 'And vertical ones, where a denominator is 0.', { c: -2 }, ['asym']],
      [t`\text{3. Sign of } f'`, 'Rising, falling, turning points.', { c: -2 }, ['turn']],
      [t`\text{4. Sign of } f''`, 'Bends and inflection points.', { c: -2 }, ['bend']],
      [t`\text{5. Plot the special points and connect}`, 'Every arc between two of them has only one possible shape.', { c: 4 }, ['curve', 'turn', 'bend', 'asym']],
    ],
    pitfalls: [
      [t`\text{A graph never crosses its horizontal asymptote}`, t`\text{It may cross. Only the ends matter.}`, 'A horizontal asymptote describes the behavior far away.', '$\\frac{\\sin x}{x}$ crosses its asymptote $y = 0$ infinitely often.'],
      [t`\frac{x^2 - 1}{x - 1}: \text{ vertical asymptote at } 1`, t`\text{a hole at } (1, 2)`, 'Cancel first. An asymptote needs a limit of $\\pm\\infty$.', 'For $x \\ne 1$ the fraction is just $x + 1$.'],
    ],
    formulas: [['Checklist', t`\text{domain} \to \text{zeros} \to \text{asymptotes} \to f' \to f''`]],
    skills: { features: ['Find single features', 'a family of curves'], match: ['Match facts with a shape', 'a family of curves'], parameters: ['Find a function from its features', 'a family of curves'] },
  },
  optimization: {
    summary: 'Best shape, least cost, shortest path: write the quantity as a function of one variable, then find its extreme value.',
    connection: [t`@A:box{V} = x(12 - 2x)^2`, 'Cut squares from the corners of a sheet and fold up a box. Small cuts give a flat box, large cuts a thin tower. The best cut is where the lower curve is level.'],
    steps: [
      [t`\text{1. Draw and name}`, 'What can you choose? What should be largest or smallest?', { x: 1 }, ['sheet', 'cut']],
      [t`V = \text{length} \cdot \text{width} \cdot \text{height}`, '2. Write the quantity to optimize.', { x: 1 }, ['box']],
      [t`V(x) = x(12 - 2x)^2, \quad 0 \le x \le 6`, '3. Use the side condition to get one variable, and note its range.', { x: 1 }, ['graph', 'cut']],
      [t`V'(x) = (12 - 2x)(12 - 6x) = 0 \Rightarrow x = 2`, '4. Solve. The other solution, 6, is an end of the range.', { x: 2 }, ['graph', 'cut']],
      [t`V(0) = 0, \; V(2) = 128, \; V(6) = 0`, '5. Show that it is really the best, and answer the question that was asked.', { x: 2 }, ['graph', 'box']],
    ],
    pitfalls: [
      [t`V = xyz \Rightarrow V' = yz`, t`\text{first use the condition: } V = V(x)`, 'The variables depend on each other. Reduce to one before differentiating.', 'With $x + y = 10$ and $P = xy$, $P = x(10 - x)$ has a maximum. $P\' = y$ would never be 0 there.'],
      [t`V'(x) = 0 \Rightarrow \text{done}`, t`\text{compare with the ends or check the sign of } V'`, 'The critical point could be the worst choice.', 'Here $V\'(6) = 0$ too, but $V(6) = 0$ is the smallest value.'],
    ],
    formulas: [['Method', t`\text{quantity} \to \text{condition} \to \text{one variable} \to f' = 0 \to \text{check}`]],
    skills: { geometry: ['Optimize shapes', 'a sheet folded into a box'], cost: ['Minimize cost and material', 'a sheet folded into a box'], distance: ['Minimize distance', 'a sheet folded into a box'] },
  },
  newton: {
    summary: 'You cannot solve most equations exactly. But you can guess, follow the tangent line down to the axis, and guess again from there. A few hops usually give more digits than you need.',
    connection: [t`@x:iter{x_{n+1}} = x_n - \frac{@y:drop{f(x_n)}}{@m:tan{f'(x_n)}}`, 'Add hops with the first slider. Each hop goes up or down to the curve, then along the tangent to the axis. Then start at 0 and see the method go in circles.'],
    steps: [
      [t`f(x) = 0`, 'Write the equation so that one side is 0. The solutions are where the curve meets the axis.', { x0: -2.4, n: 0 }, ['curve', 'root']],
      [t`y = f(x_0) + @m:tan{f'(x_0)}(x - x_0)`, 'Near the guess, the tangent line is almost the curve. A line is easy to solve.', { x0: -2.4, n: 1 }, ['tan']],
      [t`0 = f(x_0) + f'(x_0)(x_1 - x_0) \Rightarrow @x:iter{x_1} = x_0 - \frac{f(x_0)}{f'(x_0)}`, 'Where the tangent meets the axis is the next guess.', { x0: -2.4, n: 1 }, ['iter', 'tan']],
      [t`@x:iter{x_1, x_2, x_3, \dots}`, 'Repeat. Close to a simple root, each hop roughly doubles the number of correct digits.', { x0: -2.4, n: 4 }, ['iter', 'root']],
      [t`x_0 = 0: \quad 0 \to 1 \to 0 \to \dots`, 'It can fail. Here the guesses jump back and forth forever. A sketch and a better start solve that.', { x0: 0, n: 6 }, ['iter', 'tan']],
    ],
    pitfalls: [
      [t`x_1 = x_0 - \frac{f'(x_0)}{f(x_0)}`, t`x_1 = x_0 - \frac{f(x_0)}{f'(x_0)}`, 'The step is height divided by slope. With the fraction upside down, you move away from the root.', 'For $x^2 - 2$ at $x_0 = 1$: the right step gives $1.5$, the wrong one gives $3$.'],
      [t`f'(x_0) = 0 \Rightarrow x_1 = x_0`, t`f'(x_0) = 0 \Rightarrow \text{no next guess}`, 'A level tangent never meets the axis. Choose another start.', '$x^2 - 2$ at $x_0 = 0$: the tangent is the line $y = -2$.'],
    ],
    formulas: [['Newton’s method', t`x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`], ['Square root of a', t`x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right)`]],
    skills: { step: ['Take Newton steps', 'hops along tangent lines'], setup: ['Set up the iteration', 'hops along tangent lines'], limits: ['Know when it fails', 'hops along tangent lines'] },
  },
};
