import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'extreme-values': {
    idea: t`Where can the highest point of a path be? At the start, at the end, on a level spot or at a sharp peak. Nowhere else. So you compare a few candidates instead of endless points.`,
    rule: ['Extreme value theorem', [t`$f$ is continuous.`, t`The interval $[a, b]$ is closed and bounded.`], t`f \text{ has a largest and a smallest value on } [a, b]`],
    solve: ['Closed interval method', t`Check that $f$ is continuous on $[a, b]$.`, t`Find all critical points inside: $f' = 0$ or $f'$ does not exist.`, t`Compute $f$ (not $f'$) at these points and at both ends.`, t`Largest value, smallest value, done.`],
    insight: t`Drop one condition and the theorem fails: $\frac{1}{x}$ on $(0, 1]$ has no maximum. Test a theorem by removing its conditions one at a time.`,
  },
  'mean-value': {
    idea: t`You drive 100 km in one hour. At some moment, your speedometer showed exactly 100. The theorem guarantees that moment but does not tell you when it was.`,
    rule: ['Mean value theorem', [t`$f$ is continuous on $[a, b]$.`, t`$f$ is differentiable on $(a, b)$.`], t`f'(c) = \frac{f(b) - f(a)}{b - a} \text{ for some } c \text{ in } (a, b)`],
    solve: ['Apply the theorem', t`Check both conditions, and say so in writing.`, t`Compute the slope of the chord.`, t`Solve $f'(c) = $ that slope.`, t`Keep only solutions inside the interval.`],
    insight: t`Its real use is in proofs. From information about $f'$, it gives information about $f$: if $f' = 0$ everywhere on an interval, then $f(b) = f(a)$ for any two points, so $f$ is constant.`,
  },
  'first-derivative': {
    idea: t`Uphill, then downhill: you crossed a peak. Downhill, then uphill: a valley. The sign of the derivative tells you which way the path goes.`,
    rule: ['First derivative test', [t`$f$ is continuous at the critical point $c$.`, t`$f'$ keeps one sign on each side near $c$.`], t`f': + \to - \text{ gives a local maximum}, \quad - \to + \text{ a local minimum}`],
    solve: ['Make a sign chart', t`Find where $f' = 0$ or does not exist.`, t`Mark these points on a line, also the gaps in the domain.`, t`Test one number in each interval, using the factored form.`, t`Read off rising, falling and turning points.`],
    insight: t`$f'(c) = 0$ alone proves nothing: $x^3$ is level at 0 and keeps climbing. A necessary condition finds candidates. A sufficient one decides.`,
  },
  concavity: {
    idea: t`A bowl holds water, a dome sheds it. The second derivative tells which one you have. It measures how the slope itself changes: like pressing the gas or the brake.`,
    rule: ['Second derivative test', [t`$f'(c) = 0$.`, t`$f''$ is continuous near $c$.`], t`f''(c) > 0: \text{ local minimum}, \quad f''(c) < 0: \text{ local maximum}`],
    solve: ['Study the bend', t`Find where $f'' = 0$ or does not exist.`, t`Make a sign chart for $f''$.`, t`Inflection point: the sign changes and the function exists there.`, t`If $f''(c) = 0$ in the test, go back to the first derivative.`],
    insight: t`When the test is silent, everything is possible: $x^4$, $-x^4$ and $x^3$ all have $f'(0) = f''(0) = 0$. "No information" is a legitimate result.`,
  },
  lhopital: {
    idea: t`Two runners both approach the finish line at 0. What is the ratio of their distances just before the end? Close to the line, only their speeds matter.`,
    rule: ['L’Hôpital’s rule', [t`The form is $\frac{0}{0}$ or $\frac{\pm\infty}{\pm\infty}$.`, t`$f$ and $g$ are differentiable near $a$, with $g' \ne 0$ there, except perhaps at $a$.`, t`The limit on the right exists or is infinite.`], t`\lim_{x \to a}\frac{f(x)}{g(x)} = \lim_{x \to a}\frac{f'(x)}{g'(x)}`],
    solve: ['Use the rule safely', t`Put in the value and name the form.`, t`Products: write one factor in the denominator. Powers: take the logarithm.`, t`Differentiate top and bottom separately.`, t`Simplify and check the form again before you repeat.`],
    insight: t`If the limit of $\frac{f'}{g'}$ does not exist, the rule says nothing. $\frac{x + \sin x}{x} \to 1$, although $\frac{1 + \cos x}{1}$ has no limit.`,
  },
  'curve-sketching': {
    idea: t`You are a detective with several witnesses. The domain, the ends, the slope and the bend each tell a part of the story. The graph is the only picture that fits them all.`,
    rule: ['What each clue says', [t`$f$ is twice differentiable between its special points.`], t`f' \text{ gives direction}, \quad f'' \text{ gives bend}, \quad \text{limits give the edges}`],
    solve: ['Sketch in a fixed order', t`Domain, symmetry, intercepts.`, t`Asymptotes and both ends.`, t`Sign chart of $f'$: turning points with their heights.`, t`Sign chart of $f''$: inflection points.`, t`Draw. Every clue must be visible.`],
    insight: t`Let the clues control each other. A maximum in a region that bends upward cannot be. A contradiction is a gift: it shows you where to look for the mistake.`,
  },
  optimization: {
    idea: t`Make a box too flat or too tall and it holds little. Somewhere between lies the best one. At that point, a small change gains nothing: the derivative is 0.`,
    rule: ['Only one critical point', [t`$f$ is continuous on an interval.`, t`$f$ has exactly one critical point $c$ inside it, and a local maximum there.`], t`f(c) \text{ is the largest value on the whole interval}`],
    solve: ['Set up and solve', t`Draw the situation and name the variables.`, t`Write the quantity you want to be best.`, t`Use the restriction to remove all variables but one.`, t`State which values are allowed.`, t`Differentiate, solve, and prove that it is the best.`],
    insight: t`The derivative finds a candidate. That it is really the maximum needs its own sentence: end points, a sign chart, or the rule above. Without it, the solution is unfinished.`,
  },
  newton: {
    idea: t`You are lost on a hillside in fog and want to reach sea level. Assume that the slope under your feet continues in a straight line, walk to where it would reach the sea, and look again.`,
    rule: ['One Newton step', [t`$f$ is differentiable at $x_n$.`, t`$f'(x_n) \ne 0$.`], t`x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`],
    solve: ['Find a root numerically', t`Bring the equation to the form $f(x) = 0$.`, t`Find a sign change. It gives a start near the root.`, t`Repeat the step until the digits you need stay the same.`, t`Put the result into the original equation.`],
    insight: t`The formula does not promise success. A guarantee needs more, for example that the curve bends only one way between the start and the root. Separate a method from a theorem about it.`,
  },
};
