# Polynomial and Rational Functions

Unit `algebra.u4`, 6 lessons.

## Quadratic Functions

A parabola has one highest or lowest point. Finding that vertex answers every question of the form “which choice is best?”.

- **Scene:** The best rectangle. On the left a rectangle with fixed perimeter. On the right the parabola of its area against its width.
- **Controls:** $x$ from 0 to 8, $P$ from 8 to 14
- **Formulas:** Vertex form: $f(x) = a(x - h)^2 + k$; Vertex: $h = -\frac{b}{2a}, \; k = f(h)$
- **Skills:** Find the vertex; Change to vertex form; Optimize with a quadratic; Build a quadratic from data
- **Pitfalls:** The form subtracts $h$, so $x + 4 = x - (-4)$. Check whether the question asks for the input or the output.
- **Examples:** Find the vertex and the zeros of $f(x) = x^2 - 4x - 5$. · Write $f(x) = -2x^2 + 12x - 13$ in vertex form. · Tickets cost 20 dollars and 300 are sold. Each price rise of 1 dollar loses 10 buyers. Which price gives the largest revenue?

## End Behavior and Multiplicity

Far out, only the leading term matters. Close in, each zero decides for itself whether the graph crosses the axis or bounces off.

- **Scene:** Zeros that merge. A cubic with three zeros that can be dragged along the axis, and the leading term as a dashed curve.
- **Controls:** $a$ from -1 to 1, $r_1$ from -4 to 5, $r_2$ from -4 to 5, $r_3$ from -4 to 5
- **Formulas:** Even multiplicity: $\text{touches the axis}$; Odd multiplicity: $\text{crosses the axis}$; Turning points: $\text{at most } n - 1$
- **Skills:** Read end behavior; Use multiplicity; Build a polynomial from its zeros; Solve polynomial inequalities
- **Pitfalls:** Add the multiplicities to get the degree. The highest power wins in the end, however small its coefficient.
- **Examples:** Describe the ends of $f(x) = -2x^3 + 7x^2 - 1$. · Sketch $f(x) = (x + 2)^2(x - 1)$. · Solve $x^3 \le 4x$.

## Polynomial Division

Dividing polynomials works like dividing whole numbers: a quotient and a remainder. Dividing by $x - c$ even tells you the value $f(c)$ for free.

- **Scene:** The remainder is a height. The cubic x³ − 3x² − x + 3, the point above c, and the quotient after dividing by x − c.
- **Controls:** $c$ from -1.6 to 3.6
- **Formulas:** Division algorithm: $f(x) = d(x)q(x) + r(x)$; Remainder theorem: $f(c) = r$; Factor theorem: $f(c) = 0 \iff (x - c) \mid f(x)$
- **Skills:** Divide polynomials; Use the remainder theorem; Use the factor theorem
- **Pitfalls:** Write a 0 for every missing power. Synthetic division uses the zero of the divisor.
- **Examples:** Divide $x^3 - 4x^2 + x + 5$ by $x - 3$. · Divide $2x^3 + 3x^2 + 5$ by $x^2 + 1$. · When $f(x) = x^3 + ax^2 + bx - 6$ is divided by $x - 1$ the remainder is $-8$, and $x + 1$ is a factor. Find $a$ and $b$.

## Rational Zeros

A polynomial with whole-number coefficients has only a short list of possible rational zeros. Test them, divide, and repeat.

- **Scene:** A short list of suspects. The cubic 2x³ − 3x² − 8x − 3 with eight candidate zeros on the axis and a probe that tests one at a time.
- **Controls:** $\text{candidate}$ from 1 to 8
- **Formulas:** Rational zeros: $\frac{p}{q}: \; p \mid a_0, \; q \mid a_n$
- **Skills:** List the candidates; Find all zeros; Factor completely
- **Pitfalls:** The theorem gives a list to test, not a list of answers. The last coefficient goes on top, the first below.
- **Examples:** Find all zeros of $x^3 - 7x + 6$. · Factor $2x^3 + x^2 - 13x + 6$ completely. · Find all zeros of $x^4 - 2x^3 - 5x^2 + 8x + 4$.

## Complex Zeros

When a parabola lifts off the axis, its zeros do not vanish. They leave the real line as a mirrored pair.

- **Scene:** Zeros leaving the real line. The parabola (x − a)² + k and its zeros, drawn in the same plane read as the complex plane.
- **Controls:** $a$ from -2 to 3, $k$ from -4 to 4
- **Formulas:** Conjugate pair: $(x - (a + bi))(x - (a - bi)) = x^2 - 2ax + a^2 + b^2$; Fundamental theorem: $\deg f = n \ge 1 \Rightarrow n \text{ complex zeros}$
- **Skills:** Find complex zeros; Build a real polynomial from complex zeros; Count zeros
- **Pitfalls:** A sum of squares needs complex factors. With real coefficients, $-i$ comes along.
- **Examples:** Find the zeros of $x^2 - 4x + 13$. · Factor $x^4 - 16$ over the complex numbers. · Given that $1 + 2i$ is a zero of $f(x) = x^3 - 5x^2 + 11x - 15$, find the others.

## Rational Functions

The zeros of the denominator make walls or holes. The degrees decide what happens far away.

- **Scene:** Walls, holes and far lines. A rational function with a movable zero, wall and hole. Three kinds: smaller, equal or larger degree on top.
- **Controls:** $z$ from -6 to 6, $p$ from -6 to 6, $h$ from -6 to 6, $\text{degree on top}$ from 1 to 3
- **Formulas:** Vertical asymptote: $q(p) = 0 \text{ after cancelling}$; Horizontal asymptote: $y = \frac{a_n}{b_n} \text{ if degrees are equal, } y = 0 \text{ if the top is smaller}$; Slant asymptote: $\frac{p}{q} = mx + b + \frac{r}{q}$
- **Skills:** Tell walls from holes; Find horizontal and slant asymptotes; Build a rational function; Locate a hole
- **Pitfalls:** If the factor cancels completely below, the graph has a hole. That is true for vertical asymptotes only. A horizontal one describes the far ends.
- **Examples:** Find the asymptotes of $f(x) = \frac{2x + 1}{x - 3}$. · Analyze $f(x) = \frac{x^2 - x - 2}{x^2 - 4}$. · Find all asymptotes of $f(x) = \frac{x^2 + 2x - 2}{x - 1}$ and check whether the graph meets the slanted one.
