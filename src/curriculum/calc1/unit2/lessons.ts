import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  definition: {
    summary: 'The slope between two points of a curve is easy. Slide the second point into the first, and the slope settles on one number: the derivative.',
    connection: [t`f'(a) = \lim_{@x:h{h} \to 0} \frac{@y:rise{f(a+h) - f(a)}}{@x:h{h}}`, 'Upper graph: the violet line cuts the curve in two points. Shrink $h$ and it turns into the emerald tangent. Lower graph: the slope at each $a$, plotted as a height.'],
    steps: [
      [t`\frac{@y:rise{f(a+h) - f(a)}}{@x:h{h}}`, 'Rise over run: the slope of the secant through two points.', { a: -2, h: 2 }, ['secant', 'rise', 'h']],
      [t`@x:h{h} \to 0`, 'You cannot put $h = 0$, because that gives $\\frac{0}{0}$. Take the limit instead.', { a: -2, h: 0.3 }, ['secant', 'tangent']],
      [t`f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}`, 'The slope of the tangent, and the rate at which $f$ changes at $a$.', { a: -2, h: 0.1 }, ['tangent']],
      [t`f(x) = x^2: \; \frac{(x+h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h \to 2x`, 'Expand, cancel the $h$, then let it go to 0.'],
      [t`a \mapsto @m:slope{f'(a)}`, 'Do this at every point and you get a new function. Where $f$ rises, $f\'$ is positive. Where $f$ has a level tangent, $f\'$ is 0.', { a: 2, h: 0.1 }, ['slope', 'tangent']],
    ],
    pitfalls: [
      [t`f(x + h) = f(x) + h`, t`f(x) = x^2: \; f(x+h) = (x+h)^2`, 'Replace every $x$ by the whole bracket $(x + h)$.', 'For $f(x) = x^2$, $x = 3$, $h = 1$: $16$, not $10$.'],
      [t`\frac{2xh + h^2}{h} = 2x + h^2`, t`\frac{2xh + h^2}{h} = 2x + h`, 'Divide every term by $h$.', 'With $x = 1$ and $h = 2$: $\\frac{8}{2} = 4$, and $2x + h = 4$.'],
    ],
    formulas: [['Derivative', t`f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}`], ['Tangent line', t`y = f(a) + f'(a)(x - a)`]],
    skills: { quotient: ['Simplify difference quotients', 'a secant that turns into a tangent'], limit: ['Compute derivatives from the definition', 'a secant that turns into a tangent'], tangent: ['Find tangent lines', 'a secant that turns into a tangent'], read: ['Recognize a derivative in a limit', 'a secant that turns into a tangent'] },
  },
  differentiability: {
    summary: 'Zoom in on a smooth curve and it becomes a straight line. That line is the tangent. Where zooming never straightens the curve, there is no derivative.',
    connection: [t`f'(0) \text{ exists} \iff @x:left{\text{left slope}} = @A:right{\text{right slope}}`, 'Choose a curve and zoom in up to 1000 times. The smooth one becomes a line. The corner stays a corner. The cusp only gets steeper.'],
    steps: [
      [t`@y:curve{f} \text{ smooth: zoom} \to \text{a line}`, 'At 1000 times you cannot tell the curve from its tangent. This is local linearity.', { kind: 1, z: 2 }, ['curve']],
      [t`\lim_{h \to 0^-} \frac{f(h) - f(0)}{h} \ne \lim_{h \to 0^+} \frac{f(h) - f(0)}{h}`, 'A corner: both one-sided slopes exist, but they differ.', { kind: 2, z: 2 }, ['left', 'right']],
      [t`\frac{f(h) - f(0)}{h} \to \pm\infty`, 'A cusp or a vertical tangent: the slopes grow without limit.', { kind: 3, z: 2 }, ['curve']],
      [t`f(a+h) - f(a) = \frac{f(a+h) - f(a)}{h} \cdot h \to f'(a) \cdot 0 = 0`, 'So a differentiable function is continuous. A jump rules out a derivative.'],
      [t`\text{continuous} \not\Rightarrow \text{differentiable}`, 'The converse fails. The corner is continuous.', { kind: 2, z: 0 }, ['curve']],
    ],
    pitfalls: [
      [t`f(x) = |x| \text{ is continuous at } 0 \Rightarrow f'(0) \text{ exists}`, t`\text{slopes } -1 \text{ and } 1: \; f'(0) \text{ does not exist}`, 'Continuity is necessary, but not enough.', 'Zoom in on $|x|$ at 0. It looks the same at every scale.'],
      [t`f(x) = \begin{cases} x^2 & x \le 1 \\ 2x & x > 1 \end{cases} \Rightarrow f'(1) = 2`, t`f(1) = 1, \; \lim_{x \to 1^+} f(x) = 2: \text{ no derivative}`, 'Check first that the pieces meet. Equal slope formulas are not enough.', 'The graph jumps at 1, so the right-hand quotient $\\frac{2 + 2h - 1}{h}$ goes to infinity.'],
    ],
    formulas: [['Test at a point', t`f \text{ continuous at } a, \text{ and left slope} = \text{right slope}`], ['Always true', t`\text{differentiable} \Rightarrow \text{continuous}`]],
    skills: { onesided: ['Compute one-sided slopes', 'a microscope over a curve'], fit: ['Choose parameters for a smooth join', 'a microscope over a curve'], classify: ['Classify points without a derivative', 'a microscope over a curve'] },
  },
  'power-rule': {
    summary: 'For powers there is a pattern: bring the exponent down as a factor, then lower it by one. Sums and constant factors need no extra work.',
    connection: [t`\frac{d}{dx}x^{@x:curve{n}} = @x:curve{n}\,x^{n-1}`, 'Move the point and change $n$. The number under the picture is always the slope of the emerald line.'],
    steps: [
      [t`(x+h)^n = x^n + nx^{n-1}h + h^2(\dots)`, 'Out of $n$ brackets, pick $h$ from one and $x$ from the rest: $n$ ways.', { n: 3, a: 1 }, ['curve']],
      [t`\frac{(x+h)^n - x^n}{h} = nx^{n-1} + h(\dots) \to nx^{n-1}`, 'All other terms still contain $h$ and vanish.', { n: 3, a: 1 }, ['tangent']],
      [t`(cf)' = cf', \quad (f + g)' = f' + g'`, 'Differentiate term by term. A constant alone has derivative 0.'],
      [t`\sqrt{x} = x^{1/2} \to \tfrac{1}{2}x^{-1/2}, \quad \frac{1}{x^2} = x^{-2} \to -2x^{-3}`, 'The rule works for every real exponent. Rewrite roots and fractions as powers first.'],
      [t`f'(x) = 0`, 'Solve this to find the points with a horizontal tangent.', { n: 2, a: 0 }, ['tangent']],
    ],
    pitfalls: [
      [t`\frac{d}{dx}\frac{1}{x^3} = \frac{1}{3x^2}`, t`\frac{d}{dx}x^{-3} = -3x^{-4}`, 'Write it as a power before you use the rule.', '$\\frac{1}{x^3}$ falls for $x > 0$, so its slope must be negative.'],
      [t`\frac{d}{dx}2^x = x2^{x-1}`, t`\frac{d}{dx}2^x = 2^x\ln 2`, 'The power rule needs the variable in the base and a constant exponent.', 'At $x = 0$ the wrong formula gives slope 0, but $2^x$ is rising there.'],
    ],
    formulas: [['Power rule', t`(x^n)' = nx^{n-1}`], ['Linearity', t`(af + bg)' = af' + bg'`]],
    skills: { poly: ['Differentiate polynomials', 'a power curve and its tangent'], rewrite: ['Rewrite as powers first', 'a power curve and its tangent'], horizontal: ['Find special tangents', 'a power curve and its tangent'] },
  },
  'product-quotient': {
    summary: 'Think of a product as the area of a rectangle. When both sides grow, two strips are added, and that is the product rule.',
    connection: [t`\Delta(uv) = @y:strip1{v\,\Delta u} + @m:strip2{u\,\Delta v} + @e:corner{\Delta u\,\Delta v}`, 'Shrink the change. The two strips get thin in proportion, but the coral corner disappears much faster.'],
    steps: [
      [t`@A:base{A = uv}`, 'A rectangle with sides $u$ and $v$.', { h: 1, r: 1 }, ['base']],
      [t`@y:strip1{v\,\Delta u} + @m:strip2{u\,\Delta v} + @e:corner{\Delta u\Delta v}`, 'What is added when both sides grow.', { h: 1, r: 1 }, ['strip1', 'strip2', 'corner']],
      [t`\frac{\Delta(uv)}{h} = v\frac{\Delta u}{h} + u\frac{\Delta v}{h} + \frac{\Delta u}{h}\Delta v`, 'Divide by $h$. In the last term one factor goes to 0.', { h: 0.2, r: 1 }, ['corner']],
      [t`(uv)' = u'v + uv'`, 'Differentiate one factor at a time and leave the other alone.', { h: 0.05, r: 1 }, ['strip1', 'strip2']],
      [t`\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}`, 'Put $q = \\frac{u}{v}$, so $u = qv$ and $u\' = q\'v + qv\'$. Solve for $q\'$.'],
    ],
    pitfalls: [
      [t`(uv)' = u'v'`, t`(uv)' = u'v + uv'`, 'The strips need the full lengths of the sides.', 'With $u = v = x$ the wrong rule gives 1, but $(x^2)\' = 2x$.'],
      [t`\left(\frac{u}{v}\right)' = \frac{uv' - u'v}{v^2}`, t`\frac{u'v - uv'}{v^2}`, 'The derivative of the top comes first. The order decides the sign.', 'For $\\frac{x}{1}$ the wrong order gives $-1$ instead of 1.'],
    ],
    formulas: [['Product rule', t`(uv)' = u'v + uv'`], ['Quotient rule', t`\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}`]],
    skills: { product: ['Use the product rule', 'a rectangle whose sides both grow'], quotient: ['Use the quotient rule', 'a rectangle whose sides both grow'], table: ['Work from values only', 'a rectangle whose sides both grow'] },
  },
  'trig-derivatives': {
    summary: 'Read off the slope of the sine wave at every point and plot it. The cosine wave appears.',
    connection: [t`\frac{d}{dx}@y:sin{\sin x} = @m:cos{\cos x}`, 'The emerald line touches the amber wave. Its slope is the height of the emerald point, which draws a second wave.'],
    steps: [
      [t`\frac{\sin(x+h) - \sin x}{h} = \sin x\,\frac{\cos h - 1}{h} + \cos x\,\frac{\sin h}{h}`, 'Expand with the sum formula and sort.', { x: 1 }, ['sin']],
      [t`\frac{\sin h}{h} \to 1, \quad \frac{\cos h - 1}{h} \to 0`, 'The two special limits, valid in radians.'],
      [t`(\sin x)' = @m:cos{\cos x}`, 'At the top of the wave the slope is 0, and the cosine is 0 there.', { x: 1.57 }, ['cos', 'tangent']],
      [t`(\cos x)' = -\sin x`, 'The same argument. After 0 the cosine falls, so the sign is negative.'],
      [t`(\tan x)' = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \sec^2 x`, 'Quotient rule and Pythagoras. In the same way $(\\sec x)\' = \\sec x\\tan x$.'],
    ],
    pitfalls: [
      [t`(\cos x)' = \sin x`, t`(\cos x)' = -\sin x`, 'All functions starting with “co” get a minus sign.', 'At $x = \\frac{\\pi}{2}$ the cosine falls through 0, so its slope is $-1$.'],
      [t`(\sin x)' = \cos x \text{ in degrees}`, t`\frac{d}{dx}\sin x^\circ = \frac{\pi}{180}\cos x^\circ`, 'The formulas need radians, because the special limits do.', 'In degrees the wave takes 360 units for one period, so its slopes are tiny.'],
    ],
    formulas: [['Basic', t`(\sin x)' = \cos x, \; (\cos x)' = -\sin x`], ['Others', t`(\tan x)' = \sec^2 x, \; (\sec x)' = \sec x\tan x`], ['Co-functions', t`(\cot x)' = -\csc^2 x, \; (\csc x)' = -\csc x\cot x`]],
    skills: { basic: ['Differentiate trig functions', 'one wave that draws another'], combine: ['Combine with product and quotient rules', 'one wave that draws another'], higher: ['Find higher derivatives', 'one wave that draws another'] },
  },
  'exp-log-derivatives': {
    summary: 'An exponential function grows in proportion to its own size. For exactly one base, the factor is 1, and that base is e.',
    connection: [t`\frac{d}{dx}@y:curve{b^x} = \ln b \cdot b^x`, 'Move the base. The emerald curve is the slope. It always has the same shape as the amber one, and at $b = e$ both coincide.'],
    steps: [
      [t`\frac{b^{x+h} - b^x}{h} = b^x \cdot \frac{b^h - 1}{h}`, 'The factor $b^x$ comes out of the limit.', { b: 2, x: 1 }, ['curve']],
      [t`\lim_{h \to 0}\frac{b^h - 1}{h} = \ln b`, 'This limit is the slope at $x = 0$. For $b = 2$ it is about 0.69, for $b = 3$ about 1.10.', { b: 2, x: 0 }, ['slope', 'tangent']],
      [t`b = e \approx 2.718: \; (e^x)' = e^x`, 'The base for which slope and height agree everywhere.', { b: 2.72, x: 1 }, ['curve', 'slope']],
      [t`(b^x)' = b^x\ln b`, 'For any other base the constant $\\ln b$ stays.', { b: 3.5, x: 0.5 }, ['slope']],
      [t`(\ln x)' = \frac{1}{x}, \quad (\log_b x)' = \frac{1}{x\ln b}`, 'The logarithm is the mirror image: at the point $(e^a, a)$ the slope is the reciprocal of $e^a$.'],
    ],
    pitfalls: [
      [t`(e^x)' = xe^{x-1}`, t`(e^x)' = e^x`, 'The variable is in the exponent, so the power rule does not apply.', 'At $x = 0$ the wrong formula gives 0, but $e^x$ has slope 1 there.'],
      [t`(\ln 5x)' = \frac{1}{5x}`, t`(\ln 5x)' = (\ln 5 + \ln x)' = \frac{1}{x}`, 'A constant factor inside a logarithm is only a vertical shift.', 'Shifting a graph up does not change its slopes.'],
    ],
    formulas: [['Exponentials', t`(e^x)' = e^x, \quad (b^x)' = b^x\ln b`], ['Logarithms', t`(\ln x)' = \frac{1}{x}, \quad (\log_b x)' = \frac{1}{x\ln b}`]],
    skills: { exp: ['Differentiate exponentials', 'a curve that is its own slope'], log: ['Differentiate logarithms', 'a curve that is its own slope'], combine: ['Combine with other rules', 'a curve that is its own slope'] },
  },
};
