# Advanced Differentiation

Unit `calc1.u3`, 6 lessons.

## The Chain Rule

When one quantity drives a second, and the second drives a third, the rates multiply. Gears do exactly this.

- **Scene:** Linked gears. Three gears in contact. The speeds of the second and third follow from the first by multiplication.
- **Controls:** $\text{turn}$ from 0 to 1, $\tfrac{du}{dx}$ from 1 to 3, $\tfrac{dy}{du}$ from 0.6 to 2
- **Formulas:** Chain rule: $(f \circ g)' = (f' \circ g) \cdot g'$; Power version: $(u^n)' = nu^{n-1}u'$
- **Skills:** Differentiate powers of functions; Differentiate other compositions; Use the chain rule with values; Combine it with other rules
- **Pitfalls:** Do not forget the inner derivative. The inside stays as it is. Its derivative is a separate factor.
- **Examples:** Differentiate $f(x) = (x^2 + 1)^3$. · Differentiate $f(x) = e^{-x^2/2}$ and find where $f'$ is 0. · Differentiate $f(x) = \sin^2(3x)$ in two ways.

## Implicit Differentiation

A curve can have a tangent even if it is not the graph of one function. Differentiate the equation as it stands and treat y as a function of x.

- **Scene:** A tangent on a tilted ellipse. The curve x² − xy + y² = 3 with a movable point and its tangent.
- **Controls:** $\text{position}$ from 0 to 6.28
- **Formulas:** Key step: $\frac{d}{dx}f(y) = f'(y)\frac{dy}{dx}$; Circle: $x^2 + y^2 = r^2 \Rightarrow \frac{dy}{dx} = -\frac{x}{y}$
- **Skills:** Find slopes on curves; Solve for dy/dx; Find tangent lines
- **Pitfalls:** You differentiate with respect to $x$, not $y$. It is a product of two functions of $x$.
- **Examples:** Find the slope of $x^2 + y^2 = 25$ at $(3, -4)$. · Find the tangent to $x^3 + y^3 = 6xy$ at $(3, 3)$. · Find $\frac{d^2y}{dx^2}$ for $x^2 + y^2 = r^2$ on the upper half.

## Logarithmic Differentiation

Logarithms turn products into sums and powers into products. So take the logarithm first, differentiate the easy result, and multiply back.

- **Scene:** A curve and its logarithm. The curve y = x^x and the curve ln y = x ln x, each with its tangent at the same x.
- **Controls:** $x$ from 0.05 to 2.2
- **Formulas:** Logarithmic derivative: $(\ln y)' = \frac{y'}{y}$; Variable power: $(u^v)' = u^v\left(v'\ln u + v\frac{u'}{u}\right)$
- **Skills:** Differentiate variable powers; Handle long products; Choose the right rule
- **Pitfalls:** The exponent is not constant. The method helps with products, not with sums.
- **Examples:** Differentiate $f(x) = x^{\sqrt{x}}$ for $x > 0$. · Differentiate $f(x) = \frac{(x+1)^3\sqrt{x+4}}{(x+2)^2}$ and find $f'(0)$. · Which is larger, $e^\pi$ or $\pi^e$?

## Derivatives of Inverses

The inverse graph is a mirror image. Mirroring swaps rise and run, so the slope becomes its reciprocal.

- **Scene:** Mirrored slopes. A function and its inverse, mirrored in the line y = x, with slope triangles at partner points.
- **Controls:** $a$ from -1.8 to 2.2
- **Formulas:** Inverse: $(f^{-1})'(b) = \frac{1}{f'(a)}, \; b = f(a)$; Inverse trig: $(\arctan x)' = \frac{1}{1 + x^2}, \; (\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}$
- **Skills:** Find a slope of an inverse; Differentiate inverse trig functions; Combine with other rules
- **Pitfalls:** First find the $a$ with $f(a) = 3$. The rule for the sine does not carry over to its inverse.
- **Examples:** $f(x) = x^3 + x$. Find $(f^{-1})'(2)$. · Differentiate $f(x) = \arcsin\frac{x}{3}$. · A screen 6 m high hangs 2 m above eye level. From what distance $x$ is the viewing angle $\theta = \arctan\frac{8}{x} - \arctan\frac{2}{x}$ largest?

## Linear Approximation

Near the point of contact, the tangent is almost the curve. So use the line, which is easy to compute, in place of the function.

- **Scene:** The tangent as a stand-in. The curve √x, its tangent at a, and the error after a step dx.
- **Controls:** $a$ from 0.5 to 6, $dx$ from 0.1 to 4
- **Formulas:** Linearization: $L(x) = f(a) + f'(a)(x - a)$; Differential: $dy = f'(x)\,dx$
- **Skills:** Estimate values; Find linearizations; Estimate errors
- **Pitfalls:** Multiply the slope by the step $x - a$, not by $x$. The method works only near $a$. Choose a closer square.
- **Examples:** Estimate $\sqrt{16.4}$. · Estimate $\sin 31^\circ$. · The radius of a sphere is measured as 10 cm, with an error of at most 0.1 cm. Estimate the error of the volume, absolute and in percent.

## Related Rates

Two quantities are tied together by an equation. When one changes with time, the other must follow. Differentiate the equation with respect to time to find out how fast.

- **Scene:** Linked changes. Three models: a ladder sliding down a wall, a balloon filled at a constant rate, and a conical tank filled at a constant rate.
- **Controls:** $\text{model}$ from 1 to 3, $\text{time}$ from 0 to 1
- **Formulas:** Method: $\text{draw} \to \text{equation} \to \frac{d}{dt} \to \text{numbers}$; Sphere: $V = \tfrac{4}{3}\pi r^3, \; \frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$
- **Skills:** Rates in right triangles; Rates of volumes; Use similar triangles
- **Pitfalls:** If you put in the number too early, you freeze the motion. The derivative is with respect to time, so the chain rule adds a rate.
- **Examples:** Oil spreads in a circle. The radius grows at 2 m/min. How fast does the area grow when the radius is 15 m? · A balloon rises at 3 m/s from a point 40 m away from you. How fast does your viewing angle change when it is 30 m high? · Water runs out of a conical tank (radius 3 m, height 6 m, point down) at 2 m³/min. How fast does the level fall when it is 4 m deep?
