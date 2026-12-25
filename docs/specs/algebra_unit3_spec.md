# Functions, Graphs and Transformations

Unit `algebra.u3`, 7 lessons.

## What a Function Is

A function is a promise: give it an input and it returns exactly one output. A graph keeps that promise when no vertical line meets it twice.

- **Scene:** The vertical line test. A vertical line scans a curve and marks every point it meets. Part 1 is a function, part 2 is a sideways parabola.
- **Controls:** $\text{curve}$ from 1 to 2, $x$ from -3 to 5
- **Formulas:** Function notation: $y = f(x)$; Difference quotient: $\frac{f(x + h) - f(x)}{h}$
- **Skills:** Evaluate functions; Use expressions as inputs; Decide whether a relation is a function; Find inputs that give an output
- **Pitfalls:** The brackets mean “apply $f$ to”, not “multiply”. Without brackets the square applies only to the 3.
- **Examples:** Let $f(x) = x^2 - 3x$. Find $f(4)$ and $f(-1)$. · Is $y$ a function of $x$ if $x = y^2 - 1$? · Let $f(x) = 2x^2 - x$. Simplify $\frac{f(a + h) - f(a)}{h}$.

## Domain and Range

The domain is the shadow of a graph on the horizontal axis. The range is its shadow on the vertical axis.

- **Scene:** Two shadows of one graph. The curve y = √(x − h) + k with its shadow on the horizontal axis and its shadow on the vertical axis.
- **Controls:** $h$ from -4 to 4, $k$ from -3 to 4, $x$ from -4 to 8.5
- **Formulas:** Even root: $\sqrt{u}: \; u \ge 0$; Quotient: $\frac{p}{q}: \; q \ne 0$
- **Skills:** Find domains with roots; Find domains with denominators; Find a range
- **Pitfalls:** Solve the inequality. Do not guess it from the sign in front of $x$. Find the domain before simplifying.
- **Examples:** Find the domain of $f(x) = \sqrt{2x - 6}$. · Find the domain and range of $f(x) = 4 - x^2$ for $-1 \le x \le 3$. · Find the domain of $f(x) = \frac{\sqrt{x + 4}}{x^2 - x - 6}$.

## Piecewise Functions

A piecewise function uses different rules on different parts of the line. Every input belongs to exactly one rule, so first find the rule, then compute.

- **Scene:** Two rules, one border. The rule x + 2 on the left of 1 and the rule k − x from 1 on, with a probe that moves across.
- **Controls:** $k$ from 1 to 7, $x$ from -4 to 6
- **Formulas:** Absolute value: $|x| = \begin{cases}-x & x < 0\\[2pt]x & x \ge 0\end{cases}$
- **Skills:** Evaluate piecewise functions; Make the pieces meet; Build and read piecewise models; Rewrite absolute values piecewise
- **Pitfalls:** The rules are alternatives, not terms of a sum. The minus sign makes a negative input positive.
- **Examples:** Let $f(x) = \begin{cases}x^2 & x < 2\\[2pt]5 - x & x \ge 2\end{cases}$. Find $f(-1)$, $f(2)$ and $f(4)$. · Write $f(x) = |2x - 4|$ as a piecewise function. · Find $a$ and $b$ so that the pieces of $f(x) = \begin{cases}x + 3 & x < -1\\[2pt]ax + b & -1 \le x \le 2\\[2pt]x^2 - 5 & x > 2\end{cases}$ join.

## Average Rate of Change

Average rate of change is the slope of the line through two points of a graph. It is the bridge from slopes of lines to calculus.

- **Scene:** The secant line. A cubic curve with two movable points, the line through them, and its rise and run.
- **Controls:** $a$ from -3 to 4, $b$ from -3 to 4
- **Formulas:** Average rate of change: $\frac{f(b) - f(a)}{b - a}$
- **Skills:** Compute average rates of change; Simplify difference quotients; Find where a function increases; Interpret rates in context
- **Pitfalls:** Subtract in the same order above and below. You spend more time at the slower speed.
- **Examples:** Find the average rate of change of $f(x) = x^2 + 1$ from 1 to 4. · Where is $f(x) = x^3 - 3x$ increasing? Its turning points are $(-1, 2)$ and $(1, -2)$. · Simplify $\frac{f(x + h) - f(x)}{h}$ for $f(x) = \sqrt{x}$.

## Composition

Composition feeds the output of one function into another. The inner function works first, and the outer one never sees $x$ itself.

- **Scene:** Through two machines. A path from x to the graph of g, across to the line y = x, on to the graph of f, and back above x.
- **Controls:** $x$ from -2 to 4.4, $c$ from -1 to 2
- **Formulas:** Composition: $(f \circ g)(x) = f(g(x))$; Domain: $x \in D_g \text{ and } g(x) \in D_f$
- **Skills:** Evaluate compositions; Build a formula for a composition; Find the domain of a composition; Split a function into two
- **Pitfalls:** The small circle is not a multiplication dot. The input must get through $g$ first. Simplifying does not remove that condition.
- **Examples:** Let $f(x) = 3x - 1$ and $g(x) = x^2$. Find $f(g(2))$ and $g(f(2))$. · Find $f(g(x))$ for $f(x) = \frac{1}{x + 2}$ and $g(x) = \frac{3}{x}$, with its domain. · Find a function $f$ with $f(x + 1) = x^2 - 3$.

## Transformations

Four numbers move, stretch and flip any graph. Changes outside $f$ act on outputs, as you expect. Changes inside act on inputs, in the opposite way.

- **Scene:** The transformation sandbox. The gray parent curve √x and its image a√(b(x − h)) + k, with a corner that can be dragged.
- **Controls:** $a$ from -3 to 3, $b$ from -3 to 3, $h$ from -4 to 4, $k$ from -4 to 4
- **Formulas:** General form: $y = a f(b(x - h)) + k$; Even: $f(-x) = f(x)$; Odd: $f(-x) = -f(x)$
- **Skills:** Write a transformed formula; Track a point through a transformation; Describe a transformation; Test for even and odd
- **Pitfalls:** Inside changes act on the input, before $f$ does. Factor out the inside coefficient before reading the shift.
- **Examples:** Describe and sketch $y = (x - 3)^2 - 2$ from $y = x^2$. · Write the result of stretching $y = |x|$ vertically by 2, flipping it over, and moving it 1 left and 4 up. · The graph of $f$ has domain $[0, 4]$ and range $[-1, 3]$. Find both for $y = -2f(2x - 4) + 1$.

## Inverse Functions

An inverse function undoes the original: it takes the output back to the input. On the graph, inputs and outputs trade places, which is a reflection in the line $y = x$.

- **Scene:** Fold along the diagonal. The curve y = ½x² − 1 for x ≥ 0 and its mirror image in the line y = x.
- **Controls:** $a$ from 0 to 3.6, $\text{fold}$ from 0 to 1
- **Formulas:** Inverse: $f^{-1}(f(x)) = x, \quad f(f^{-1}(x)) = x$; Domain and range: $D_{f^{-1}} = R_f, \quad R_{f^{-1}} = D_f$
- **Skills:** Find an inverse formula; Evaluate an inverse; Decide whether an inverse exists; Find the domain of an inverse
- **Pitfalls:** This $-1$ is part of the name, not an exponent. The full parabola is not one-to-one. Restrict it first.
- **Examples:** Find the inverse of $f(x) = 2x - 3$. · Find the inverse of $f(x) = \frac{x + 1}{x - 2}$. · Restrict $f(x) = x^2 - 6x + 5$ so that it has an inverse containing the point $(5, 6)$, and find it.
