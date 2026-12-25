# Transcendental Functions and Differential Equations

Unit `calc1.u7`, 6 lessons.

## The Logarithm as an Integral

Every power of $x$ has a simple antiderivative, except $\frac{1}{x}$. So define a new function as the area under $\frac{1}{t}$. It turns out to obey every law of logarithms.

- **Scene:** Sliding an area. The curve 1/t with a fixed region from 1 to a, and a second region that slides along the curve and keeps its area.
- **Controls:** $\text{slide}$ from 0 to 1, $a$ from 1.2 to 3, $b$ from 1.2 to 3
- **Formulas:** The logarithm as an area: $\ln x = \int_1^x \frac{dt}{t}$; Logarithmic integral: $\int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C$; Tangent: $\int \tan x\,dx = -\ln|\cos x| + C$
- **Skills:** Use ln as an area; Integrate to logarithms; Explain the log laws
- **Pitfalls:** For negative $x$, $\ln x$ does not exist, but $\frac{1}{x}$ does. A logarithm needs the derivative of the denominator on top.
- **Examples:** Find $\displaystyle\int_2^6 \frac{3}{x}\,dx$. · Find $\displaystyle\int_0^{2} \frac{x}{x^2 + 1}\,dx$. · Find $\displaystyle\int_0^{\pi/3} \tan x\,dx$.

## Exponentials and Inverse Functions

To undo a function, swap input and output. The graph flips over the diagonal, and every slope turns upside down. That one idea gives the exponential function from the logarithm.

- **Scene:** Mirrored slopes. An exponential curve and its inverse, a logarithm, mirrored in the diagonal. A point and its mirror image carry tangent lines.
- **Controls:** $a$ from -1.4 to 1.4, $\text{base}$ from 1.5 to 3.5
- **Formulas:** Slope of an inverse: $(f^{-1})'(b) = \frac{1}{f'(f^{-1}(b))}$; Any base: $b^x = e^{x\ln b}$; Integrals: $\int b^x\,dx = \frac{b^x}{\ln b} + C$
- **Skills:** Differentiate inverses; Integrate exponentials; Reason about inverses
- **Pitfalls:** The $-1$ here means "undo", not "one over". Use the slope at the partner point. First solve $f(a) = b$. Differentiating multiplies by 3. Integrating divides.
- **Examples:** $f(x) = x^3 + x$ always increases. Find $(f^{-1})'(2)$. · Find $\displaystyle\int_0^1 x e^{x^2}\,dx$. · Find $\displaystyle\int_0^2 3^{x}\,dx$ exactly.

## Separable Differential Equations

Sometimes you do not know a function, only a rule for how it changes. A slope field shows that rule as many small arrows. A solution is a curve that follows them.

- **Scene:** Following a slope field. A field of short slope marks and one solution curve through a movable starting point. The rule for the slope can be changed.
- **Controls:** $k$ from -1.2 to 0.6, $T$ from -2 to 2, $y_0$ from -3.8 to 3.8
- **Formulas:** Exponential change: $y' = ky \Rightarrow y = y_0e^{kt}$; Half-life and doubling time: $t = \frac{\ln 2}{|k|}$; Newton’s law of cooling: $y = T + (y_0 - T)e^{-kt}$
- **Skills:** Separate and integrate; Model growth and decay; Read differential equations
- **Pitfalls:** The constant goes into the exponent and becomes a factor. You need a product of a function of $x$ and a function of $y$.
- **Examples:** Solve $y' = 2y$ with $y(0) = 3$. · Solve $y' = \dfrac{x}{y}$ with $y(0) = 2$. · Coffee at 90 °C stands in a room at 20 °C. After 10 minutes it is at 55 °C. When is it at 37.5 °C?

## Integrals with Inverse Trig Functions

Why would an area under $\frac{1}{1 + t^2}$, with no angle in sight, give an angle? In this picture you see both at once: the area above the axis and the angle below it are the same number.

- **Scene:** The area is an angle. Above the axis, the area under 1/(1 + t²) from 0 to x. Below it, a right triangle with legs 1 and x, whose angle has the same size.
- **Controls:** $x$ from -2 to 6
- **Formulas:** Arctangent form: $\int \frac{dx}{a^2 + x^2} = \frac{1}{a}\arctan\frac{x}{a} + C$; Arcsine form: $\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C$; Derivatives: $(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}, \quad (\arctan x)' = \frac{1}{1 + x^2}$
- **Skills:** Differentiate inverse trig functions; Integrate to inverse trig functions; Recognize the form
- **Pitfalls:** The arctangent form needs the factor $\frac{1}{a}$. The arcsine form does not. With an $x$ on top, it is a logarithm.
- **Examples:** Find $\displaystyle\int_0^3 \frac{dx}{9 + x^2}$. · Find $\displaystyle\int \frac{dx}{\sqrt{16 - 9x^2}}$. · Find $\displaystyle\int_{-1}^{1} \frac{dx}{x^2 + 2x + 5}$.

## Hyperbolic Functions

Cosine and sine are the coordinates of a point on a circle. Do the same on a hyperbola and you get two new functions. They are built from exponentials, and a hanging cable follows one of them.

- **Scene:** Circle and hyperbola. The unit circle and the right branch of the unit hyperbola. A sector of each has the same area, controlled by one slider.
- **Controls:** $u$ from -1.4 to 1.8
- **Formulas:** Definitions: $\cosh x = \frac{e^x + e^{-x}}{2}, \quad \sinh x = \frac{e^x - e^{-x}}{2}$; Identity: $\cosh^2 x - \sinh^2 x = 1$; Hanging cable: $y = a\cosh\frac{x}{a}$
- **Skills:** Compute with sinh and cosh; Differentiate and integrate them; Use identities and cables
- **Pitfalls:** A hyperbola, not a circle. The minus sign belongs to cosine only.
- **Examples:** Find $\cosh(\ln 3)$ and $\sinh(\ln 3)$ exactly. · Find $\displaystyle\int_0^{\ln 2} \cosh^2 x \cdot \sinh x\,dx$. · A cable hangs in the shape $y = 2\cosh\frac{x}{2}$ from $x = -2$ to $x = 2$. How long is it?

## Relative Rates of Growth

Which is bigger in the long run, $x^4$ or $e^x$? At $x = 5$ the power is far ahead. Zoom out and watch it lose. The ratio of the two decides the race.

- **Scene:** A race, zoomed out. A power, an exponential and a logarithm on one scale. The window can grow until the exponential leaves the others behind.
- **Controls:** $\text{zoom out to}$ from 2 to 20, $p$ from 1 to 5
- **Formulas:** Order of growth: $\ln x \ll x^p \ll b^x \quad (p > 0, \; b > 1)$; Little-o: $f = o(g) \iff \lim_{x \to \infty}\frac{f(x)}{g(x)} = 0$
- **Skills:** Find limits of ratios; Compare growth; Use little-o and big-O
- **Pitfalls:** A constant factor does not change the rate. The ratio is a fixed number. Different bases of exponentials matter. Different bases of logarithms do not.
- **Examples:** Compare the growth of $f(x) = 3x^2 + 5x$ and $g(x) = x^2$ as $x \to \infty$. · Show that $\ln x$ grows more slowly than $\sqrt{x}$. · Order from slowest to fastest: $2^x$, $x^{10}$, $(\ln x)^3$, $x\ln x$, $x^x$.
