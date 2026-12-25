# Graphs and Inverse Functions

Unit `trig.u3`, 4 lessons.

## Graphs of Sine and Cosine

Unroll the circle. Plot the height of the moving point against the angle, and you get the sine wave. The cosine wave is the same shape, a quarter turn earlier.

- **Scene:** Unrolling the circle. A point on the unit circle at the left, and its height plotted against the angle on the right.
- **Controls:** $\theta$ from 0 to 6.28, $\text{sin or cos}$ from 1 to 2
- **Formulas:** Period: $\sin(x + 2\pi) = \sin x, \quad \cos(x + 2\pi) = \cos x$; Shift: $\cos x = \sin\left(x + \tfrac{\pi}{2}\right)$
- **Skills:** Read zeros, tops and bottoms; Find where the waves rise and fall; Relate sine and cosine graphs
- **Pitfalls:** The whole curve must repeat, not just one value. The top of the circle is reached after a quarter turn.
- **Examples:** Sketch one period of $y = \cos x$ with five key points. · Where in $[0, 2\pi]$ is $\sin x > \cos x$? · How many solutions does $\sin x = \frac{x}{10}$ have?

## Shaping Sinusoids

Four numbers describe every wave: how high, how fast, how far shifted, and around which level.

- **Scene:** Wave studio. A sine wave with adjustable amplitude A, speed B, shift C and middle line D.
- **Controls:** $A$ from -3 to 3, $B$ from 0.5 to 4, $C$ from -2 to 3, $D$ from -1.5 to 1.5
- **Formulas:** Amplitude and middle line: $|A| = \frac{\max - \min}{2}, \quad D = \frac{\max + \min}{2}$; Period: $\frac{2\pi}{|B|}$; Phase shift: $Bx - E = B\left(x - \tfrac{E}{B}\right)$
- **Skills:** Find amplitude and middle line; Find periods; Find phase shifts; Write the equation of a wave
- **Pitfalls:** The cycle starts where the whole inside is 0. A faster wave needs less room.
- **Examples:** Find amplitude, period and middle line of $y = 2\sin 4x - 1$. · Find the phase shift of $y = 3\cos\left(2x + \frac{\pi}{3}\right)$ and the first top to the right of 0. · The tide is highest, 5.2 m, at 3:00 and lowest, 0.8 m, at 9:12. Model the depth $d$ after $t$ hours.

## Graphs of the Other Four

The other four graphs are built from sine and cosine. Wherever a denominator is 0, there is a wall.

- **Scene:** The tangent, unrolled. An arm from the unit circle hits a vertical line at height tan θ, which is plotted against the angle.
- **Controls:** $\theta$ from 0 to 6.28
- **Formulas:** Periods: $\tan Bx: \frac{\pi}{|B|}, \quad \sec Bx: \frac{2\pi}{|B|}$; Walls: $\tan x, \sec x: \; x = \tfrac{\pi}{2} + k\pi \qquad \cot x, \csc x: \; x = k\pi$
- **Skills:** Find periods of the other graphs; Find the walls; Know shapes and ranges
- **Pitfalls:** The tangent repeats after $\pi$, so divide $\pi$ by $B$. The reciprocal of a number of size at most 1 has size at least 1.
- **Examples:** Find the period and the walls of $y = \tan 2x$. · Sketch $y = \sec x$ using $y = \cos x$. · For which $x$ in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ is $\tan x \ge \sqrt{3}$?

## Inverse Trigonometric Functions

An inverse function answers “which angle has this sine?”. There are infinitely many, so we agree on one stretch of the curve and answer only from there.

- **Scene:** Choose one stretch. The sine wave with the stretch from −π/2 to π/2 marked, and a movable horizontal level.
- **Controls:** $y$ from -1 to 1
- **Formulas:** Ranges: $\arcsin: \left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right], \; \arccos: [0, \pi], \; \arctan: \left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right)$; Undoing: $\sin(\arcsin x) = x \text{ for } |x| \le 1$
- **Skills:** Evaluate inverse functions; Evaluate compositions; Write compositions without trig
- **Pitfalls:** The inverse undoes the sine only on the chosen stretch. Inverse functions do not follow the quotient rule for tangent.
- **Examples:** Find $\arccos\left(-\frac{\sqrt{2}}{2}\right)$. · Find $\arcsin\left(\sin\frac{7\pi}{6}\right)$. · Write $\cos(2\arctan x)$ without trigonometric functions, using $\cos 2\theta = 2\cos^2\theta - 1$.
