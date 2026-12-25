import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  antiderivatives: {
    idea: t`You know the speed at every moment. Where are you? You can say how far you went, but not where you started. That unknown start is the $+ C$.`,
    rule: ['All antiderivatives', [t`$F' = f$ on an interval.`], t`\int f(x)\,dx = F(x) + C`],
    solve: ['Find an antiderivative', t`Rewrite the function as a sum of powers and known functions.`, t`Read the derivative table backward.`, t`Add $C$. If a value is given, use it to find $C$.`, t`Differentiate your answer. This check never fails.`],
    insight: t`Why is $C$ the only freedom? Two antiderivatives have a difference with derivative 0. By the mean value theorem it is constant, but only on an interval without gaps.`,
  },
  'riemann-sums': {
    idea: t`You cannot measure a curved area with a ruler. So cover it with thin rectangles, which you can measure. The thinner they are, the smaller the mistake.`,
    rule: ['Riemann sum', [t`$[a, b]$ is cut into $n$ strips of width $\Delta x = \frac{b - a}{n}$.`, t`$x_i^*$ is any point in strip number $i$.`], t`\sum_{i=1}^{n}f(x_i^*)\,\Delta x \approx \text{signed area}`],
    solve: ['Compute an estimate', t`Find $\Delta x$ and list the borders.`, t`Choose left, right or middle, and stay with it.`, t`Add the heights first, then multiply once by $\Delta x$.`, t`Rising function: left is too small, right is too large.`],
    insight: t`For a rising function, the upper and the lower sum differ by $(f(b) - f(a))\Delta x$. That goes to 0, so the area is trapped. Two bounds that meet are a proof.`,
  },
  'definite-integral': {
    idea: t`A bank account with deposits and withdrawals. The integral is the balance at the end, not the total amount that moved. Area below the axis counts as negative.`,
    rule: ['Definite integral', [t`$f$ is continuous on $[a, b]$, or bounded with finitely many jumps.`], t`\int_a^b f(x)\,dx = \lim_{n \to \infty}\sum_{i=1}^{n}f(x_i^*)\,\Delta x`],
    solve: ['Evaluate with geometry', t`Sketch the function.`, t`Look for triangles, rectangles and half circles.`, t`Give areas below the axis a minus sign.`, t`Use symmetry: odd functions cancel on $[-a, a]$.`],
    insight: t`The limit must be the same for every choice of points $x_i^*$. If different choices give different limits, there is no integral. That is what "integrable" means.`,
  },
  ftc: {
    idea: t`Let the area grow as you move its right edge. How fast does it grow? By a thin strip with the height $f(x)$. So the rate of growth of the area is the function itself.`,
    rule: ['Fundamental theorem', [t`$f$ is continuous on $[a, b]$.`, t`$F$ is any antiderivative of $f$.`], t`\frac{d}{dx}\int_a^x f(t)\,dt = f(x), \quad \int_a^b f(x)\,dx = F(b) - F(a)`],
    solve: ['Use both parts', t`Part 2: find $F$, then subtract lower from upper, in parentheses.`, t`Part 1: replace $t$ by the upper limit.`, t`Upper limit $g(x)$: multiply by $g'(x)$.`, t`Check that $f$ is continuous on the whole interval.`],
    insight: t`$\int_{-1}^{1}\frac{dx}{x^2}$ seems to give $-2$, but the function is positive. The condition "continuous" fails at 0. A nonsense result often means that a condition was skipped.`,
  },
  'net-change': {
    idea: t`Add up all the small changes and you get the total change. Liters per minute, integrated over minutes, are liters.`,
    rule: ['Net change', [t`$F'$ is continuous on $[a, b]$.`], t`\int_a^b F'(t)\,dt = F(b) - F(a)`],
    solve: ['Interpret an integral', t`Multiply the units: height times width.`, t`Displacement: integrate the velocity.`, t`Distance: integrate its absolute value. Split where the velocity changes sign.`, t`Amount at the end: amount at the start plus the integral.`],
    insight: t`"How far did you go?" has two meanings. Decide which one is asked before you calculate. Most wrong answers to word problems are right answers to another question.`,
  },
  substitution: {
    idea: t`The chain rule leaves a trace: a function of something, times the derivative of that something. When you see the trace, give the "something" a new name, and the integral becomes simple.`,
    rule: ['Substitution', [t`$u = g(x)$ has a continuous derivative on $[a, b]$.`, t`$f$ is continuous on the values of $g$.`], t`\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)}f(u)\,du`],
    solve: ['Choose and use u', t`Take the inside of a power, root, exponent or denominator.`, t`Write $du$ and look for it in the integral. Only a constant factor may be missing.`, t`Replace everything. No $x$ may stay.`, t`Change the limits too, or go back to $x$ at the end.`],
    insight: t`The symbol $du = g'(x)\,dx$ is a memory aid. The proof is one line: differentiate $F(g(x))$ with the chain rule. Good notation makes true statements look obvious.`,
  },
};
