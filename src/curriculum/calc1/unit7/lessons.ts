import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'ln-as-integral': {
    summary: t`Every power of $x$ has a simple antiderivative, except $\frac{1}{x}$. So define a new function as the area under $\frac{1}{t}$. It turns out to obey every law of logarithms.`,
    connection: [t`\ln(ab) = @A:first{\ln a} + @m:slide{\ln b}`, t`The green region starts as the area from 1 to $b$. Slide it: it gets wider and lower, and its area never changes. When it starts at $a$, both regions together reach from 1 to $ab$.`],
    steps: [
      [t`\int x^n\,dx = \frac{x^{n+1}}{n+1} \quad (n \ne -1)`, t`For $n = -1$ this rule would divide by 0. Something new is needed.`, { m: 0, a: 2, b: 2.5 }, ['curve']],
      [t`@A:first{\ln x} = \int_1^x \frac{1}{t}\,dt \quad (x > 0)`, t`The area from 1 to $x$. It is 0 at $x = 1$ and negative for $x < 1$.`, { m: 0, a: 3, b: 1.2 }, ['first', 'curve']],
      [t`\frac{d}{dx}\ln x = \frac{1}{x}`, 'The fundamental theorem gives the derivative at once.', { m: 0, a: 3, b: 1.2 }, ['curve']],
      [t`@m:slide{\int_a^{ab}\frac{dt}{t}} = \int_1^b \frac{du}{u} = \ln b`, t`Substitute $t = au$. The region is $a$ times wider and $a$ times lower.`, { m: 1, a: 2, b: 2.5 }, ['slide']],
      [t`\ln(ab) = \ln a + \ln b`, 'Put the two regions next to each other.', { m: 1, a: 2, b: 2.5 }, ['first', 'slide']],
      [t`\int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C`, 'A derivative divided by its function always gives a logarithm.'],
    ],
    pitfalls: [
      [t`\int \frac{1}{x}\,dx = \ln x + C \text{ for all } x \ne 0`, t`\int \frac{1}{x}\,dx = \ln|x| + C`, t`For negative $x$, $\ln x$ does not exist, but $\frac{1}{x}$ does.`, t`$\int_{-e}^{-1}\frac{dx}{x} = \ln 1 - \ln e = -1$.`],
      [t`\int \frac{1}{x^2}\,dx = \ln(x^2) + C`, t`\int \frac{1}{x^2}\,dx = -\frac{1}{x} + C`, 'A logarithm needs the derivative of the denominator on top.', t`$(\ln x^2)' = \frac{2}{x}$, which is not $\frac{1}{x^2}$.`],
    ],
    formulas: [['The logarithm as an area', t`\ln x = \int_1^x \frac{dt}{t}`], ['Logarithmic integral', t`\int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C`], ['Tangent', t`\int \tan x\,dx = -\ln|\cos x| + C`]],
    skills: { area: ['Use ln as an area', t`area under 1/t`], integrate: ['Integrate to logarithms', t`area under 1/t`], laws: ['Explain the log laws', t`area under 1/t`] },
  },
  'exp-inverse-transcendentals': {
    summary: 'To undo a function, swap input and output. The graph flips over the diagonal, and every slope turns upside down. That one idea gives the exponential function from the logarithm.',
    connection: [t`(f^{-1})'(b) = \frac{1}{@m:tan{f'(a)}}, \quad b = f(a)`, 'Move the point. Its partner on the other curve has the two coordinates swapped. Multiply the two slopes: you always get 1.'],
    steps: [
      [t`y = f(x) \iff x = f^{-1}(y)`, t`Only a function that never repeats a value can be undone. $\ln$ always increases, so it can.`, { p: 0.6, b: 2.718 }, ['exp', 'log', 'mirror']],
      [t`\text{slope } @m:tan{m} \to \text{slope } @A:back{\tfrac{1}{m}}`, 'The flip swaps rise and run.', { p: 0.6, b: 2.718 }, ['tan', 'back']],
      [t`e^x = \text{the inverse of } \ln x, \quad \ln e = 1`, t`$e$ is the number where the area under $\frac{1}{t}$ reaches 1.`, { p: 1, b: 2.718 }, ['exp', 'log']],
      [t`(e^x)' = \frac{1}{1/e^x} = e^x`, t`The slope of $\ln$ at the height $e^x$ is $\frac{1}{e^x}$. Turn it upside down.`, { p: 0.4, b: 2.718 }, ['tan', 'P']],
      [t`b^x = e^{x\ln b} \Rightarrow (b^x)' = b^x\ln b`, 'Any other base is a stretched copy.', { p: 0.8, b: 2 }, ['exp', 'tan']],
      [t`\int e^{u}\,du = e^u + C, \quad \int b^u\,du = \frac{b^u}{\ln b} + C`, 'Read the derivative rules backward.'],
    ],
    pitfalls: [
      [t`f^{-1}(x) = \frac{1}{f(x)}`, t`f^{-1}(f(x)) = x`, 'The $-1$ here means "undo", not "one over".', t`For $f(x) = 2x$: $f^{-1}(x) = \frac{x}{2}$, but $\frac{1}{f(x)} = \frac{1}{2x}$.`],
      [t`(f^{-1})'(b) = \frac{1}{f'(b)}`, t`(f^{-1})'(b) = \frac{1}{f'(a)}, \; f(a) = b`, t`Use the slope at the partner point. First solve $f(a) = b$.`, t`$f(x) = x^3$, $b = 8$: $a = 2$, so the slope is $\frac{1}{12}$, not $\frac{1}{192}$.`],
      [t`\int e^{3x}\,dx = 3e^{3x} + C`, t`\int e^{3x}\,dx = \frac{e^{3x}}{3} + C`, 'Differentiating multiplies by 3. Integrating divides.', t`$(3e^{3x})' = 9e^{3x}$.`],
    ],
    formulas: [['Slope of an inverse', t`(f^{-1})'(b) = \frac{1}{f'(f^{-1}(b))}`], ['Any base', t`b^x = e^{x\ln b}`], ['Integrals', t`\int b^x\,dx = \frac{b^x}{\ln b} + C`]],
    skills: { inverse: ['Differentiate inverses', 'mirrored slopes'], integrate: ['Integrate exponentials', 'mirrored slopes'], reason: ['Reason about inverses', 'mirrored slopes'] },
  },
  'separable-ode': {
    summary: 'Sometimes you do not know a function, only a rule for how it changes. A slope field shows that rule as many small arrows. A solution is a curve that follows them.',
    connection: [t`@m:field{\frac{dy}{dx} = k(y - T)}, \quad @y:sol{y = T + (y_0 - T)e^{kx}}`, 'Drag the starting point up and down. The curve always follows the small marks. Then change $k$ from growth to decay.'],
    steps: [
      [t`@m:field{y' = ky}`, 'The slope depends on the height. Each mark shows the direction a solution takes there.', { k: 0.5, T: 0, y0: 1 }, ['field']],
      [t`\frac{1}{y}\,dy = k\,dx`, t`Separate: bring everything with $y$ to one side and everything with $x$ to the other.`, { k: 0.5, T: 0, y0: 1 }, ['sol', 'field']],
      [t`\ln|y| = kx + C`, 'Integrate both sides. One constant is enough.', { k: 0.5, T: 0, y0: 1 }, ['sol']],
      [t`@y:sol{y = y_0e^{kx}}`, t`Solve for $y$ and use the starting value.`, { k: 0.5, T: 0, y0: 1 }, ['sol', 'start']],
      [t`y' = k(y - T), \; k < 0`, 'Cooling: the difference from the room temperature shrinks by the same percentage in equal times.', { k: -0.7, T: 1, y0: 3.5 }, ['sol', 'level']],
      [t`y = T \Rightarrow y' = 0`, t`A constant solution. You lose it when you divide by $y - T$, so note it first.`, { k: -0.7, T: 1, y0: 1 }, ['level', 'field']],
    ],
    pitfalls: [
      [t`\ln|y| = kx + C \Rightarrow y = e^{kx} + C`, t`y = e^{kx + C} = Ae^{kx}`, 'The constant goes into the exponent and becomes a factor.', t`$y = e^x + 1$ gives $y' = e^x \ne y$.`],
      [t`y' = x + y \text{ is separable}`, t`y' = x \cdot y \text{ is separable}`, t`You need a product of a function of $x$ and a function of $y$.`, t`$x + y$ cannot be written as $g(x)h(y)$: at $(0,0)$ it is 0, so $g(0)$ or $h(0)$ would be 0, and then $0 + 1 = 0$ or $1 + 0 = 0$.`],
    ],
    formulas: [['Exponential change', t`y' = ky \Rightarrow y = y_0e^{kt}`], ['Half-life and doubling time', t`t = \frac{\ln 2}{|k|}`], ['Newton’s law of cooling', t`y = T + (y_0 - T)e^{-kt}`]],
    skills: { separate: ['Separate and integrate', 'a curve in a slope field'], model: ['Model growth and decay', 'a curve in a slope field'], field: ['Read differential equations', 'a curve in a slope field'] },
  },
  'inverse-trig-calculus': {
    summary: t`Why would an area under $\frac{1}{1 + t^2}$, with no angle in sight, give an angle? In this picture you see both at once: the area above the axis and the angle below it are the same number.`,
    connection: [t`@A:area{\int_0^x \frac{dt}{1 + t^2}} = @m:ang{\arctan x}`, t`Move $x$. The triangle below has legs 1 and $x$. Its angle and the area above always agree.`],
    steps: [
      [t`\tan\theta = \frac{@x:way{x}}{1} \Rightarrow @m:ang{\theta = \arctan x}`, t`The angle at the bottom of the triangle.`, { x: 1 }, ['ang', 'way', 'leg']],
      [t`\frac{d\theta}{dx} = \frac{1}{1 + \tan^2\theta} = \frac{1}{1 + x^2}`, t`Differentiate $\tan\theta = x$ and use $1 + \tan^2\theta = \sec^2\theta$.`, { x: 1 }, ['ang', 'curve']],
      [t`@A:area{\int_0^x \frac{dt}{1 + t^2}} = \arctan x`, 'So the accumulated area is the angle.', { x: 2 }, ['area', 'ang']],
      [t`\int \frac{dx}{a^2 + x^2} = \frac{1}{a}\arctan\frac{x}{a} + C`, t`Substitute $x = au$.`],
      [t`\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C`, t`The same idea with $\sin\theta = \frac{x}{a}$. There is no factor in front.`],
      [t`x \to \infty: \; @A:area{\text{area}} \to \frac{\pi}{2}`, 'The angle can never reach a right angle, so the endless area stays finite.', { x: 6 }, ['area', 'ang']],
    ],
    pitfalls: [
      [t`\int \frac{dx}{4 + x^2} = \arctan\frac{x}{2} + C`, t`\int \frac{dx}{4 + x^2} = \frac{1}{2}\arctan\frac{x}{2} + C`, t`The arctangent form needs the factor $\frac{1}{a}$. The arcsine form does not.`, t`At $x = 0$ the integrand is $\frac{1}{4}$, but $\left(\arctan\frac{x}{2}\right)'$ is $\frac{1}{2}$ there.`],
      [t`\int \frac{x\,dx}{1 + x^2} = \arctan x + C`, t`\int \frac{x\,dx}{1 + x^2} = \tfrac{1}{2}\ln(1 + x^2) + C`, t`With an $x$ on top, it is a logarithm.`, t`At $x = 0$ the integrand is 0, but $(\arctan x)'$ is 1.`],
    ],
    formulas: [['Arctangent form', t`\int \frac{dx}{a^2 + x^2} = \frac{1}{a}\arctan\frac{x}{a} + C`], ['Arcsine form', t`\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C`], ['Derivatives', t`(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}, \quad (\arctan x)' = \frac{1}{1 + x^2}`]],
    skills: { derive: ['Differentiate inverse trig functions', 'an area that is an angle'], integrate: ['Integrate to inverse trig functions', 'an area that is an angle'], recognize: ['Recognize the form', 'an area that is an angle'] },
  },
  'hyperbolic-functions': {
    summary: 'Cosine and sine are the coordinates of a point on a circle. Do the same on a hyperbola and you get two new functions. They are built from exponentials, and a hanging cable follows one of them.',
    connection: [t`@x:cosh{\cosh u} = \frac{e^u + e^{-u}}{2}, \quad @y:sinh{\sinh u} = \frac{e^u - e^{-u}}{2}`, t`Move $u$. The gray sector of the circle and the violet sector of the hyperbola both have area $\frac{u}{2}$.`],
    steps: [
      [t`x^2 + y^2 = 1: \; (\cos u, \sin u)`, t`On the unit circle, $u$ is twice the area of the sector.`, { u: 1.2 }, ['round', 'csec']],
      [t`x^2 - y^2 = 1: \; (@x:cosh{\cosh u}, @y:sinh{\sinh u})`, t`On the unit hyperbola, $u$ is again twice the area of the sector.`, { u: 1.2 }, ['hyper', 'hsec', 'cosh', 'sinh']],
      [t`\cosh^2 u - \sinh^2 u = 1`, 'The equation of the hyperbola. Note the minus sign.', { u: 1.6 }, ['hyper', 'cosh', 'sinh']],
      [t`(\sinh x)' = \cosh x, \quad (\cosh x)' = \sinh x`, 'Differentiate the exponentials. No sign appears.'],
      [t`\tanh x = \frac{\sinh x}{\cosh x} = \frac{e^x - e^{-x}}{e^x + e^{-x}}`, t`Its values stay between $-1$ and 1.`],
      [t`\sinh^{-1}x = \ln\left(x + \sqrt{x^2 + 1}\right)`, t`Solve $x = \sinh y$ for $e^y$: it is a quadratic equation.`],
    ],
    pitfalls: [
      [t`\cosh^2 x + \sinh^2 x = 1`, t`\cosh^2 x - \sinh^2 x = 1`, 'A hyperbola, not a circle.', t`At $x = \ln 2$: $\left(\frac{5}{4}\right)^2 - \left(\frac{3}{4}\right)^2 = 1$.`],
      [t`(\cosh x)' = -\sinh x`, t`(\cosh x)' = \sinh x`, 'The minus sign belongs to cosine only.', t`$\cosh$ grows for $x > 0$, so its slope there is positive.`],
    ],
    formulas: [['Definitions', t`\cosh x = \frac{e^x + e^{-x}}{2}, \quad \sinh x = \frac{e^x - e^{-x}}{2}`], ['Identity', t`\cosh^2 x - \sinh^2 x = 1`], ['Hanging cable', t`y = a\cosh\frac{x}{a}`]],
    skills: { values: ['Compute with sinh and cosh', 'circle and hyperbola'], calculus: ['Differentiate and integrate them', 'circle and hyperbola'], apply: ['Use identities and cables', 'circle and hyperbola'] },
  },
  'relative-growth': {
    summary: t`Which is bigger in the long run, $x^4$ or $e^x$? At $x = 5$ the power is far ahead. Zoom out and watch it lose. The ratio of the two decides the race.`,
    connection: [t`\lim_{x \to \infty}\frac{@x:power{x^p}}{@y:exp{e^x}} = 0`, 'Zoom out with the first slider. Both curves are drawn on the same scale, and the scale follows the leader. Try a larger power: the exponential needs longer, but it always wins.'],
    steps: [
      [t`\frac{f(x)}{g(x)} \to \infty, \; L, \; 0`, t`$f$ grows faster, at the same rate ($0 < L < \infty$), or slower.`, { M: 5, p: 4 }, ['power', 'exp']],
      [t`\frac{x^4}{e^x} \to \frac{4x^3}{e^x} \to \dots \to \frac{24}{e^x} \to 0`, t`L’Hôpital’s rule four times. The power runs out, but $e^x$ does not.`, { M: 14, p: 4 }, ['power', 'exp']],
      [t`\frac{\ln x}{x^p} \to \frac{1/x}{px^{p-1}} = \frac{1}{px^p} \to 0`, 'A logarithm loses against every positive power, even a tiny one.', { M: 14, p: 1 }, ['log', 'power']],
      [t`\ln x \ll x^p \ll e^x`, 'The order to remember.', { M: 8, p: 2 }, ['log', 'power', 'exp']],
      [t`f = o(g): \; \frac{f}{g} \to 0 \qquad f = O(g): \; \frac{f}{g} \le M`, t`Little-o: of smaller order. Big-O: at most of the same order, for large $x$.`],
    ],
    pitfalls: [
      [t`100x^2 \text{ grows faster than } x^2`, t`100x^2 \text{ and } x^2 \text{ grow at the same rate}`, 'A constant factor does not change the rate. The ratio is a fixed number.', t`$\frac{100x^2}{x^2} = 100$, and $0 < 100 < \infty$.`],
      [t`2^x \text{ and } 3^x \text{ grow at the same rate}`, t`\frac{2^x}{3^x} = \left(\tfrac{2}{3}\right)^x \to 0`, 'Different bases of exponentials matter. Different bases of logarithms do not.', t`$\frac{\log_2 x}{\log_3 x} = \frac{\ln 3}{\ln 2}$ is constant.`],
    ],
    formulas: [['Order of growth', t`\ln x \ll x^p \ll b^x \quad (p > 0, \; b > 1)`], ['Little-o', t`f = o(g) \iff \lim_{x \to \infty}\frac{f(x)}{g(x)} = 0`]],
    skills: { limits: ['Find limits of ratios', 'a race seen from farther and farther away'], compare: ['Compare growth', 'a race seen from farther and farther away'], notation: ['Use little-o and big-O', 'a race seen from farther and farther away'] },
  },
};
