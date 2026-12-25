import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'intuitive-limits': {
    idea: t`Walk toward a door. A limit describes where you are heading, not whether the door is open. So $f(a)$ may be something else, or may not exist at all.`,
    rule: ['Two-sided limit', [t`$f$ is defined near $a$ on both sides, but not necessarily at $a$.`], t`\lim_{x \to a}f(x) = L \iff \lim_{x \to a^-}f(x) = L \text{ and } \lim_{x \to a^+}f(x) = L`],
    solve: ['Read a limit', t`Cover the point $x = a$ with your finger.`, t`Follow the graph from the left. Which height do you approach?`, t`Follow it from the right.`, t`Same height: that is the limit. Different heights: there is none.`],
    insight: t`A table of values can suggest a limit but never prove it. $\sin\frac{\pi}{x}$ is 0 at $x = \frac{1}{10}, \frac{1}{100}, \frac{1}{1000}$, and has no limit at 0.`,
  },
  'limit-laws': {
    idea: t`If one quantity settles near 3 and another near 5, their sum settles near 8. Limits pass through ordinary arithmetic. Only a division by something that goes to 0 needs care.`,
    rule: ['Quotient law', [t`$\lim f(x) = L$ and $\lim g(x) = M$ both exist.`, t`$M \ne 0$.`], t`\lim_{x \to a}\frac{f(x)}{g(x)} = \frac{L}{M}`],
    solve: ['Compute a limit', t`Put in $x = a$. A number? Done.`, t`Nonzero over 0: the values become very large. Check both sides.`, t`$\frac{0}{0}$: factor, use a conjugate or combine fractions until a factor $x - a$ cancels.`, t`Put in $x = a$ again.`],
    insight: t`Canceling $x - a$ is allowed because $x \ne a$ in every limit. The simpler function differs from the first one only at the point that the limit ignores.`,
  },
  squeeze: {
    idea: t`Two police officers walk to the station with someone between them. Wherever that person wanted to go, all three arrive at the station.`,
    rule: ['Squeeze theorem', [t`$g(x) \le f(x) \le h(x)$ for all $x$ near $a$, except perhaps at $a$.`, t`$\lim g(x) = \lim h(x) = L$ as $x \to a$.`], t`\lim_{x \to a}f(x) = L`],
    solve: ['Trap a function', t`Find the part that oscillates and its bounds, such as $-1 \le \sin u \le 1$.`, t`Multiply by the other factor. If it can be negative, use absolute values.`, t`Check that both bounds have the same limit.`, t`For $\frac{\sin kx}{x}$, make the bottom match the inside.`],
    insight: t`You never compute $f$ itself. To control something complicated, look for something simple above and below it. Estimates are often stronger than formulas.`,
  },
  infinity: {
    idea: t`Two different questions. "How high does it go?" near a vertical asymptote, and "where does it settle?" far to the right. Infinity is not a place. It means: beyond every bound.`,
    rule: ['Limits at infinity', [t`$n > 0$ and $c$ is any number.`], t`\lim_{x \to \pm\infty}\frac{c}{x^n} = 0 \text{ where } x^n \text{ is defined}`],
    solve: ['Find the behavior far out', t`Find the highest power in the bottom.`, t`Divide every term by it.`, t`All small fractions go to 0.`, t`With roots and $x \to -\infty$, remember $\sqrt{x^2} = -x$.`],
    insight: t`$\infty - \infty$ and $\frac{\infty}{\infty}$ are not answers. They say that two forces are fighting. Rewrite until you see which one wins.`,
  },
  continuity: {
    idea: t`Small changes in $x$ should cause only small changes in $f(x)$. Then the graph has no jump, no hole and no explosion. And on its way from one height to another, it passes every height between them.`,
    rule: ['Intermediate value theorem', [t`$f$ is continuous on the closed interval $[a, b]$.`, t`$N$ lies between $f(a)$ and $f(b)$.`], t`f(c) = N \text{ for some } c \text{ in } [a, b]`],
    solve: ['Prove that an equation has a solution', t`Bring everything to one side and call it $f$.`, t`Say why $f$ is continuous.`, t`Find two numbers where $f$ has opposite signs.`, t`Quote the theorem with $N = 0$.`],
    insight: t`The theorem says that $c$ exists, not where it is or how many there are. And without continuity it is false: a jump can skip the height $N$.`,
  },
  'epsilon-delta': {
    idea: t`A game. Your opponent names a tolerance $\varepsilon$ for the output. You answer with a tolerance $\delta$ for the input that keeps the output inside. If you can always answer, the limit is proved.`,
    rule: ['Definition of a limit', [t`$f$ is defined near $a$, except perhaps at $a$.`], t`\text{for every } \varepsilon > 0 \text{ there is } \delta > 0: \quad 0 < |x - a| < \delta \Rightarrow |f(x) - L| < \varepsilon`],
    solve: ['Write an epsilon-delta proof', t`On scratch paper, start with $|f(x) - L|$ and make $|x - a|$ appear.`, t`If another factor depends on $x$, first demand $\delta \le 1$ and find a bound for it.`, t`Solve for $\delta$.`, t`Write the proof forward: "Let $\varepsilon > 0$. Choose $\delta = \dots$"`],
    insight: t`The order of the words is everything. "For every $\varepsilon$ there is a $\delta$" allows $\delta$ to depend on $\varepsilon$. Turned around, almost no function would pass.`,
  },
};
