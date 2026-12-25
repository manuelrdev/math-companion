import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'quadratic-functions': {
    idea: t`Every parabola is the graph of $x^2$, moved and stretched. Its turning point, the vertex, is the highest or lowest value, so it answers questions about "the best".`,
    rule: ['Vertex', [t`$f(x) = ax^2 + bx + c$ with $a \ne 0$.`], t`x = -\frac{b}{2a} \text{ gives the lowest value if } a > 0, \text{ the highest if } a < 0`],
    solve: ['Find the best value', t`Name the quantity and write it with one variable.`, t`Find the vertex.`, t`Check that this $x$ is allowed in the story.`, t`Answer the question: the place, the value, or both?`],
    insight: t`$a(x - h)^2 + k \ge k$ for $a > 0$ is a complete proof that $k$ is the minimum. A square is never negative. Nothing else is needed.`,
    bridge: t`In calculus you find the vertex with $f'(x) = 2ax + b = 0$. The same step then works for functions that are not parabolas.`,
  },
  'end-behavior': {
    idea: t`From far away, a polynomial looks like its leading term. Close to a zero, it looks like the power of that factor: it crosses for an odd power and touches for an even one.`,
    rule: ['Leading term', [t`$p$ is a polynomial with leading term $a_nx^n$.`, t`$a_n \ne 0$ and $n \ge 1$.`], t`\frac{p(x)}{a_nx^n} \to 1 \text{ as } x \to \pm\infty`],
    solve: ['Sketch a polynomial', t`Factor it.`, t`Find both ends from the degree and the sign of the leading coefficient.`, t`At each zero, decide: cross or touch?`, t`Mark the value at $x = 0$ and connect smoothly.`],
    insight: t`To see why the leading term wins, factor it out: the other terms become $\frac{a_{n-1}}{a_nx}$ and so on, and each of them shrinks to 0.`,
    bridge: t`The same reasoning gives limits as $x \to \pm\infty$ and the outer parts of every curve sketch.`,
  },
  division: {
    idea: t`Polynomials divide like whole numbers: how often does it fit, multiply, subtract, bring down. What is left has a smaller degree than the divisor.`,
    rule: ['Remainder theorem', [t`$p$ is a polynomial.`, t`You divide by $x - c$.`], t`p(x) = (x - c)\,q(x) + p(c)`],
    solve: ['Divide polynomials', t`Sort by powers and write 0 for each missing one.`, t`For $x - c$, use synthetic division with $c$.`, t`Otherwise compare only the leading terms in each round.`, t`Check: divisor times quotient plus remainder.`],
    insight: t`Put $x = c$ into $p(x) = (x - c)q(x) + r$. The first part vanishes and $r = p(c)$. A well-chosen number can do the work of a page of algebra.`,
    bridge: t`Limits of the form $\frac{0}{0}$ need the factor $x - c$ removed. Division also prepares integrals of improper fractions.`,
  },
  'rational-zeros': {
    idea: t`You are looking for zeros in an endless supply of numbers. The first and last coefficients shrink the search to a short list.`,
    rule: ['Rational zeros theorem', [t`All coefficients are whole numbers.`, t`$\frac{p}{q}$ is a zero in lowest terms.`], t`p \text{ divides the last coefficient, } q \text{ divides the first}`],
    solve: ['Factor a polynomial', t`List the candidates $\pm\frac{p}{q}$.`, t`Test the small whole numbers first.`, t`When one works, divide and continue with the quotient.`, t`At degree 2, use the quadratic formula.`],
    insight: t`The theorem says "if there is a rational zero, it is on the list". It does not promise that there is one. Read every "if" with care.`,
    bridge: t`Critical points of polynomials come from equations like these. If no candidate works, Newton’s method finds the zero to as many digits as you want.`,
  },
  'complex-zeros': {
    idea: t`Over the real numbers, some polynomials have too few zeros. Over the complex numbers, the count is always right: degree $n$ means $n$ zeros, if you count repeated ones.`,
    rule: ['Conjugate pairs', [t`All coefficients are real.`, t`$a + bi$ is a zero.`], t`a - bi \text{ is also a zero}`],
    solve: ['Find all zeros', t`Find the real zeros first and divide them out.`, t`Solve the remaining quadratic.`, t`If you are given one complex zero, use its partner: the two factors multiply to a real quadratic.`, t`Count: the total must equal the degree.`],
    insight: t`The real coefficients matter. $x - i$ has the zero $i$ but not $-i$. When you use a theorem, find the place where each condition is needed.`,
    bridge: t`A real polynomial splits into linear factors and quadratics without real zeros. Partial fractions rest on this fact.`,
  },
  'rational-functions': {
    idea: t`Where the denominator is zero, something breaks. Either the graph shoots off to infinity, or a common factor cancels and only a single point is missing.`,
    rule: ['Asymptote or hole', [t`$f(x) = \frac{p(x)}{q(x)}$ in factored form, with $q(c) = 0$.`], t`(x - c) \text{ left in the bottom: asymptote}, \quad (x - c) \text{ canceled completely: hole}`],
    solve: ['Sketch a rational function', t`Factor top and bottom.`, t`Cancel, and mark each hole.`, t`Zeros of what is left below: vertical asymptotes. Zeros above: $x$-intercepts.`, t`Compare degrees for the behavior far out.`, t`Test one point in each region.`],
    insight: t`"Undefined at $c$" describes only the point $c$. What happens near $c$ is a separate question, and it has several possible answers.`,
    bridge: t`A hole is a removable discontinuity: the limit exists. A vertical asymptote is an infinite limit.`,
  },
};
