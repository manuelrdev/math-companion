# Systems, Matrices and Conic Sections

Unit `algebra.u6`, 7 lessons.

## Linear and Nonlinear Systems

A solution of a system satisfies every equation at once. In the picture, it is a point that lies on every curve.

- **Scene:** Shared points. A movable line together with a second line (part 1) or a circle of radius 5 (part 2), and the points they share.
- **Controls:** $\text{part}$ from 1 to 2, $m$ from -2 to 2, $b$ from -7 to 7
- **Formulas:** Substitution: $y = g(x) \Rightarrow F(x, g(x)) = 0$; Elimination: $E_2 \to E_2 + kE_1$
- **Skills:** Solve linear systems; Solve nonlinear systems; Count the solutions; Set up a system
- **Pitfalls:** A solution of a system is a pair, not a number. A true statement does not restrict anything. A false one rules out everything.
- **Examples:** Solve $2x + y = 7$ and $x - y = 2$. · Solve $y = x^2 - 3$ and $y = 2x$. · Solve $x^2 + y^2 = 13$ and $xy = 6$.

## Gaussian Elimination

Adding a multiple of one equation to another changes the lines but not their common point. Gaussian elimination does this until the lines are easy to read.

- **Scene:** Lines turning around the solution. The lines x + 2y = 5 and 3x + y = 5. Row operations turn them around their common point (1, 2).
- **Controls:** $k$ from -5 to 2, $j$ from 0 to 1
- **Formulas:** Row operations: $R_i \leftrightarrow R_j, \quad cR_i \; (c \ne 0), \quad R_i + kR_j$
- **Skills:** Carry out a row operation; Solve by elimination; Classify solutions
- **Pitfalls:** Multiplying a row by 0 throws an equation away. The second step must use the new first row.
- **Examples:** Solve $x - y = 1$ and $2x + y = 8$ with row operations. · Solve $x + y + z = 6$, $2x - y + z = 3$ and $x + 2y - z = 2$. · For which $k$ does $x + 2y = 3$, $2x + ky = 6$ have infinitely many solutions? Describe them.

## Matrices and Determinants

A matrix moves the whole plane at once. Its columns say where the two unit arrows land, and its determinant says how areas change.

- **Scene:** What a matrix does to a square. The unit square and its image, a parallelogram spanned by the two columns of the matrix.
- **Controls:** $a$ from -3 to 3, $b$ from -3 to 3, $c$ from -3 to 3, $d$ from -3 to 3
- **Formulas:** Determinant: $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$; Inverse: $A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$; Cramer’s rule: $x_i = \frac{\det A_i}{\det A}$
- **Skills:** Multiply matrices; Compute determinants; Find an inverse; Use Cramer’s rule
- **Pitfalls:** Turning and then stretching is not the same as stretching and then turning. Subtract the second diagonal product.
- **Examples:** Compute $\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \end{pmatrix}$. · Solve $3x + y = 5$, $4x + 2y = 6$ with an inverse matrix. · Find the area of the triangle with corners $(1, 1)$, $(5, 2)$ and $(2, 5)$.

## Partial Fractions

Adding fractions hides their simple parts. Partial fractions run the addition backward, which makes many integrals easy later on.

- **Scene:** Two pieces, one curve. The pieces A/(x − 1) and B/(x + 2), their sum, and the target (x + 5)/((x − 1)(x + 2)) as a dashed curve.
- **Controls:** $A$ from -3 to 3, $B$ from -3 to 3
- **Formulas:** Distinct factors: $\frac{p(x)}{(x - r)(x - s)} = \frac{A}{x - r} + \frac{B}{x - s}$; Repeated factor: $\frac{A}{x - r} + \frac{B}{(x - r)^2}$; Quadratic factor: $\frac{Bx + C}{x^2 + px + q}$
- **Skills:** Decompose with distinct factors; Decompose with repeated factors; Decompose with quadratic factors; Set up the right form
- **Pitfalls:** A repeated factor needs every power up to its exponent. Divide first when the top is not smaller.
- **Examples:** Decompose $\frac{5x - 1}{(x - 2)(x + 1)}$. · Decompose $\frac{x^2 + 3x + 1}{x(x + 1)^2}$. · Decompose $\frac{x^3 + 2x + 1}{x^2 - 1}$.

## Parabolas

A parabola is every point that is equally far from a point (the focus) and a line (the directrix).

- **Scene:** Equal distances. A parabola with its focus, its directrix, and a moving point with its two equal distances.
- **Controls:** $p$ from 0.3 to 3, $x$ from -5 to 5
- **Formulas:** Vertical axis: $(x - h)^2 = 4p(y - k)$; Focus and directrix: $F(h, k + p), \quad y = k - p$; Horizontal axis: $(y - k)^2 = 4p(x - h)$
- **Skills:** Find focus and directrix; Write the equation of a parabola; Change to standard form
- **Pitfalls:** The coefficient is $4p$, not $p$. The axis belongs to the variable that is not squared.
- **Examples:** Find the focus and directrix of $x^2 = 12y$. · Find the vertex, focus and directrix of $y^2 - 4y - 8x + 20 = 0$. · Show that the chord through the focus of $x^2 = 4py$, parallel to the directrix, has length $4p$.

## Ellipses

Pin the two ends of a string, pull it tight with a pencil, and go around. The curve you draw is an ellipse.

- **Scene:** A string and two pins. An ellipse drawn by a string around two foci. The two parts of the string always add up to 2a.
- **Controls:** $a$ from 2.5 to 6, $c$ from 0 to 5, $\theta$ from 0 to 6.28
- **Formulas:** Ellipse: $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \; a > b$; Foci: $c^2 = a^2 - b^2$; Eccentricity: $e = \frac{c}{a} < 1$
- **Skills:** Find axes and foci; Write the equation of an ellipse; Change to standard form
- **Pitfalls:** For an ellipse $a$ is the hypotenuse, so it is the largest. The number $a$ always belongs to the longer axis. Here it is vertical.
- **Examples:** Find the vertices and foci of $\frac{x^2}{25} + \frac{y^2}{9} = 1$. · Find the ellipse with center $(1, 2)$, a focus at $(1, 5)$ and a vertex at $(1, 7)$. · A whispering room has an elliptical floor 30 m long and 18 m wide. How far apart must two people stand to hear each other’s whispers?

## Hyperbolas

Keep the difference of two distances constant instead of the sum, and the curve breaks into two branches that run toward two crossing lines.

- **Scene:** The box and its diagonals. A hyperbola with its box, its asymptotes, its foci and a moving point with two distances.
- **Controls:** $a$ from 1 to 4.5, $b$ from 0.5 to 4, $u$ from -2 to 2
- **Formulas:** Hyperbola: $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$; Foci: $c^2 = a^2 + b^2$; Asymptotes: $y = \pm\frac{b}{a}x$
- **Skills:** Find vertices, foci and asymptotes; Write the equation of a hyperbola; Recognize a conic
- **Pitfalls:** For a hyperbola $a^2$ is under the positive term. Size does not matter. That is the rule for the ellipse.
- **Examples:** Find the vertices and asymptotes of $\frac{x^2}{4} - \frac{y^2}{9} = 1$. · Find the hyperbola with foci $(0, \pm 5)$ and asymptotes $y = \pm\frac{4}{3}x$. · Two stations 200 km apart send a signal at the same time. A ship receives the one from $A(-100, 0)$ after the one from $B(100, 0)$, with a delay that means 120 km. On which curve is the ship?
