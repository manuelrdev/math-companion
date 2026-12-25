import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'chain-rule': {
    idea: t`Three gears in a row. If the first turns twice as fast as the second, and the second three times as fast as the third, the first turns six times as fast. Linked rates multiply.`,
    rule: ['Chain rule', [t`$g$ is differentiable at $x$.`, t`$f$ is differentiable at $g(x)$.`], t`(f(g(x)))' = f'(g(x)) \cdot g'(x)`],
    solve: ['Peel from the outside', t`Name the outer function and the inner one.`, t`Differentiate the outer one and leave the inside untouched.`, t`Multiply by the derivative of the inside.`, t`Is the inside itself a composition? Repeat.`],
    insight: t`The quick proof divides by $\Delta u$, which could be 0. A careful proof avoids that division. Notice such gaps, even when the result is true.`,
  },
  implicit: {
    idea: t`On a circle, $y$ depends on $x$, but no single formula says how. You do not need one. Differentiate the equation as it stands and remember that $y$ moves when $x$ does.`,
    rule: ['Implicit differentiation', [t`The equation defines $y$ near the point as a differentiable function of $x$.`], t`\frac{d}{dx}g(y) = g'(y) \cdot y'`],
    solve: ['Find the slope of a curve', t`Differentiate both sides with respect to $x$.`, t`Each time you differentiate a $y$, write $y'$.`, t`Products like $xy$ need the product rule.`, t`Collect the $y'$ terms, factor and divide.`, t`Check that the point is on the curve.`],
    insight: t`The calculation gives a formula even for an equation with no points at all, such as $x^2 + y^2 = -1$. So the first condition is not decoration.`,
  },
  logarithmic: {
    idea: t`Percentages of a product add up: 2% more length and 3% more width give about 5% more area. The logarithm turns that remark into a method.`,
    rule: ['Logarithmic derivative', [t`$f$ is differentiable and $f(x) \ne 0$.`], t`(\ln|f(x)|)' = \frac{f'(x)}{f(x)}`],
    solve: ['Take the logarithm first', t`Use it for long products and quotients, or when $x$ is in base and exponent.`, t`Write $\ln y$ and expand completely.`, t`Differentiate both sides. The left side is $\frac{y'}{y}$.`, t`Multiply by $y$ and replace it by its formula.`],
    insight: t`For $x^x$, neither the power rule nor the exponential rule applies. Before you use a rule, compare the problem with its conditions, not with its looks.`,
  },
  'inverse-derivatives': {
    idea: t`Fold the paper along the diagonal, and a steep curve becomes a flat one. A slope of 5 turns into $\frac{1}{5}$. You only have to look at the right point.`,
    rule: ['Derivative of an inverse', [t`$f$ is one-to-one and differentiable at $a$, with $f(a) = b$.`, t`$f'(a) \ne 0$ and $f^{-1}$ is continuous at $b$.`], t`(f^{-1})'(b) = \frac{1}{f'(a)}`],
    solve: ['Differentiate an inverse', t`Find $a$ with $f(a) = b$, by trying small numbers.`, t`Compute $f'(a)$ and turn it over.`, t`For $\arctan$ and its relatives, use the table and the chain rule.`],
    insight: t`$f'(a) = 0$ is excluded for a good reason: $x^3$ has a level tangent at 0, and $\sqrt[3]{x}$ an upright one.`,
  },
  'linear-approximation': {
    idea: t`Near a point, a smooth curve and its tangent are almost the same. So replace the curve by the line. Lines are easy to calculate with, even in your head.`,
    rule: ['Linearization', [t`$f$ is differentiable at $a$.`, t`$x$ is close to $a$.`], t`f(x) \approx L(x) = f(a) + f'(a)(x - a)`],
    solve: ['Estimate a value', t`Choose the function and an easy point $a$ nearby.`, t`Compute $f(a)$ and $f'(a)$.`, t`Add slope times distance.`, t`Is the curve above or below its tangent? Then you know the direction of the error.`],
    insight: t`The error is not just small. It is small compared with $x - a$. That is exactly what being differentiable means, and no other line has this property.`,
  },
  'related-rates': {
    idea: t`A ladder slides. The foot moves out, the top moves down. Pythagoras links the two positions at every moment, so it links the two speeds as well.`,
    rule: ['Linked rates', [t`The quantities satisfy one equation at all times.`, t`Each is a differentiable function of time.`], t`\text{equation between quantities} \xrightarrow{\; d/dt \;} \text{equation between rates}`],
    solve: ['Solve a related rates problem', t`Sketch, and give a letter to everything that changes.`, t`Write what you know and what you want as rates.`, t`Find one equation between the quantities.`, t`Differentiate with respect to time.`, t`Only now put in the numbers of that moment.`],
    insight: t`Putting in the numbers too early freezes the picture, and the derivative of a frozen picture is 0. A value at one moment is not a function.`,
  },
};
