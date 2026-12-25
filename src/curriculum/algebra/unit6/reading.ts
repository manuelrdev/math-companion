import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  systems: {
    idea: t`Each equation is a curve. A solution of the system is a point on both of them. So a sketch tells you how many solutions to expect before you calculate.`,
    rule: ['Adding equations', [t`Both equations hold at the same time.`, t`$c$ is any number.`], t`E_1 \text{ and } E_2 \iff E_1 \text{ and } E_2 + c \cdot E_1`],
    solve: ['Solve a system', t`Sketch both curves roughly.`, t`One variable already isolated? Substitute. Matching coefficients? Eliminate.`, t`Find the second variable for each solution.`, t`Check every pair in both equations.`],
    insight: t`Name what you replace. Substitution keeps all solutions only if you also keep the equation that you solved.`,
    bridge: t`The area between two curves begins with their meeting points. They become the limits of the integral.`,
  },
  gaussian: {
    idea: t`Three equations with three unknowns are too much at once. So clear away one unknown after the other until the last equation has only one. Then climb back up.`,
    rule: ['Row operations', [t`Swap two rows, multiply a row by $c \ne 0$, or add a multiple of one row to another.`], t`\text{the solutions stay the same}`],
    solve: ['Eliminate in order', t`Write the numbers in a matrix.`, t`Make zeros below the first corner, then below the second.`, t`Read the last row: a number, $0 = 0$, or $0 = 5$?`, t`Substitute backward and check in an original equation.`],
    insight: t`Every row operation can be undone by another one. That is the reason no solution is lost and none is added.`,
    bridge: t`You need small systems for partial fractions, and to find a polynomial from given values and slopes.`,
  },
  matrices: {
    idea: t`A matrix moves the whole plane at once: it turns, stretches or flattens it. The determinant tells you the factor by which areas change.`,
    rule: ['Inverse of a 2 by 2 matrix', [t`The entries are $a, b$ in the first row and $c, d$ in the second.`, t`$ad - bc \ne 0$.`], t`A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}`],
    solve: ['Work with matrices', t`Check the sizes: columns of the first must match rows of the second.`, t`Multiply row by column.`, t`Compute the determinant before you look for an inverse.`, t`Check with $A \cdot A^{-1} = I$.`],
    insight: t`Matrix multiplication depends on the order, $AB \ne BA$ in general. When you prove something, multiply both sides from the same side.`,
    bridge: t`Calculus 1 hardly uses matrices. They return in Calculus 3, where a determinant tells how a change of variables stretches areas.`,
  },
  'partial-fractions': {
    idea: t`Adding $\frac{1}{x - 1} + \frac{1}{x + 2}$ hides two simple parts in one complicated fraction. Partial fractions find the parts again.`,
    rule: ['Distinct linear factors', [t`The top has a smaller degree than the bottom.`, t`$a \ne b$.`], t`\frac{p(x)}{(x - a)(x - b)} = \frac{A}{x - a} + \frac{B}{x - b}`],
    solve: ['Split a fraction', t`Divide first if the degree on top is not smaller.`, t`Factor the bottom.`, t`Write one unknown number for each factor.`, t`Multiply by the bottom, then put in $x = a$ and $x = b$.`],
    insight: t`After you clear denominators, both sides are polynomials that agree for infinitely many $x$. So they agree everywhere, also at $x = a$, where the fractions did not exist.`,
    bridge: t`$\int \frac{dx}{(x - 1)(x + 2)}$ looks hard. Split, it is two logarithms.`,
  },
  parabolas: {
    idea: t`Take a point, the focus, and a line, the directrix. All points equally far from both form a parabola. That is why a dish sends parallel rays to a single point.`,
    rule: ['Standard form', [t`The vertex is at the origin.`, t`The focus is $(0, p)$ and the directrix is $y = -p$, with $p \ne 0$.`], t`x^2 = 4py`],
    solve: ['Find focus and directrix', t`See which variable is squared. The parabola opens along the other axis.`, t`Complete the square to find the vertex.`, t`Read $4p$, then $p$.`, t`Go $p$ from the vertex to the focus and $p$ the other way to the directrix.`],
    insight: t`Squaring $\sqrt{x^2 + (y - p)^2} = |y + p|$ loses nothing here, because both sides are never negative. Always ask this before you square.`,
    bridge: t`With a derivative, you can prove the reflecting property: the tangent makes equal angles with both rays.`,
  },
  ellipses: {
    idea: t`Fix the ends of a loose string with two pins and pull it tight with a pencil. The two distances always add up to the length of the string.`,
    rule: ['Standard form', [t`The center is the origin and $a > b > 0$.`, t`The foci are $(\pm c, 0)$.`], t`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \quad c^2 = a^2 - b^2`],
    solve: ['Analyze an ellipse', t`Bring the equation to the form "= 1".`, t`The larger denominator shows the long axis.`, t`Take roots to get $a$ and $b$, then find $c$.`, t`Mark center, vertices and foci.`],
    insight: t`At the end of the short axis, the string makes two equal sides of length $a$. One right triangle there explains $c^2 = a^2 - b^2$. Look for the special position that shows everything.`,
    bridge: t`An ellipse is a stretched circle, so its area is $\pi ab$. Its slopes come from implicit differentiation.`,
  },
  hyperbolas: {
    idea: t`Now the difference of the two distances stays constant. The curve has two branches, and far out they follow two straight lines.`,
    rule: ['Standard form', [t`The center is the origin.`, t`The foci are $(\pm c, 0)$.`], t`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \quad c^2 = a^2 + b^2, \quad y = \pm\frac{b}{a}x`],
    solve: ['Sketch a hyperbola', t`The positive term shows the direction in which it opens.`, t`Draw the box with half sides $a$ and $b$.`, t`Its diagonals are the asymptotes.`, t`Start at the vertices and approach the diagonals.`],
    insight: t`To prove "gets close to the line", compute the difference $\frac{b}{a}\left(x - \sqrt{x^2 - a^2}\right)$ and multiply by the conjugate. It becomes $\frac{ab}{x + \sqrt{x^2 - a^2}}$, which shrinks to 0.`,
    bridge: t`The unit hyperbola $x^2 - y^2 = 1$ defines the functions $\cosh$ and $\sinh$ of Unit 7.`,
  },
};
