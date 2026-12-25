import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  antiderivatives: {
    summary: 'Now the question runs backward: the slope is given everywhere, and you look for the curve. There is a whole family of answers, all shifted copies of each other.',
    connection: [t`F'(x) = @m:field{f(x)} \;\Rightarrow\; \int f(x)\,dx = @y:curve{F(x)} + @x:shift{C}`, 'Each small dash shows the slope required at that place. Change $C$: the curve moves up or down and still fits every dash.'],
    steps: [
      [t`@m:field{F'(x) = f(x)}`, 'Only slopes are given.', { C: 0 }, ['field']],
      [t`@y:curve{F(x)}`, 'An antiderivative follows all the dashes.', { C: 0 }, ['curve', 'field']],
      [t`F(x) + @x:shift{C}`, 'Shifting does not change slopes. By the mean value theorem there are no other solutions on an interval.', { C: 1.5 }, ['curve', 'shift']],
      [t`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \quad (n \ne -1)`, 'The power rule backward: raise the exponent, divide by the new one. The gap is filled by $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$.'],
      [t`F(x_0) = y_0`, 'One known point fixes $C$. This is an initial value problem.', { C: -1 }, ['curve']],
    ],
    pitfalls: [
      [t`\int x \cdot x^2\,dx = \frac{x^2}{2} \cdot \frac{x^3}{3} + C`, t`\int x^3\,dx = \frac{x^4}{4} + C`, 'There is no product rule of this kind. Multiply out first.', 'Differentiate the wrong answer $\\frac{x^5}{6}$: you get $\\frac{5x^4}{6}$, not $x^3$.'],
      [t`\int \frac{1}{x}\,dx = \frac{x^0}{0}`, t`\int \frac{1}{x}\,dx = \ln|x| + C`, 'The power rule fails for $n = -1$.', 'Division by 0 is a warning sign.'],
    ],
    formulas: [['Powers', t`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C`], ['Others', t`\int \frac{1}{x}\,dx = \ln|x| + C, \; \int e^x\,dx = e^x + C`], ['Trig', t`\int\cos x\,dx = \sin x + C, \; \int\sin x\,dx = -\cos x + C`]],
    skills: { basic: ['Find antiderivatives', 'a field of slopes'], rewrite: ['Rewrite before integrating', 'a field of slopes'], initial: ['Solve initial value problems', 'a field of slopes'] },
  },
  'riemann-sums': {
    summary: 'To measure an area with a curved edge, fill it with thin rectangles. The thinner they are, the smaller the error.',
    connection: [t`@A:R{\sum_{i=1}^{n} f(x_i^*)\,\Delta x} \;\xrightarrow{n \to \infty}\; \int_a^b f(x)\,dx`, 'Raise $n$ from 2 to 200 and watch the error. Then compare left, right and middle rectangles.'],
    steps: [
      [t`\Delta x = \frac{b - a}{n}`, 'Cut the interval into $n$ equal pieces.', { n: 4, rule: 1 }, ['R']],
      [t`f(x_i^*)\,\Delta x`, 'One rectangle: height times width. The sample point can be the left end, the right end or the middle.', { n: 4, rule: 2 }, ['R', 'curve']],
      [t`@A:R{\sum_{i=1}^{n} f(x_i^*)\,\Delta x}`, 'The sum of all rectangles.', { n: 12, rule: 1 }, ['R']],
      [t`f \text{ rising}: \; L_n \le \text{area} \le R_n`, 'The true value is trapped, and $R_n - L_n = (f(b) - f(a))\\,\\Delta x \\to 0$.', { n: 12, rule: 2 }, ['R', 'curve']],
      [t`\sum_{i=1}^{n} i = \frac{n(n+1)}{2}, \quad \sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}`, 'With these formulas you can compute some limits exactly.', { n: 60, rule: 1 }, ['R']],
    ],
    pitfalls: [
      [t`L_n = f(x_1) + \dots + f(x_n)`, t`L_n = \left(f(x_0) + \dots + f(x_{n-1})\right)\Delta x`, 'Do not forget the width, and begin with the left end.', 'For $f = 1$ on $[0, 1]$ with $n = 4$, the wrong formula gives 4 instead of 1.'],
      [t`\text{Midpoint} = \text{average of } L_n \text{ and } R_n`, t`M_n \text{ uses heights in the middle of each piece}`, 'The average of $L_n$ and $R_n$ is the trapezoid rule, a different number.', '$x^2$ on $[0, 2]$ with $n = 1$: $M = 2$, but $\\frac{L + R}{2} = 4$.'],
    ],
    formulas: [['Riemann sum', t`\sum_{i=1}^{n} f(x_i^*)\,\Delta x`], ['Right sum', t`x_i = a + i\,\Delta x`]],
    skills: { compute: ['Compute Riemann sums', 'rectangles filling an area'], estimate: ['Judge the error', 'rectangles filling an area'], limit: ['Take the limit', 'rectangles filling an area'] },
  },
  'definite-integral': {
    summary: 'The definite integral adds up area with a sign: parts above the axis count as positive, parts below as negative.',
    connection: [t`\int_0^{b} f(x)\,dx = @A:plus{\text{above}} - @e:minus{\text{below}}`, 'Move the right end. As long as the curve is above the axis, the value grows. When the curve dips below, the value falls again.'],
    steps: [
      [t`\int_a^b f(x)\,dx = \lim_{n \to \infty}\sum_{i=1}^{n} f(x_i^*)\,\Delta x`, 'The definition: a limit of Riemann sums. It exists for every continuous function.', { b: 2 }, ['plus']],
      [t`@A:plus{+} \text{ above}, \quad @e:minus{-} \text{ below}`, 'Negative heights give negative products.', { b: 5 }, ['plus', 'minus']],
      [t`\int_a^b = \int_a^c + \int_c^b`, 'Areas side by side add up.', { b: 4 }, ['plus', 'minus']],
      [t`\int_b^a f\,dx = -\int_a^b f\,dx, \quad \int_a^a f\,dx = 0`, 'Going backward changes the sign of $\\Delta x$.'],
      [t`\int_{-a}^{a} f\,dx = 0 \text{ (odd)}, \; 2\int_0^a f\,dx \text{ (even)}`, 'Symmetry can save all the work.'],
    ],
    pitfalls: [
      [t`\int_a^b f\,dx = \text{total area}`, t`\text{total area} = \int_a^b |f|\,dx`, 'The integral lets positive and negative parts cancel.', '$\\int_0^{2\\pi}\\sin x\\,dx = 0$, although the region has area 4.'],
      [t`\int f \cdot g\,dx = \int f\,dx \cdot \int g\,dx`, t`\int (f + g)\,dx = \int f\,dx + \int g\,dx`, 'Sums split, products do not.', 'On $[0, 2]$ with $f = g = 1$: the left side is 2, the right side 4.'],
    ],
    formulas: [['Linearity', t`\int_a^b (kf + g)\,dx = k\int_a^b f\,dx + \int_a^b g\,dx`], ['Bounds', t`m \le f \le M \Rightarrow m(b-a) \le \int_a^b f\,dx \le M(b-a)`]],
    skills: { geometry: ['Use geometry', 'area with a sign'], properties: ['Use the properties', 'area with a sign'], compare: ['Compare and estimate', 'area with a sign'] },
  },
  ftc: {
    summary: 'Let the right end of an area move. The rate at which the area grows is exactly the height of the curve at that end. So adding up and finding slopes undo each other.',
    connection: [t`\frac{d}{dx}@A:area{\int_a^x f(t)\,dt} = @y:height{f(x)}`, 'Move $x$. Above: the area so far. Below: its value as a graph. The slope of the lower graph is the height of the upper one.'],
    steps: [
      [t`@A:area{A(x) = \int_a^x f(t)\,dt}`, 'The area up to a movable end is a new function.', { x: 1.5 }, ['area', 'acc']],
      [t`A(x+h) - A(x) \approx @y:height{f(x)} \cdot h`, 'The extra strip is almost a rectangle.', { x: 2 }, ['height', 'area']],
      [t`A'(x) = f(x)`, 'Divide by $h$ and let it go to 0. This is part 1 of the theorem.', { x: 2 }, ['acc', 'height']],
      [t`F' = f \Rightarrow A(x) = F(x) + C, \; A(a) = 0`, 'Any antiderivative differs from $A$ by a constant only, and that constant is $-F(a)$.', { x: 3.4 }, ['acc']],
      [t`\int_a^b f(x)\,dx = F(b) - F(a)`, 'Part 2. No limit of sums is needed any more.', { x: 4 }, ['area']],
    ],
    pitfalls: [
      [t`\frac{d}{dx}\int_0^{x^2}\cos t\,dt = \cos(x^2)`, t`\cos(x^2) \cdot 2x`, 'When the upper end is a function of $x$, the chain rule adds a factor.', 'The end $x^2$ moves with speed $2x$, so the area grows that much faster.'],
      [t`\int_{-1}^{1}\frac{1}{x^2}\,dx = \left[-\frac{1}{x}\right]_{-1}^{1} = -2`, t`\text{not allowed: } \tfrac{1}{x^2} \text{ is not continuous at } 0`, 'The theorem needs a continuous function on the whole interval.', 'A positive function cannot have a negative integral.'],
    ],
    formulas: [['Part 1', t`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`], ['Part 2', t`\int_a^b f(x)\,dx = F(b) - F(a)`], ['With chain rule', t`\frac{d}{dx}\int_a^{g(x)} f(t)\,dt = f(g(x))\,g'(x)`]],
    skills: { evaluate: ['Evaluate definite integrals', 'an area that grows'], part1: ['Differentiate an integral', 'an area that grows'], accumulate: ['Analyze accumulation functions', 'an area that grows'] },
  },
  'net-change': {
    summary: 'Integrate a rate, and you get the total change. Speed adds up to distance, flow adds up to volume.',
    connection: [t`\int_0^T @y:v{v(t)}\,dt = s(T) - s(0)`, 'Above: the velocity. Below: the car on its road. Time after the turning point counts backward, so displacement and distance traveled differ.'],
    steps: [
      [t`\int_a^b F'(t)\,dt = F(b) - F(a)`, 'The fundamental theorem, read as a statement about change.', { T: 2 }, ['v', 'plus']],
      [t`\text{displacement} = \int_a^b v(t)\,dt`, 'Forward and backward parts cancel.', { T: 5 }, ['plus', 'minus', 'car']],
      [t`\text{distance} = \int_a^b |v(t)|\,dt`, 'Everything counts as positive. Find the zeros of $v$ and split there.', { T: 5 }, ['plus', 'minus']],
      [t`\text{units: } \tfrac{\text{m}}{\text{s}} \cdot \text{s} = \text{m}`, 'The units of the integral are those of the rate times those of the variable.'],
      [t`F(b) = F(a) + \int_a^b F'(t)\,dt`, 'Final amount = initial amount + change. Do not forget the start.'],
    ],
    pitfalls: [
      [t`\text{distance} = \int_a^b v\,dt`, t`\text{distance} = \int_a^b |v|\,dt`, 'If the car turns around, the simple integral is too small.', 'Drive 5 km out and 5 km back: displacement 0, distance 10 km.'],
      [t`W(3) = \int_0^3 W'(t)\,dt`, t`W(3) = W(0) + \int_0^3 W'(t)\,dt`, 'The integral gives only the change.', 'A tank with 100 L that gains 20 L contains 120 L, not 20 L.'],
    ],
    formulas: [['Net change', t`F(b) = F(a) + \int_a^b F'(t)\,dt`], ['Distance', t`\int_a^b |v(t)|\,dt`]],
    skills: { motion: ['Displacement and distance', 'a car and its velocity'], rates: ['Integrate rates', 'a car and its velocity'], meaning: ['Interpret integrals and units', 'a car and its velocity'] },
  },
  substitution: {
    summary: 'The chain rule backward. A change of variable stretches the axis, and the heights shrink by the same factor, so the area stays the same.',
    connection: [t`\int_a^b @y:left{f(g(x))}\,@x:left{g'(x)\,dx} = \int_{g(a)}^{g(b)} @y:right{f(u)}\,@A:right{du}`, 'Each strip on the left has a partner on the right with the same area: different width, different height.'],
    steps: [
      [t`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`, 'The chain rule. Read from right to left, it is an integration rule.'],
      [t`u = g(x), \quad du = g'(x)\,dx`, 'Choose the inner function as the new variable. Its derivative must appear as a factor.', { k: 3 }, ['left', 'right']],
      [t`\int 2x\cos(x^2)\,dx = \int\cos u\,du = \sin u + C = \sin(x^2) + C`, 'Replace everything. No $x$ may remain. At the end, go back to $x$.'],
      [t`\int x\,e^{x^2}\,dx = \frac{1}{2}\int e^u\,du`, 'A missing constant factor is no problem. A missing $x$ would be.'],
      [t`x = a, b \;\to\; u = g(a), g(b)`, 'For definite integrals, change the limits too. Then you never return to $x$.', { k: 6 }, ['left', 'right']],
    ],
    pitfalls: [
      [t`\int_0^2 2xe^{x^2}\,dx = \int_0^2 e^u\,du`, t`\int_0^4 e^u\,du`, 'New variable, new limits.', '$u = x^2$ runs from 0 to 4 when $x$ runs from 0 to 2.'],
      [t`\int\cos(x^2)\,dx = \frac{\sin(x^2)}{2x} + C`, t`\text{the factor } 2x \text{ is missing}`, 'You may move only constants in front of the integral.', 'Differentiate the wrong answer with the quotient rule: an extra term appears.'],
    ],
    formulas: [['Substitution', t`\int f(g(x))g'(x)\,dx = \int f(u)\,du`], ['Linear inside', t`\int f(ax + b)\,dx = \frac{1}{a}F(ax + b) + C`]],
    skills: { linear: ['Handle linear inner functions', 'strips that keep their area'], general: ['Find the right u', 'strips that keep their area'], definite: ['Change the limits', 'strips that keep their area'] },
  },
};
