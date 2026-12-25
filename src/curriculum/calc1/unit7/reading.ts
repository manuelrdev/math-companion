import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'ln-as-integral': {
    idea: t`Stretch a region under $\frac{1}{t}$ to twice its width and press it to half its height. It still fits under the same curve. So the area from 1 to 2 equals the area from 5 to 10. Only the ratio counts.`,
    rule: ['The logarithm', [t`$x > 0$.`], t`\ln x = \int_1^x\frac{dt}{t}, \quad (\ln x)' = \frac{1}{x}`],
    solve: ['Recognize a logarithm', t`Is the top the derivative of the bottom, up to a constant?`, t`Then the integral is $\ln|\text{bottom}|$ times that constant.`, t`If not, look for another substitution or split the fraction.`, t`Check that the bottom has no zero between the limits.`],
    insight: t`Here a function is defined as an area, and all its laws are proved from that. Nobody has to say first what $2^{\sqrt{2}}$ means. A good definition does the hard work early.`,
  },
  'exp-inverse-transcendentals': {
    idea: t`$\ln$ asks: how much area up to $x$? $e^x$ answers the reverse question: how far must I go for the area $x$? To go one unit of area further, you have to go farther and farther.`,
    rule: ['Exponential function', [t`$\ln$ is increasing and takes every real value.`], t`y = e^x \iff x = \ln y, \quad (e^x)' = e^x`],
    solve: ['Integrate exponentials', t`Let $u$ be the exponent.`, t`Look for $u'$ as a factor. Only a constant may be missing.`, t`Other base: write $b^u = e^{u\ln b}$, or divide by $\ln b$.`, t`For slopes of an inverse, find the partner point first.`],
    insight: t`$e^{a + b} = e^ae^b$ needs no new calculation. Apply $\ln$ to both sides and use its product law. Facts about a function become facts about its inverse for free.`,
  },
  'separable-ode': {
    idea: t`You are in a river and know the current at every point. Where will you drift? The slope field is the map of the current. A solution is one path through it.`,
    rule: ['Separation of variables', [t`The equation has the form $y' = g(x)h(y)$.`, t`$h(y) \ne 0$ along the solution.`], t`\int\frac{dy}{h(y)} = \int g(x)\,dx`],
    solve: ['Solve a separable equation', t`First note the constant solutions, where $h(y) = 0$.`, t`Bring all $y$ to the left and all $x$ to the right.`, t`Integrate both sides, with one constant.`, t`Use the starting value now, then solve for $y$.`, t`Put the result into the equation.`],
    insight: t`Moving $dx$ to the other side looks like cheating. The honest version divides by $h(y)$ and substitutes $y = y(x)$ in the integral. Know the proof behind a shortcut before you rely on it.`,
  },
  'inverse-trig-calculus': {
    idea: t`Look from a lighthouse at a ship sailing along the coast. Close by, your head turns fast. Far away, hardly at all. The rate of turning is $\frac{1}{1 + x^2}$.`,
    rule: ['The two forms', [t`$a > 0$.`, t`For the arcsine: $|x| < a$.`], t`\int\frac{dx}{a^2 + x^2} = \frac{1}{a}\arctan\frac{x}{a} + C, \quad \int\frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C`],
    solve: ['Find the hidden form', t`Is there an $x$ on top that matches the derivative of the inside? Then it is a logarithm or a power.`, t`Otherwise complete the square.`, t`Identify $a$ and $u$.`, t`Include the factor from $du$, and $\frac{1}{a}$ for the arctangent.`],
    insight: t`Rational functions can have antiderivatives that are not rational. Integration leads out of the class you started in. Differentiation never does that with elementary functions.`,
  },
  'hyperbolic-functions': {
    idea: t`Split $e^x$ into its symmetric half and its antisymmetric half. The first is $\cosh x$, the second $\sinh x$. Together they are $e^x$ again.`,
    rule: ['Hyperbolic functions', [t`$x$ is any real number.`], t`\cosh^2 x - \sinh^2 x = 1, \quad (\sinh x)' = \cosh x, \quad (\cosh x)' = \sinh x`],
    solve: ['Work with them', t`For numbers such as $\cosh(\ln 3)$, go back to exponentials.`, t`From one value, get the others with the identity. $\cosh x$ is always at least 1.`, t`Differentiate and integrate as with sine and cosine, but watch the signs.`, t`When in doubt, use the definition.`],
    insight: t`Every function on the whole line splits in this way into an even and an odd part, and in only one way. Try to prove it: write down $f(x)$ and $f(-x)$, then add.`,
  },
  'relative-growth': {
    idea: t`Offer someone a million now, or one cent that doubles every day for 60 days. Early on, the million looks unbeatable. To compare growth, ignore the start and look at the ratio in the long run.`,
    rule: ['Comparing growth', [t`$f$ and $g$ are positive for large $x$.`, t`$L = \lim_{x \to \infty}\frac{f(x)}{g(x)}$.`], t`L = \infty: f \text{ is faster}, \quad 0 < L < \infty: \text{ same rate}, \quad L = 0: f \text{ is slower}`],
    solve: ['Compare two functions', t`Write the quotient.`, t`Keep only the fastest term on top and below.`, t`Use L’Hôpital’s rule or cancel.`, t`Remember the order: logarithms, powers, exponentials.`],
    insight: t`"For large $x$" hides a number $N$: from there on, the claim is true. The game with $\varepsilon$ and $\delta$ returns, with $N$ in place of $\delta$.`,
  },
};
