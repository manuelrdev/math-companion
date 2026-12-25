import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'sine-cosine-graphs': {
    idea: t`Let a point run around the circle and plot its height against the angle. The circle unrolls into a wave. Cosine is the same wave, a quarter turn earlier.`,
    rule: ['Period and shift', [t`$x$ is any real number, in radians.`], t`\sin(x + 2\pi) = \sin x, \quad \cos x = \sin\left(x + \tfrac{\pi}{2}\right)`],
    solve: ['Sketch one period', t`Mark 0, $\frac{\pi}{2}$, $\pi$, $\frac{3\pi}{2}$ and $2\pi$.`, t`Plot the heights: 0, 1, 0, $-1$, 0 for sine.`, t`Connect with a smooth curve, steepest at the axis.`, t`Repeat to both sides.`],
    insight: t`To prove a period, show two things: the shift changes nothing, and no smaller shift does the same. Most people forget the second.`,
    bridge: t`Read slopes from the sine curve and plot them: you get the cosine curve. Over a full period, the signed area is 0.`,
  },
  sinusoids: {
    idea: t`Four numbers shape every wave: how high, how often, how far shifted, and around which level. Each one changes just one thing in the picture.`,
    rule: ['Shape of a wave', [t`$b > 0$.`], t`y = a\sin(b(x - c)) + d, \quad \text{amplitude } |a|, \quad \text{period } \tfrac{2\pi}{b}, \quad \text{shift } c, \quad \text{level } d`],
    solve: ['Find the equation from a graph', t`Level: halfway between top and bottom.`, t`Amplitude: from the level to the top.`, t`Period: from top to top. Then $b = \frac{2\pi}{\text{period}}$.`, t`Shift: where the wave crosses the level going up.`],
    insight: t`Factor out $b$ before you read the shift: $\sin(2x - \pi) = \sin\left(2\left(x - \frac{\pi}{2}\right)\right)$. The form has to match the definition exactly.`,
    bridge: t`The chain rule brings $b$ out in front: $(\sin bx)' = b\cos bx$. A faster wave is steeper.`,
  },
  'other-graphs': {
    idea: t`Tangent is the slope of the turning radius. It climbs without limit as the radius becomes upright, then starts again from below. Secant is 1 over cosine: it is large where cosine is small.`,
    rule: ['Asymptotes', [t`$k$ is any whole number.`], t`\tan x, \sec x: \; x = \tfrac{\pi}{2} + k\pi \qquad \cot x, \csc x: \; x = k\pi`],
    solve: ['Sketch from sine and cosine', t`Draw the sine or cosine lightly.`, t`Its zeros are the asymptotes of the reciprocal.`, t`Its peaks are where the reciprocal touches.`, t`Tangent: zeros where sine is 0, period $\pi$.`],
    insight: t`Tangent repeats after $\pi$, not $2\pi$: at the opposite point, both signs change and the quotient does not. Always ask whether a smaller period is possible.`,
    bridge: t`At each asymptote, the two one-sided limits are infinite with opposite signs for $\tan x$. An integral across such a point does not exist.`,
  },
  'inverse-trig': {
    idea: t`Which angle has the sine $\frac{1}{2}$? There are endlessly many. To get a function, agree on one stretch of angles where every value appears exactly once.`,
    rule: ['Principal ranges', [t`$-1 \le x \le 1$ for arcsine and arccosine.`], t`\arcsin x \in \left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right], \quad \arccos x \in [0, \pi], \quad \arctan x \in \left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right)`],
    solve: ['Evaluate compositions', t`$\sin(\arcsin x) = x$ always works for $-1 \le x \le 1$.`, t`$\arcsin(\sin x)$ works only if $x$ is in the principal range. Otherwise find the angle there with the same sine.`, t`For mixed ones, such as $\cos(\arctan x)$, draw a right triangle.`],
    insight: t`Restricting the domain is a choice, and other choices would work. Once it is made, every formula depends on it, including the sign of a root.`,
    bridge: t`The derivative of $\arctan x$ is $\frac{1}{1 + x^2}$: an algebraic function. Read backward, a simple fraction integrates to an angle.`,
  },
};
