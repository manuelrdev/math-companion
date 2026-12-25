# Integration and the Fundamental Theorem

Unit `calc1.u5`, 6 lessons.

## Antiderivatives

Now the question runs backward: the slope is given everywhere, and you look for the curve. There is a whole family of answers, all shifted copies of each other.

- **Scene:** Follow the slopes. A field of short dashes with prescribed slopes, and a curve that fits them all. The curve can be shifted.
- **Controls:** $C$ from -2 to 2
- **Formulas:** Powers: $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$; Others: $\int \frac{1}{x}\,dx = \ln|x| + C, \; \int e^x\,dx = e^x + C$; Trig: $\int\cos x\,dx = \sin x + C, \; \int\sin x\,dx = -\cos x + C$
- **Skills:** Find antiderivatives; Rewrite before integrating; Solve initial value problems
- **Pitfalls:** There is no product rule of this kind. Multiply out first. The power rule fails for $n = -1$.
- **Examples:** Find $\displaystyle\int (6x^2 - 4x + 3)\,dx$. · Find $\displaystyle\int \frac{x^3 - 2\sqrt{x}}{x}\,dx$ for $x > 0$. · A car brakes from 20 m/s with constant deceleration 4 m/s². How far does it travel before it stops?

## Riemann Sums

To measure an area with a curved edge, fill it with thin rectangles. The thinner they are, the smaller the error.

- **Scene:** Riemann refiner. The area under a curve, filled with 2 to 200 rectangles. The error is shown as a number.
- **Controls:** $n$ from 2 to 200, $\text{left, middle, right}$ from 0 to 2
- **Formulas:** Riemann sum: $\sum_{i=1}^{n} f(x_i^*)\,\Delta x$; Right sum: $x_i = a + i\,\Delta x$
- **Skills:** Compute Riemann sums; Judge the error; Take the limit
- **Pitfalls:** Do not forget the width, and begin with the left end. The average of $L_n$ and $R_n$ is the trapezoid rule, a different number.
- **Examples:** Estimate the area under $f(x) = x^2$ on $[0, 4]$ with 4 left rectangles. · Estimate the area under $f(x) = x^2$ on $[0, 4]$ with 4 midpoint rectangles. Compare with the exact area $\frac{64}{3}$. · Compute $\displaystyle\int_0^3 (x^2 + 1)\,dx$ as a limit of right sums.

## The Definite Integral

The definite integral adds up area with a sign: parts above the axis count as positive, parts below as negative.

- **Scene:** Area with a sign. A wave with a movable right end. Area above the axis is violet, area below is coral.
- **Controls:** $b$ from 0.05 to 6
- **Formulas:** Linearity: $\int_a^b (kf + g)\,dx = k\int_a^b f\,dx + \int_a^b g\,dx$; Bounds: $m \le f \le M \Rightarrow m(b-a) \le \int_a^b f\,dx \le M(b-a)$
- **Skills:** Use geometry; Use the properties; Compare and estimate
- **Pitfalls:** The integral lets positive and negative parts cancel. Sums split, products do not.
- **Examples:** Find $\displaystyle\int_0^5 (3 - x)\,dx$ from a sketch. · Find $\displaystyle\int_{-3}^{3}\left(x^3 - 2 + \sqrt{9 - x^2}\right)dx$. · Show that $\displaystyle\frac{1}{2} \le \int_0^1 \frac{1}{1 + x^3}\,dx \le 1$, then improve the lower bound.

## The Fundamental Theorem

Let the right end of an area move. The rate at which the area grows is exactly the height of the curve at that end. So adding up and finding slopes undo each other.

- **Scene:** The area as a function. Upper graph: the area under a curve up to a movable end. Lower graph: the size of that area.
- **Controls:** $x$ from 0.05 to 4.6
- **Formulas:** Part 1: $\frac{d}{dx}\int_a^x f(t)\,dt = f(x)$; Part 2: $\int_a^b f(x)\,dx = F(b) - F(a)$; With chain rule: $\frac{d}{dx}\int_a^{g(x)} f(t)\,dt = f(g(x))\,g'(x)$
- **Skills:** Evaluate definite integrals; Differentiate an integral; Analyze accumulation functions
- **Pitfalls:** When the upper end is a function of $x$, the chain rule adds a factor. The theorem needs a continuous function on the whole interval.
- **Examples:** Evaluate $\displaystyle\int_1^3 (x^2 - 2x + 2)\,dx$. · Differentiate $\displaystyle G(x) = \int_x^{x^2}\sqrt{1 + t^3}\,dt$ for $x > 0$. · $A(x) = \int_0^x (t^2 - 4t + 3)\,dt$. Find its local extremes.

## Net Change

Integrate a rate, and you get the total change. Speed adds up to distance, flow adds up to volume.

- **Scene:** There and back. Upper graph: velocity over time with its area. Below: a car on a straight road.
- **Controls:** $T$ from 0.05 to 6
- **Formulas:** Net change: $F(b) = F(a) + \int_a^b F'(t)\,dt$; Distance: $\int_a^b |v(t)|\,dt$
- **Skills:** Displacement and distance; Integrate rates; Interpret integrals and units
- **Pitfalls:** If the car turns around, the simple integral is too small. The integral gives only the change.
- **Examples:** Oil leaks from a tank at $r(t) = 50 - 2t$ L/min. How much leaks out in the first 10 minutes? · A particle moves with $v(t) = t^2 - 4t + 3$ m/s for $0 \le t \le 3$. Find displacement and distance. · Water enters a tank at 8 L/min and leaves at $t + 2$ L/min. At the start it contains 10 L. When is it fullest, and when is it empty?

## Substitution

The chain rule backward. A change of variable stretches the axis, and the heights shrink by the same factor, so the area stays the same.

- **Scene:** Stretching the axis. Left: the integrand 2x·f(x²) over x. Right: f(u) over u = x². The marked strips have the same area.
- **Controls:** $\text{strip}$ from 1 to 6
- **Formulas:** Substitution: $\int f(g(x))g'(x)\,dx = \int f(u)\,du$; Linear inside: $\int f(ax + b)\,dx = \frac{1}{a}F(ax + b) + C$
- **Skills:** Handle linear inner functions; Find the right u; Change the limits
- **Pitfalls:** New variable, new limits. You may move only constants in front of the integral.
- **Examples:** Find $\displaystyle\int 3x^2(x^3 + 1)^4\,dx$. · Evaluate $\displaystyle\int_0^{\sqrt{\pi}} x\sin(x^2)\,dx$. · Find $\displaystyle\int \frac{x}{\sqrt{x + 1}}\,dx$.
