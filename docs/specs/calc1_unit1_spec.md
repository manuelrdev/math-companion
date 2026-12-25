# Limits and Continuity

Unit `calc1.u1`, 6 lessons.

## The Idea of a Limit

A limit describes where a function is heading, not where it is. You will walk toward a point from both sides and see whether the two walks agree.

- **Scene:** Two walks toward one point. A line with a hole at x = 2. One point approaches from the left and one from the right.
- **Controls:** $h$ from 0.001 to 1.8, $\text{gap}$ from 0 to 1.8
- **Formulas:** Two-sided limit: $\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L$
- **Skills:** Read a limit from nearby values; Compare one-sided limits; Separate the limit from the value
- **Pitfalls:** The limit uses only values near $a$. The function may have a different value there, or none. A missing point leaves a hole, and a hole still has a definite height.
- **Examples:** Let $f(x) = \begin{cases}x + 2 & x \ne 1\\[2pt]5 & x = 1\end{cases}$ Find $\lim_{x \to 1} f(x)$. · Find $\lim_{x \to 2} g(x)$ for $g(x) = \begin{cases}x^2 - 1 & x < 2\\[2pt]7 - 2x & x > 2\end{cases}$ · For which $c$ does $\lim_{x \to 1} h(x)$ exist, if $h(x) = \begin{cases}cx + 1 & x < 1\\[2pt]x^2 + c^2 - 1 & x > 1\end{cases}$

## Limit Laws and 0/0

Most limits need no graph. Substitute first. If you get $\frac{0}{0}$, the top and bottom share a hidden factor, and removing it reveals the answer.

- **Scene:** Two bars that vanish together. The graphs of x² − 1 and x − 1, both zero at x = 1, with bars showing their heights at x, and the graph of their ratio.
- **Controls:** $x$ from 0 to 2.6
- **Formulas:** Sum and product laws: $\lim (f \pm g) = \lim f \pm \lim g, \quad \lim (fg) = \lim f \cdot \lim g$; Quotient law: $\lim \frac{f}{g} = \frac{\lim f}{\lim g} \quad (\lim g \ne 0)$; Conjugates: $(\sqrt{u} - v)(\sqrt{u} + v) = u - v^2$
- **Skills:** Use limit laws and substitution; Resolve 0/0 by factoring; Resolve 0/0 with a conjugate; Resolve 0/0 in difference quotients
- **Pitfalls:** The form $\frac{0}{0}$ can hide any value at all. Only factors of the whole top and whole bottom cancel. Terms in a sum do not.
- **Examples:** Find $\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$. · Find $\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$. · Find $\lim_{h \to 0} \frac{\frac{1}{2 + h} - \frac{1}{2}}{h}$.

## The Squeeze Theorem

When a function is trapped between two others that meet, it has no choice but to meet them too. This gives the most important limit in trigonometric calculus.

- **Scene:** Pinching sin x / x. The curve sin x over x lies between cos x and the constant 1. All three meet at height 1 above x = 0.
- **Controls:** $x$ from 0.01 to 3
- **Formulas:** Squeeze Theorem: $g \le f \le h,\; \lim g = \lim h = L \;\Rightarrow\; \lim f = L$; Sine limit: $\lim_{x \to 0} \frac{\sin x}{x} = 1$; Cosine limit: $\lim_{x \to 0} \frac{1 - \cos x}{x} = 0$
- **Skills:** Trap a function between bounds; Use the limit of sin x / x; Combine trigonometric limits
- **Pitfalls:** The limit is 1 only when the denominator is exactly the angle. The product law needs both limits to exist, and $\sin\frac{1}{x}$ has none at 0. Bounds do the job.
- **Examples:** Find $\lim_{x \to 0} \frac{\sin 5x}{2x}$. · Find $\lim_{x \to 0} x \cos\frac{1}{x}$. · Find $\lim_{x \to 0} \frac{1 - \cos x}{x^2}$.

## Limits and Infinity

Infinity enters limits in two ways. Outputs can grow without bound near a point, and inputs can run off forever while the outputs settle down.

- **Scene:** Walls and horizons. The graph of 2x² over x² − 1 with vertical asymptotes at 1 and −1 and the horizontal asymptote y = 2.
- **Controls:** $x$ from 0 to 8.5
- **Formulas:** Powers at infinity: $\lim_{x \to \pm\infty} \frac{1}{x^n} = 0 \quad (n > 0)$; Rational functions: $\frac{ax^n + \cdots}{bx^m + \cdots} \to \begin{cases} 0 & n < m \\ \frac{a}{b} & n = m \\ \pm\infty & n > m \end{cases}$
- **Skills:** Find infinite limits and their signs; Find limits at infinity; Handle roots at infinity
- **Pitfalls:** The two sides run in opposite directions, so there is no two-sided limit, not even an infinite one. When $x \to -\infty$, pulling $x$ out of a root changes the sign.
- **Examples:** Find both one-sided limits of $\frac{x + 1}{x - 2}$ at 2. · Find $\lim_{x \to \infty} \frac{3x^2 - 5x}{4x^2 + 1}$. · Find $\lim_{x \to -\infty} \frac{\sqrt{9x^2 + 1}}{x - 2}$.

## Continuity and the IVT

A function is continuous where its limit and its value agree. Graphs can fail this in three ways, and where none happens, they cannot skip any height.

- **Scene:** Three ways to break. A curve that can be continuous, or have a removable, jump or infinite discontinuity at x = 1.
- **Controls:** $\text{type}$ from 0 to 3, $x$ from -1 to 0.99
- **Formulas:** Continuity at a: $\lim_{x \to a} f(x) = f(a)$; Intermediate Value Theorem: $f \text{ continuous on } [a,b],\; N \text{ between } f(a), f(b) \Rightarrow \exists\, c \in [a, b]: f(c) = N$
- **Skills:** Classify a discontinuity; Choose a value that makes a function continuous; Say where a function is continuous; Apply the Intermediate Value Theorem
- **Pitfalls:** Without continuity the graph can jump over zero. Having a value is only one of the three conditions.
- **Examples:** Classify the discontinuity of $f(x) = \frac{x^2 - x - 2}{x - 2}$ at $x = 2$. · Find $a$ and $b$ so that $f(x) = \begin{cases}ax + 1 & x < 1\\[2pt]4 & x = 1\\[2pt]x^2 + b & x > 1\end{cases}$ is continuous at 1. · Show that $x^3 + x = 5$ has a solution, and trap it in an interval of length $\frac{1}{2}$.

## The Precise Definition

The precise definition is a game. Someone names a tolerance $\varepsilon$ around the limit. You must answer with a distance $\delta$ that keeps the graph inside. If you can always win, the limit is proved.

- **Scene:** The epsilon–delta microscope. The line 2x + 1 near x = 1, with a horizontal band of half-width epsilon around 3 and a vertical band of half-width delta around 1.
- **Controls:** $\varepsilon$ from 0.05 to 2, $\delta$ from 0.02 to 1.6
- **Formulas:** Limit, precisely: $\forall \varepsilon > 0\; \exists \delta > 0:\; 0 < |x - a| < \delta \Rightarrow |f(x) - L| < \varepsilon$; Linear functions: $f(x) = mx + b:\quad \delta = \frac{\varepsilon}{|m|}$
- **Skills:** Find delta for a linear function; Find delta for a curve; State what the definition says
- **Pitfalls:** The order matters: $\varepsilon$ is the challenge and comes first. $\delta$ may depend on it. The left part excludes $x = a$, because the limit ignores the value there.
- **Examples:** $\lim_{x \to 1} (4x - 1) = 3$. Find the largest $\delta$ for $\varepsilon = 1$. · Prove that $\lim_{x \to 3} (5 - 2x) = -1$. · Prove that $\lim_{x \to 3} x^2 = 9$.
