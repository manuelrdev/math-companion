import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'fundamental-identities': {
    idea: t`The point $(\cos\theta, \sin\theta)$ lies on the unit circle. Write that as an equation and you have the most important identity. Divide it, and you get two more.`,
    rule: ['Pythagorean identities', [t`$\theta$ is any angle for which the functions exist.`], t`\sin^2\theta + \cos^2\theta = 1, \quad 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta`],
    solve: ['Simplify an expression', t`Look for squares and replace a pair.`, t`Otherwise write everything with sine and cosine.`, t`Combine fractions.`, t`Factor, then cancel.`],
    insight: t`From $\sin^2\theta = 1 - \cos^2\theta$ you may not conclude $\sin\theta = \sqrt{1 - \cos^2\theta}$. The sign depends on the quadrant.`,
    bridge: t`$1 + \tan^2 x = \sec^2 x$ explains why the integral of $\frac{1}{1 + x^2}$ is an arctangent.`,
  },
  verifying: {
    idea: t`An identity claims that two expressions are always equal. To prove it, start with one side and walk to the other in small, safe steps.`,
    rule: ['What counts as a proof', [t`Every step is an equality that is already known.`, t`It holds wherever both sides exist.`], t`\text{left side} = \dots = \dots = \text{right side}`],
    solve: ['Verify an identity', t`Start with the more complicated side.`, t`Combine fractions, or multiply by a conjugate.`, t`Keep the goal in view. Which functions appear there?`, t`Stuck? Work on both sides separately until they meet.`],
    insight: t`Do not write down the claim and calculate until $1 = 1$. From a false claim you can also reach a true statement. The direction of the argument matters.`,
    bridge: t`Two correct answers to one integral can look different. An identity shows that they differ only by a constant.`,
  },
  'sum-difference': {
    idea: t`Turn by $\alpha$, then by $\beta$. The new height is a mixture of the old height and the old width. That is why the formula has two terms.`,
    rule: ['Sum formulas', [t`$\alpha$ and $\beta$ are any angles.`], t`\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta, \quad \cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta`],
    solve: ['Use a sum formula', t`Split the angle into two special angles, such as $75° = 45° + 30°$.`, t`Write the formula first, then the values.`, t`Watch the minus sign of the cosine.`, t`Test with $\beta = 0$: you must get the old value.`],
    insight: t`One formula is enough. Put $-\beta$ for $\beta$, or shift by $\frac{\pi}{2}$, and the others follow. Look for the one statement that contains the rest.`,
    bridge: t`The derivative of sine starts with $\sin(x + h)$. This formula separates the $x$ from the $h$.`,
  },
  'double-half': {
    idea: t`Put both angles equal in the sum formula and you get the double angle. Read backward, it trades a square for a wave of double speed.`,
    rule: ['Double angle and power reduction', [t`$x$ is any angle.`], t`\sin 2x = 2\sin x\cos x, \quad \sin^2 x = \frac{1 - \cos 2x}{2}, \quad \cos^2 x = \frac{1 + \cos 2x}{2}`],
    solve: ['Choose the right form', t`$\cos 2x$ has three forms. Take the one with the function you already have.`, t`To remove a square, use power reduction.`, t`For half angles, take the root and decide the sign from the quadrant.`],
    insight: t`Add the two formulas for $\sin^2 x$ and $\cos^2 x$: you get 1. Subtract them: you get $\cos 2x$. Such small checks catch most errors.`,
    bridge: t`$\int \sin^2 x\,dx$ has no direct rule. After power reduction it is easy: $\frac{x}{2} - \frac{\sin 2x}{4} + C$.`,
  },
  equations: {
    idea: t`A level line cuts a wave again and again. So a trig equation has either no solutions or endlessly many. You find those in one turn and then repeat them.`,
    rule: ['General solution', [t`$-1 \le c \le 1$ and $\alpha = \arcsin c$.`, t`$k$ is any whole number.`], t`\sin x = c \iff x = \alpha + 2k\pi \text{ or } x = \pi - \alpha + 2k\pi`],
    solve: ['Solve a trig equation', t`Use identities until only one function is left.`, t`Solve for that function as if it were $u$.`, t`Find all angles in one turn. Think of both sides of the circle.`, t`Add the periods. For $\sin 2x$, look through two turns before you divide.`],
    insight: t`Never divide by $\sin x$ without treating $\sin x = 0$ separately. Factoring keeps those solutions, dividing throws them away.`,
    bridge: t`$f'(x) = 0$ for $f(x) = x + 2\cos x$ becomes $\sin x = \frac{1}{2}$. All solutions in the interval are critical points.`,
  },
};
