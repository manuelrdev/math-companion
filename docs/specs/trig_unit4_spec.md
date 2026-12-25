# Identities and Equations

Unit `trig.u4`, 5 lessons.

## Fundamental Identities

An identity is an equation that is true for every allowed angle. Three facts carry all the others: the quotient, the reciprocals, and Pythagoras.

- **Scene:** Two squares, one area. A right triangle with hypotenuse 1 and squares on both legs, whose areas add to 1.
- **Controls:** $\theta$ from 5 to 85
- **Formulas:** Pythagorean: $\sin^2 x + \cos^2 x = 1, \; 1 + \tan^2 x = \sec^2 x, \; 1 + \cot^2 x = \csc^2 x$; Reciprocals: $\sec x = \frac{1}{\cos x}, \; \csc x = \frac{1}{\sin x}, \; \cot x = \frac{1}{\tan x}$
- **Skills:** Simplify trig expressions; Rewrite with one function; Use sums and products
- **Pitfalls:** A square root is never negative. Only the squares add to 1.
- **Examples:** Simplify $\cos x + \sin x\tan x$. · Write $\frac{1}{1 + \sin x}$ without a sum in the denominator. · $\sin x + \cos x = \frac{1}{5}$ with $0 < x < \pi$. Find $\sin x$ and $\cos x$.

## Verifying Identities

To prove an identity, take one side and turn it into the other, one legal step at a time. A picture can refute a claim, but it cannot prove one.

- **Scene:** Test a claim. The left side of a claimed identity, three possible right sides, and a probe that shows the gap.
- **Controls:** $\text{claim}$ from 1 to 3, $x$ from 0.2 to 6.2
- **Formulas:** Proof pattern: $L = \dots = \dots = R$; Conjugate: $(1 - \sin x)(1 + \sin x) = \cos^2 x$
- **Skills:** Refute a false identity; Choose the next step; Prove an identity
- **Pitfalls:** Working on both sides assumes what you want to prove. Divide every term, not only the ones that look alike.
- **Examples:** Prove $(1 - \cos^2 x)(1 + \cot^2 x) = 1$. · Prove $\frac{1}{1 - \sin x} + \frac{1}{1 + \sin x} = 2\sec^2 x$. · Prove $\frac{\sin x}{1 - \cos x} - \cot x = \csc x$.

## Sum and Difference Formulas

The sine of a sum is not the sum of the sines. One picture with two stacked triangles shows what it is instead.

- **Scene:** Two stacked triangles. A triangle with angle β stands on a ray at angle α. The height of its top corner is sin(α + β), made of two pieces.
- **Controls:** $\alpha$ from 5 to 60, $\beta$ from 5 to 60
- **Formulas:** Sine: $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$; Cosine: $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$; Tangent: $\tan(\alpha \pm \beta) = \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}$
- **Skills:** Find new exact values; Combine two known angles; Read the formulas backward
- **Pitfalls:** Sine is not linear. For the cosine the sign in the middle is the opposite one.
- **Examples:** Find $\cos 75^\circ$ exactly. · $\sin\alpha = \frac{3}{5}$ in quadrant II and $\cos\beta = -\frac{5}{13}$ in quadrant III. Find $\sin(\alpha + \beta)$. · Show that $\arctan\frac{1}{2} + \arctan\frac{1}{3} = \frac{\pi}{4}$.

## Double, Half and Power-Reducing

Put the same angle twice into the sum formulas and you get the double-angle formulas. Read them backward and you get half angles and lower powers.

- **Scene:** One area, computed twice. A triangle with two unit sides and the angle 2θ between them, cut in half by the horizontal axis.
- **Controls:** $\theta$ from 5 to 85
- **Formulas:** Double angle: $\sin 2x = 2\sin x\cos x, \quad \cos 2x = \cos^2 x - \sin^2 x$; Squares: $\sin^2 x = \frac{1 - \cos 2x}{2}, \quad \cos^2 x = \frac{1 + \cos 2x}{2}$; Tangent: $\tan 2x = \frac{2\tan x}{1 - \tan^2 x}$
- **Skills:** Use double-angle formulas; Use half-angle formulas; Lower powers
- **Pitfalls:** The factor $\cos\theta$ is needed. Take the sign from the half angle, not from the angle.
- **Examples:** $\cos\theta = \frac{4}{5}$ and $\theta$ is acute. Find $\sin 2\theta$ and $\cos 2\theta$. · Find $\tan 22.5^\circ$ exactly. · Write $\cos^4 x$ without powers.

## Trigonometric Equations

First find one angle, then use the circle to find its partner, then add full turns. If the inside is $kx$, the solutions are $k$ times as many.

- **Scene:** Solution finder. The wave sin(kx) with a horizontal level c. Solutions are marked on the wave and as directions on a circle.
- **Controls:** $k$ from 1 to 4, $c$ from -1 to 1
- **Formulas:** Sine: $\sin x = c: \; x = \arcsin c + 2\pi n \text{ or } \pi - \arcsin c + 2\pi n$; Cosine: $\cos x = c: \; x = \pm\arccos c + 2\pi n$; Tangent: $\tan x = c: \; x = \arctan c + \pi n$
- **Skills:** Solve basic equations; Solve equations with multiples of x; Solve by factoring; Use identities to solve
- **Pitfalls:** Dividing by $\cos x$ throws away the solutions of $\cos x = 0$. Add full turns before you divide by 2.
- **Examples:** Solve $2\cos x + 1 = 0$ on $[0, 2\pi)$. · Solve $\sin 2x = \frac{1}{2}$ on $[0, 2\pi)$. · Solve $\cos 2x + 3\sin x = 2$ on $[0, 2\pi)$.
