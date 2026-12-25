import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  definition: {
    idea: t`Zoom in on a smooth curve and it looks straight. The derivative is the slope of that straight line: the speed at one moment, not over a stretch of time.`,
    rule: ['Derivative at a point', [t`$f$ is defined on an open interval around $a$.`, t`The limit exists and is finite.`], t`f'(a) = \lim_{h \to 0}\frac{f(a + h) - f(a)}{h}`],
    solve: ['Use the definition', t`Write $f(a + h)$ and simplify it.`, t`Subtract $f(a)$. All terms without $h$ must vanish.`, t`Cancel one factor $h$. This is allowed because $h \ne 0$.`, t`Only now let $h \to 0$.`],
    insight: t`Putting in $h = 0$ at the start gives $\frac{0}{0}$, which says nothing. The definition is a limit precisely because the direct way is closed.`,
  },
  differentiability: {
    idea: t`Zoom in on a corner: it stays a corner forever. There is no single line to call the tangent. Continuous means unbroken. Differentiable means smooth as well.`,
    rule: ['Differentiable implies continuous', [t`$f'(a)$ exists.`], t`\lim_{x \to a}f(x) = f(a)`],
    solve: ['Test a point', t`Is $f$ continuous there? If not, stop: no derivative.`, t`Compute the slope from the left and from the right, with the difference quotient.`, t`Equal and finite: differentiable.`, t`For two pieces with unknown numbers, make the values equal, then the slopes.`],
    insight: t`The converse is false, and $|x|$ at 0 is enough to show it. One example destroys a general claim. Keep a few such examples ready.`,
  },
  'power-rule': {
    idea: t`Let a square with side $x$ grow a little. It gains two thin strips of length $x$, so the area changes at the rate $2x$. A cube gains three slabs of area $x^2$. The pattern continues.`,
    rule: ['Power rule', [t`$n$ is any real number.`, t`$x$ is where both sides exist.`], t`\frac{d}{dx}x^n = nx^{n-1}`],
    solve: ['Differentiate a sum', t`Rewrite roots and fractions as powers.`, t`Multiply out, or split the fraction.`, t`Go term by term: bring the exponent down, lower it by 1.`, t`Constants alone disappear, constant factors stay.`],
    insight: t`For whole numbers $n$, expand $(x + h)^n$: every term after $nx^{n-1}h$ still contains $h^2$. After dividing by $h$, they all go to 0. That is the whole proof.`,
  },
  'product-quotient': {
    idea: t`A rectangle with sides $u$ and $v$ grows on both sides. It gains a strip along each: $u'v$ and $uv'$. The tiny corner, where both changes meet, does not matter in the limit.`,
    rule: ['Product and quotient rule', [t`$u$ and $v$ are differentiable at $x$.`, t`For the quotient: $v(x) \ne 0$.`], t`(uv)' = u'v + uv', \quad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}`],
    solve: ['Differentiate a product or quotient', t`Can you simplify first? Often you need no rule.`, t`Write down $u$, $v$, $u'$ and $v'$ separately.`, t`Put them into the rule. The order matters for the quotient.`, t`Factor the result.`],
    insight: t`The proof adds and subtracts the same term, $u(x)v(x + h)$. Adding zero in a clever form is one of the most useful tricks in analysis.`,
  },
  'trig-derivatives': {
    idea: t`Walk around the unit circle at speed 1. Your velocity is at right angles to the radius. The velocity of a point at $(\cos x, \sin x)$ is therefore $(-\sin x, \cos x)$.`,
    rule: ['Sine and cosine', [t`$x$ is in radians.`], t`(\sin x)' = \cos x, \quad (\cos x)' = -\sin x`],
    solve: ['Differentiate trig functions', t`Know sine and cosine by heart.`, t`Get the others from the quotient rule, at least once.`, t`Functions that start with "co" bring a minus sign.`, t`Check a sign with the graph: where does the function rise?`],
    insight: t`Two small limits carry everything: $\frac{\sin h}{h} \to 1$ and $\frac{\cos h - 1}{h} \to 0$. A hard limit was reduced to two that are proved once.`,
  },
  'exp-log-derivatives': {
    idea: t`Money with interest grows in proportion to itself. So the slope of $b^x$ is always a fixed multiple of its height. For one special base, $e$, that multiple is 1.`,
    rule: ['Exponentials and logarithms', [t`$b > 0$ and $b \ne 1$.`, t`For the logarithm: $x > 0$.`], t`(b^x)' = b^x\ln b, \quad (\ln x)' = \frac{1}{x}`],
    solve: ['Differentiate exponentials and logs', t`Is the variable in the base or in the exponent? The rules are different.`, t`Use the log laws first: $\ln(5x^3) = \ln 5 + 3\ln x$.`, t`Base other than $e$: do not forget $\ln b$.`, t`A number such as $e^2$ or $\ln 3$ is a constant.`],
    insight: t`From $b^{x + h} = b^xb^h$ you can factor out $b^x$. What remains is one number, the slope at 0. A single law of exponents gave the whole result.`,
  },
};
