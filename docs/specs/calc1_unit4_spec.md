# Applications of Derivatives

Unit `calc1.u4`, 8 lessons.

## Extreme Values

On a closed interval, a continuous function always has a highest and a lowest point. They can hide in only two kinds of places: critical points and end points.

- **Scene:** Where can the extremes hide?. A curve on an interval with movable ends. The highest and lowest point on the interval are marked.
- **Controls:** $a$ from -2.8 to -0.2, $b$ from 0.2 to 2.8
- **Formulas:** Closed interval method: $\text{compare } f(a), f(b), f(c) \text{ for all critical } c$; Critical point: $f'(c) = 0 \text{ or } f'(c) \text{ undefined}$
- **Skills:** Find critical points; Find absolute extremes on an interval; Understand the theorem
- **Pitfalls:** The statement works in the other direction only. On an interval, the largest value is often at an end.
- **Examples:** Find the largest and smallest value of $f(x) = x^3 - 3x + 1$ on $[0, 3]$. · Find the extreme values of $f(x) = x^{2/3}$ on $[-1, 8]$. · Find the largest value of $f(x) = x - 2\sin x$ on $[0, 2\pi]$.

## Rolle’s and Mean Value Theorems

If you average 80 km/h on a trip, then at some moment your speedometer showed exactly 80. That is the mean value theorem.

- **Scene:** The parallel tangent. A curve with the line through its ends and a movable tangent. The two are parallel at two places.
- **Controls:** $c$ from -1.98 to 2.38
- **Formulas:** Mean value theorem: $f'(c) = \frac{f(b) - f(a)}{b - a}$; Rolle: $f(a) = f(b) \Rightarrow f'(c) = 0$
- **Skills:** Find the point c; Check the conditions; Draw conclusions from slopes
- **Pitfalls:** Check the conditions first. The midpoint is right for parabolas only.
- **Examples:** Find the $c$ of the mean value theorem for $f(x) = x^2$ on $[0, 4]$. · Show that $|\sin a - \sin b| \le |a - b|$ for all $a, b$. · Show that $x^3 + 3x - 5 = 0$ has exactly one real solution.

## First Derivative Test

The sign of the derivative tells you where a function climbs and where it falls. A change of sign marks a peak or a valley.

- **Scene:** Sign scanner. Upper graph: a function. Lower graph: its derivative. A vertical scanner line marks the same x in both.
- **Controls:** $x$ from -1.9 to 2.9
- **Formulas:** First derivative test: $+ \to -: \text{ max}, \quad - \to +: \text{ min}$
- **Skills:** Find where a function rises; Classify critical points; Read a graph of f′
- **Pitfalls:** Look at the sign of $f'$, not at its direction. The sign can change across a gap as well.
- **Examples:** Where does $f(x) = x^3 - 6x^2 + 9x$ rise and fall? · Find the local extremes of $f(x) = x^2e^{-x}$. · Prove that $\ln x \le x - 1$ for all $x > 0$.

## Concavity and Inflection

The second derivative describes the bend. Positive: the curve opens like a bowl. Negative: like a hill. Where the bend switches, you have an inflection point.

- **Scene:** Three graphs, one scanner. The graphs of f, f′ and f″ stacked on top of each other, with one vertical scanner line.
- **Controls:** $x$ from -2 to 2
- **Formulas:** Bend: $f'' > 0: \cup \quad f'' < 0: \cap$; Second derivative test: $f'(c) = 0: \; f''(c) < 0 \Rightarrow \text{max}, \; f''(c) > 0 \Rightarrow \text{min}$
- **Skills:** Find inflection points; Use the second derivative test; Relate f, f′ and f″
- **Pitfalls:** Zero alone is not enough. Think of the bowl: it holds the lowest point.
- **Examples:** Find the inflection point of $f(x) = x^3 - 3x^2 + 4$. · Classify the critical points of $f(x) = x^4 - 4x^3$. · A population follows $P(t) = \frac{100}{1 + 9e^{-t}}$. When does it grow fastest?

## L’Hôpital’s Rule

When both the top and the bottom go to 0, what matters is which one gets there faster. Compare their slopes.

- **Scene:** Two zeros under a microscope. The functions f(x) = e^(1.5x) − 1 and g(x) = sin x have a common zero at 0. Zooming in turns both into straight lines.
- **Controls:** $\\text{zoom } 10^z$ from 0 to 2, $x$ from 0.3 to 1.8
- **Formulas:** L’Hôpital: $\frac{0}{0}, \frac{\infty}{\infty}: \; \lim\frac{f}{g} = \lim\frac{f'}{g'}$; Powers: $\lim f^g = e^{\lim g\ln f}$
- **Skills:** Use the rule for 0/0; Compare growth; Rewrite other forms
- **Pitfalls:** Check the form first. Here it is $\frac{1}{1}$, so just put in the number. This is not the quotient rule.
- **Examples:** Find $\displaystyle\lim_{x \to 0}\frac{e^{2x} - 1}{\sin 5x}$. · Find $\displaystyle\lim_{x \to 0^+} \sqrt{x}\,\ln x$. · Find $\displaystyle\lim_{x \to 0} (\cos x)^{1/x^2}$.

## Curve Sketching

A handful of facts fixes the shape of a graph: zeros, asymptotes, turning points and bends. Collect them in order, then connect the dots.

- **Scene:** One family, many shapes. The curves (x² + c)/(x² + 1), with zeros, asymptote, turning point and inflection points marked.
- **Controls:** $c$ from -3 to 5
- **Formulas:** Checklist: $\text{domain} \to \text{zeros} \to \text{asymptotes} \to f' \to f''$
- **Skills:** Find single features; Match facts with a shape; Find a function from its features
- **Pitfalls:** A horizontal asymptote describes the behavior far away. Cancel first. An asymptote needs a limit of $\pm\infty$.
- **Examples:** Sketch $f(x) = x^4 - 2x^2$. · Sketch $f(x) = \frac{x^2}{x - 1}$. · Sketch $f(x) = \frac{\ln x}{x^2}$.

## Optimization

Best shape, least cost, shortest path: write the quantity as a function of one variable, then find its extreme value.

- **Scene:** The best box. A square sheet with corners cut away, the box folded from it, and the graph of its volume.
- **Controls:** $x$ from 0.1 to 5.9
- **Formulas:** Method: $\text{quantity} \to \text{condition} \to \text{one variable} \to f' = 0 \to \text{check}$
- **Skills:** Optimize shapes; Minimize cost and material; Minimize distance
- **Pitfalls:** The variables depend on each other. Reduce to one before differentiating. The critical point could be the worst choice.
- **Examples:** Two numbers have the sum 20. How large can their product be? · Find the largest rectangle under the parabola $y = 12 - x^2$ with its base on the $x$-axis. · A cable runs from a platform 3 km offshore to a station 8 km along the coast. It costs 5 per km under water and 4 per km on land. Where should it come ashore?

## Newton’s Method

You cannot solve most equations exactly. But you can guess, follow the tangent line down to the axis, and guess again from there. A few hops usually give more digits than you need.

- **Scene:** Tangent hops. A cubic curve with one root. From a movable starting guess, hops lead to the curve and along the tangent line back to the axis.
- **Controls:** $\text{hops}$ from 0 to 6, $x_0$ from -3 to 2.5
- **Formulas:** Newton’s method: $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$; Square root of a: $x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right)$
- **Skills:** Take Newton steps; Set up the iteration; Know when it fails
- **Pitfalls:** The step is height divided by slope. With the fraction upside down, you move away from the root. A level tangent never meets the axis. Choose another start.
- **Examples:** Estimate $\sqrt{2}$ with two Newton steps, starting at $x_0 = 1$. · Solve $\cos x = x$ to three decimals, starting at $x_0 = 1$. · Apply Newton’s method to $f(x) = \sqrt[3]{x}$ with any $x_0 \ne 0$. What happens?
