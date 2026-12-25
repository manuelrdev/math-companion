# Equations, Inequalities and Coordinate Geometry

Unit `algebra.u2`, 6 lessons.

## Linear Equations

An equation claims that two expressions meet. Doing the same thing to both sides changes the picture but never moves the meeting point.

- **Scene:** Same step, same crossing. The lines 3x + 1 and x + 5, which cross above x = 2. Subtracting from both sides moves both lines together.
- **Controls:** $\text{number}$ from 0 to 5, $x\text{'s}$ from 0 to 3
- **Formulas:** Linear equation: $ax + b = 0 \iff x = -\frac{b}{a} \quad (a \ne 0)$
- **Skills:** Solve linear equations; Solve equations with fractions; Recognize no solution and all solutions
- **Pitfalls:** Dividing both sides by $x$ silently assumes $x \ne 0$ and loses a solution. Clearing a denominator can create a false solution. Check against excluded values.
- **Examples:** Solve $4x - 3 = 9$. · Solve $\frac{x + 1}{2} - \frac{x}{3} = 2$. · Solve $\frac{3}{x - 2} + 1 = \frac{x + 1}{x - 2}$.

## Absolute Value and Inequalities

Absolute value measures distance. That one idea turns $|x - c| < d$ into “stay close to $c$” and $|x - c| > d$ into “keep away from it”.

- **Scene:** Close or far. The V-shaped graph of the distance from c, with a horizontal level d and the inputs below it marked.
- **Controls:** $c$ from -4 to 5, $d$ from 0 to 6
- **Formulas:** Close: $|u| < d \iff -d < u < d$; Far: $|u| > d \iff u < -d \text{ or } u > d$
- **Skills:** Solve linear inequalities; Solve absolute value equations; Solve absolute value inequalities; Solve polynomial inequalities by sign
- **Pitfalls:** A chain describes one stretch. Greater than needs two. Dividing by $-1$ must flip the inequality.
- **Examples:** Solve $5 - 2x \ge 11$. · Solve $|2x - 1| \le 7$. · Solve $\frac{x + 1}{x - 3} \le 0$.

## Distance, Midpoint and Circles

Put the Pythagorean theorem on a grid and you get the distance formula. Fix one point and one distance, and you get the circle.

- **Scene:** A fixed distance draws a circle. A circle with center (h, k) and a point P on it, joined by a right triangle.
- **Controls:** $h$ from -2 to 3, $k$ from -2 to 3, $r$ from 0.5 to 4, $\theta$ from 0 to 6.28
- **Formulas:** Distance: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$; Midpoint: $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$; Circle: $(x - h)^2 + (y - k)^2 = r^2$
- **Skills:** Find distances and midpoints; Write the equation of a circle; Find center and radius by completing squares
- **Pitfalls:** The form subtracts the center, so $y + 5$ means $y - (-5)$. Walking diagonally is shorter than going around the corner.
- **Examples:** Find the distance from $(-1, 2)$ to $(5, 10)$. · Find the center and radius of $x^2 + y^2 - 6x + 2y = 6$. · Show that $A(0, 0)$, $B(4, 2)$ and $C(3, 4)$ form a right triangle.

## Slope and Lines

A line is a graph with one constant rate. Slope is that rate: how much the output changes for each step of input.

- **Scene:** One rate everywhere. A line with a slope triangle that can slide and grow, and a perpendicular line through its intercept.
- **Controls:** $m$ from -3 to 3, $b$ from -3 to 4, $\text{run}$ from 0.5 to 4
- **Formulas:** Point-slope: $y - y_1 = m(x - x_1)$; Slope-intercept: $y = mx + b$; Perpendicular: $m_1 m_2 = -1$
- **Skills:** Compute and interpret slope; Write the equation of a line; Use parallel and perpendicular slopes
- **Pitfalls:** Slope is output change over input change. A vertical line has run 0, and dividing by 0 has no meaning.
- **Examples:** Find the line through $(1, 3)$ and $(4, 9)$. · Find the line through $(2, -1)$ perpendicular to $3x - 4y = 8$. · Find the distance from the point $(5, 0)$ to the line $y = 2x$.

## Complex Numbers

No real number squares to $-1$, because the number line only has two directions. Add a second axis and multiplying by $i$ becomes a quarter turn.

- **Scene:** Multiplying by i is a quarter turn. The complex plane with an arrow z, its mirror image, and z after turning by quarter turns.
- **Controls:** $a$ from -4 to 4, $b$ from -4 to 4, $\text{turns}$ from 0 to 4
- **Formulas:** Definition: $i^2 = -1, \quad \sqrt{-p} = i\sqrt{p} \;\; (p > 0)$; Conjugate product: $(a + bi)(a - bi) = a^2 + b^2$; Powers of i: $i^1 = i,\; i^2 = -1,\; i^3 = -i,\; i^4 = 1$
- **Skills:** Add and multiply complex numbers; Divide using the conjugate; Simplify powers of i
- **Pitfalls:** The product rule for roots needs nonnegative numbers. Convert to $i$ first. The middle term is still there.
- **Examples:** Compute $(2 + i)(3 - 2i)$. · Write $\frac{5 + i}{2 - 3i}$ in the form $a + bi$. · Find real $x$ and $y$ with $(x + yi)(1 + i) = 2 + 6i$.

## Quadratic Equations

Every quadratic can be rewritten as one perfect square. That single trick produces the quadratic formula and tells you how many solutions to expect.

- **Scene:** Completing the square. Part 1: a square and a strip that wraps around it, leaving a missing corner. Part 2: the parabola x² + 2x + c and its roots.
- **Controls:** $\text{part}$ from 1 to 2, $t$ from 0 to 1, $c$ from -4 to 3
- **Formulas:** Quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$; Discriminant: $b^2 - 4ac \;\begin{cases} > 0 & \text{two real} \\ = 0 & \text{one real} \\ < 0 & \text{two complex} \end{cases}$; Completing the square: $x^2 + bx = \left(x + \tfrac{b}{2}\right)^2 - \tfrac{b^2}{4}$
- **Skills:** Solve by factoring; Complete the square; Use the quadratic formula; Read the discriminant
- **Pitfalls:** Two numbers have the square 9. The zero product rule works only with zero on the other side.
- **Examples:** Solve $x^2 + 2x - 15 = 0$. · Solve $2x^2 - 8x + 3 = 0$. · Solve $x - \sqrt{x + 2} = 4$.
