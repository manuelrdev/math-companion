# The Derivative and Its Rules

Unit `calc1.u2`, 6 lessons.

## From Secant to Tangent

The slope between two points of a curve is easy. Slide the second point into the first, and the slope settles on one number: the derivative.

- **Scene:** Secant to tangent. Upper graph: a curve with a secant and a tangent. Lower graph: the slope of the tangent, plotted point by point.
- **Controls:** $a$ from -3 to 3, $h$ from 0.05 to 2.5
- **Formulas:** Derivative: $f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$; Tangent line: $y = f(a) + f'(a)(x - a)$
- **Skills:** Simplify difference quotients; Compute derivatives from the definition; Find tangent lines; Recognize a derivative in a limit
- **Pitfalls:** Replace every $x$ by the whole bracket $(x + h)$. Divide every term by $h$.
- **Examples:** Find the slope of $f(x) = x^2$ at $x = 3$ from the definition. · Differentiate $f(x) = \sqrt{x}$ from the definition. · Which tangent lines of $y = x^2$ pass through the point $(1, -3)$?

## Differentiability

Zoom in on a smooth curve and it becomes a straight line. That line is the tangent. Where zooming never straightens the curve, there is no derivative.

- **Scene:** Under the microscope. A curve near one point, magnified up to 1000 times. Choose a smooth curve, a corner, or a cusp.
- **Controls:** $\text{curve}$ from 1 to 3, $\text{zoom } 10^z$ from 0 to 3
- **Formulas:** Test at a point: $f \text{ continuous at } a, \text{ and left slope} = \text{right slope}$; Always true: $\text{differentiable} \Rightarrow \text{continuous}$
- **Skills:** Compute one-sided slopes; Choose parameters for a smooth join; Classify points without a derivative
- **Pitfalls:** Continuity is necessary, but not enough. Check first that the pieces meet. Equal slope formulas are not enough.
- **Examples:** Show that $f(x) = |x - 2|$ has no derivative at 2. · Find $a$ and $b$ so that $f(x) = \begin{cases} x^3 & x \le 1 \\ ax + b & x > 1 \end{cases}$ is differentiable. · Is $f(x) = \begin{cases} x^2\sin\frac{1}{x} & x \ne 0 \\ 0 & x = 0 \end{cases}$ differentiable at 0?

## Power and Sum Rules

For powers there is a pattern: bring the exponent down as a factor, then lower it by one. Sums and constant factors need no extra work.

- **Scene:** Slopes of powers. The curve y = x^n with a movable tangent.
- **Controls:** $n$ from 1 to 5, $a$ from -1.6 to 1.6
- **Formulas:** Power rule: $(x^n)' = nx^{n-1}$; Linearity: $(af + bg)' = af' + bg'$
- **Skills:** Differentiate polynomials; Rewrite as powers first; Find special tangents
- **Pitfalls:** Write it as a power before you use the rule. The power rule needs the variable in the base and a constant exponent.
- **Examples:** Differentiate $f(x) = 4x^3 - 5x^2 + 7x - 2$. · Differentiate $f(x) = \frac{x^2 - 6}{\sqrt{x}}$. · Find $a$ and $b$ so that $y = x^2 + ax + b$ touches the line $y = 3x$ at $x = 2$.

## Product and Quotient Rules

Think of a product as the area of a rectangle. When both sides grow, two strips are added, and that is the product rule.

- **Scene:** A growing rectangle. A rectangle with sides u and v. Both sides grow, which adds two strips and a small corner.
- **Controls:** $h$ from 0.02 to 1.2, $v'$ from 0.2 to 1.4
- **Formulas:** Product rule: $(uv)' = u'v + uv'$; Quotient rule: $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$
- **Skills:** Use the product rule; Use the quotient rule; Work from values only
- **Pitfalls:** The strips need the full lengths of the sides. The derivative of the top comes first. The order decides the sign.
- **Examples:** Differentiate $f(x) = (x^2 + 1)(3x - 2)$. · Find the tangent line of $f(x) = \frac{4x}{x^2 + 1}$ at the origin, and its horizontal tangents. · Find a rule for $(uvw)'$ and use it on $x(x+1)(x+2)$ at $x = 0$.

## Derivatives of Trig Functions

Read off the slope of the sine wave at every point and plot it. The cosine wave appears.

- **Scene:** The slope of a wave. The sine wave with a moving tangent. The slope of the tangent is plotted as a second curve.
- **Controls:** $x$ from 0 to 6.28
- **Formulas:** Basic: $(\sin x)' = \cos x, \; (\cos x)' = -\sin x$; Others: $(\tan x)' = \sec^2 x, \; (\sec x)' = \sec x\tan x$; Co-functions: $(\cot x)' = -\csc^2 x, \; (\csc x)' = -\csc x\cot x$
- **Skills:** Differentiate trig functions; Combine with product and quotient rules; Find higher derivatives
- **Pitfalls:** All functions starting with “co” get a minus sign. The formulas need radians, because the special limits do.
- **Examples:** Find the tangent to $y = \sin x$ at $x = \frac{\pi}{3}$. · Differentiate $f(x) = x^2\cos x$. · A spring moves with $s(t) = 5\cos t + 12\sin t$ (cm, seconds). Find its largest speed.

## Derivatives of Exponentials and Logs

An exponential function grows in proportion to its own size. For exactly one base, the factor is 1, and that base is e.

- **Scene:** Which base is its own slope?. The curve b^x and the curve of its slopes, for an adjustable base b.
- **Controls:** $b$ from 1.3 to 4, $x$ from -2 to 1.4
- **Formulas:** Exponentials: $(e^x)' = e^x, \quad (b^x)' = b^x\ln b$; Logarithms: $(\ln x)' = \frac{1}{x}, \quad (\log_b x)' = \frac{1}{x\ln b}$
- **Skills:** Differentiate exponentials; Differentiate logarithms; Combine with other rules
- **Pitfalls:** The variable is in the exponent, so the power rule does not apply. A constant factor inside a logarithm is only a vertical shift.
- **Examples:** Differentiate $f(x) = 3e^x - 2^x$. · Where does $f(x) = \frac{\ln x}{x}$ have a horizontal tangent? · Find the tangent with slope 1 to $y = e^x$ and the one to $y = \ln x$. How far apart are the two lines?
