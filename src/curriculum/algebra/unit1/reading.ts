import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'real-numbers': {
    idea: t`Every real number has exactly one place on a line. "Less than" simply means "farther left". An interval is a piece of that line, and its only subtle question is whether the end points belong to it.`,
    rule: ['Distance on the line', [t`$a$ and $b$ are real numbers.`, t`$r > 0$.`], t`|x - a| < r \iff a - r < x < a + r`],
    solve: ['Describe a set of numbers', t`Mark the end points on a line first.`, t`Decide for each end point: does it make the statement true? Yes: closed dot and bracket. No: open dot and parenthesis.`, t`Test one number inside and one outside.`, t`Infinity is not a number, so it always gets a parenthesis.`],
    insight: t`Read $|x - a|$ as a distance, never as "remove the minus sign". Most proofs about limits are statements about distances.`,
    bridge: t`Domains and intervals of continuity are written this way. The set $|x - a| < \delta$ is the neighborhood in the definition of a limit.`,
  },
  exponents: {
    idea: t`An exponent counts factors. All laws follow from counting: putting two groups of factors together adds the counts, and repeating a group multiplies them.`,
    rule: ['Exponent laws', [t`$a \ne 0$ and $b \ne 0$.`, t`$m$ and $n$ are whole numbers, positive or not.`], t`a^ma^n = a^{m+n}, \quad (a^m)^n = a^{mn}, \quad a^{-n} = \frac{1}{a^n}`],
    solve: ['Simplify a power expression', t`Ask what the base is. In $-x^2$ it is $x$, in $(-x)^2$ it is $-x$.`, t`Clear powers of powers first.`, t`Collect equal bases: add on top, subtract for the bottom.`, t`Turn negative exponents into fractions only at the end.`],
    insight: t`The definitions $a^0 = 1$ and $a^{-n} = \frac{1}{a^n}$ are choices. They are the only ones that keep the first law true for all whole numbers.`,
    bridge: t`Before you can use the power rule, you rewrite: $\frac{1}{x^3} = x^{-3}$. Then the derivative is one step.`,
  },
  radicals: {
    idea: t`A root is a question: which number, multiplied by itself, gives this? Writing it as an exponent, $\sqrt[n]{a} = a^{1/n}$, turns every root problem into an exponent problem.`,
    rule: ['Rational exponents', [t`$a > 0$.`, t`$m$ and $n$ are whole numbers with $n \ge 1$.`], t`a^{m/n} = \left(\sqrt[n]{a}\right)^m = \sqrt[n]{a^m}`],
    solve: ['Work with roots', t`Pull out the largest perfect square or cube.`, t`Add roots only when the insides are equal.`, t`For a root in the denominator, multiply by the same root, or by the conjugate if there are two terms.`, t`Remember $\sqrt{x^2} = |x|$.`],
    insight: t`The symbol $\sqrt{a}$ means the root that is not negative. That single choice is what makes the square root a function.`,
    bridge: t`The conjugate removes the $\frac{0}{0}$ in limits such as $\frac{\sqrt{x + h} - \sqrt{x}}{h}$. And $\sqrt{x} = x^{1/2}$ is ready for the power rule.`,
  },
  polynomials: {
    idea: t`Multiplying two sums means that every term meets every term. The area of a rectangle, cut into smaller rectangles, shows all the pairs and lets you miss none.`,
    rule: ['Special products', [t`$a$ and $b$ are any expressions.`], t`(a \pm b)^2 = a^2 \pm 2ab + b^2, \quad (a + b)(a - b) = a^2 - b^2`],
    solve: ['Multiply without losing terms', t`Count first: 2 terms times 3 terms gives 6 products.`, t`Multiply each pair with its sign.`, t`Collect equal powers and write them in descending order.`, t`Check with a small number such as $x = 1$ or $x = 2$.`],
    insight: t`An identity holds for every number. One number for which the two sides differ proves that it is wrong. No number of successes proves that it is right.`,
    bridge: t`Every derivative from the definition starts by expanding $(x + h)^n$. The terms with $h^2$ and higher vanish in the limit.`,
  },
  factoring: {
    idea: t`Factoring runs multiplication backward. It turns a sum, which tells you little, into a product, which shows at once where it is zero.`,
    rule: ['Zero-product rule', [t`$A$ and $B$ are real numbers.`, t`The product is exactly 0.`], t`AB = 0 \iff A = 0 \text{ or } B = 0`],
    solve: ['Factor completely', t`Take out the greatest common factor.`, t`Count the terms. Two: squares or cubes. Three: find two numbers with the right product and sum. Four: group.`, t`Look at each factor again. Can it be split further?`, t`Multiply back to check.`],
    insight: t`The rule needs the zero. From $AB = 6$ you learn almost nothing about $A$. So bring everything to one side before you factor.`,
    bridge: t`Two uses every week: canceling $x - a$ in a $\frac{0}{0}$ limit, and solving $f'(x) = 0$ for the critical points.`,
  },
  'rational-expressions': {
    idea: t`A rational expression is a fraction with letters, and it follows the same rules as $\frac{2}{3}$. Only one thing is new: some inputs make the denominator zero, and they stay forbidden, even after you simplify.`,
    rule: ['Canceling a factor', [t`$C$ is a factor of the whole top and of the whole bottom.`, t`$B \ne 0$ and $C \ne 0$.`], t`\frac{A \cdot C}{B \cdot C} = \frac{A}{B}`],
    solve: ['Simplify or combine', t`Factor every top and bottom.`, t`Note the forbidden inputs now.`, t`Cancel factors, never terms.`, t`To add, extend to the least common denominator. For a fraction in a fraction, multiply top and bottom by it.`],
    insight: t`Two expressions can agree everywhere except at one point. That one point is not a detail. It is the whole subject of limits.`,
    bridge: t`The derivative of $\frac{1}{x}$ starts as $\frac{\frac{1}{x + h} - \frac{1}{x}}{h}$. Only after combining the small fractions does the $h$ cancel.`,
  },
};
