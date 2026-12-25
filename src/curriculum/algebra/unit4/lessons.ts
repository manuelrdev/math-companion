import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'quadratic-functions': {
    summary: 'A parabola has one highest or lowest point. Finding that vertex answers every question of the form “which choice is best?”.',
    connection: [t`@y:area{A(@x:w{x})} = @x:w{x}\left(\tfrac{P}{2} - x\right)`, 'The rectangle on the left always has the same perimeter. Its area is the height of the amber point. The best shape sits at the vertex.'],
    steps: [
      [t`f(x) = ax^2 + bx + c`, 'The sign of $a$ decides whether the parabola opens upward or downward.', { x: 1.5, P: 12 }, ['area']],
      [t`f(x) = a(x - @x{h})^2 + @y{k}`, 'Complete the square and the vertex $(h, k)$ appears. The square is 0 at $x = h$ and grows on both sides.', { x: 3, P: 12 }, ['top']],
      [t`@m:top{h = -\frac{b}{2a}}, \quad k = f(h)`, 'The same result as a shortcut. The axis of symmetry runs halfway between the two zeros.', { x: 3, P: 12 }, ['top']],
      [t`@y:area{A} = 6@x:w{x} - @x:w{x}^2`, 'For a perimeter of 12 the sides are $x$ and $6 - x$. Write the quantity you want to optimize with one variable.', { x: 1.5, P: 12 }, ['w', 'box', 'area']],
      [t`x = -\frac{6}{2(-1)} = 3, \quad A = @m:top{9}`, 'The best rectangle is the square.', { x: 3, P: 12 }, ['box', 'top']],
    ],
    pitfalls: [
      [t`f(x) = (x + 4)^2 - 1: \text{ vertex } (4, -1)`, t`\text{vertex } (-4, -1)`, 'The form subtracts $h$, so $x + 4 = x - (-4)$.', 'The square is 0 where $x + 4 = 0$.'],
      [t`\text{“largest area?” Answer: } x = 3`, t`x = 3 \text{ gives the area } A(3) = 9`, 'Check whether the question asks for the input or the output.', 'A width of 3 m is not an area of 9 m².'],
    ],
    formulas: [['Vertex form', t`f(x) = a(x - h)^2 + k`], ['Vertex', t`h = -\frac{b}{2a}, \; k = f(h)`]],
    skills: { vertex: ['Find the vertex', 'the turning point of a parabola'], form: ['Change to vertex form', 'the turning point of a parabola'], optimize: ['Optimize with a quadratic', 'a rectangle with fixed perimeter'], build: ['Build a quadratic from data', 'a parabola through given points'] },
  },
  'end-behavior': {
    summary: 'Far out, only the leading term matters. Close in, each zero decides for itself whether the graph crosses the axis or bounces off.',
    connection: [t`f(x) = @y:lead{a}(x - @x:r1{r_1})(x - @x:r2{r_2})(x - @x:r3{r_3})`, 'Drag two cyan zeros together. When they merge, the crossing turns into a bounce.'],
    steps: [
      [t`@y:lead{a}x^3 + \ldots`, 'For large $|x|$ the leading term outgrows all the others. Odd degree: the ends point in opposite directions. Even degree: in the same direction.', { a: 0.5, r1: -2, r2: 1, r3: 3 }, ['lead', 'curve']],
      [t`@y:lead{a} < 0`, 'A negative leading coefficient flips the picture over.', { a: -0.5, r1: -2, r2: 1, r3: 3 }, ['curve']],
      [t`(x - @x:r2{r}): \text{ cross}`, 'At a simple zero one factor changes sign, so the graph passes through the axis.', { a: 0.5, r1: -2, r2: 1, r3: 3 }, ['r1', 'r2', 'r3']],
      [t`(x - @x:r2{r})^2: \text{ bounce}`, 'A square does not change sign. The graph touches the axis and turns back.', { a: 0.5, r1: -2, r2: 2, r3: 2 }, ['r2', 'r3']],
      [t`(x - @x:r2{r})^3: \text{ flatten and cross}`, 'Three equal zeros: the sign changes again, but the graph lies flat as it passes.', { a: 0.5, r1: 1, r2: 1, r3: 1 }, ['r1', 'r2', 'r3']],
    ],
    pitfalls: [
      [t`(x - 2)^2(x + 1): \text{ degree } 2`, t`\text{degree } 2 + 1 = 3`, 'Add the multiplicities to get the degree.', 'Expanded, it starts with $x^3$.'],
      [t`f(x) = -x^4 + 9x^3: \text{ rises, since } 9 > 1`, t`f(x) \to -\infty \text{ on both sides}`, 'The highest power wins in the end, however small its coefficient.', 'At $x = 100$: $-10^8 + 9 \\cdot 10^6 < 0$.'],
    ],
    formulas: [['Even multiplicity', t`\text{touches the axis}`], ['Odd multiplicity', t`\text{crosses the axis}`], ['Turning points', t`\text{at most } n - 1`]],
    skills: { ends: ['Read end behavior', 'the arms of a graph far out'], multiplicity: ['Use multiplicity', 'zeros that merge on the axis'], build: ['Build a polynomial from its zeros', 'zeros that merge on the axis'], signs: ['Solve polynomial inequalities', 'a graph above or below the axis'] },
  },
  division: {
    summary: 'Dividing polynomials works like dividing whole numbers: a quotient and a remainder. Dividing by $x - c$ even tells you the value $f(c)$ for free.',
    connection: [t`f(x) = (x - @x:c{c})\,@A:q{q(x)} + @y:r{r}, \qquad @y:r{r = f(c)}`, 'Move $c$. The amber height is the remainder. Where it vanishes, $x - c$ divides $f$ exactly.'],
    steps: [
      [t`f(x) = d(x) \cdot q(x) + r(x)`, 'As with $17 = 5 \\cdot 3 + 2$. The remainder must have a smaller degree than the divisor.', { c: 2 }, ['curve']],
      [t`\begin{array}{r|rrrr} 2 & 1 & -3 & -1 & 3 \\ & & 2 & -2 & -6 \\ \hline & 1 & -1 & -3 & @y{-3} \end{array}`, 'Synthetic division by $x - 2$: bring down, multiply by 2, add, repeat.', { c: 2 }, ['r', 'c']],
      [t`@A:q{x^2 - x - 3}, \quad @y:r{r = -3}`, 'The bottom row holds the coefficients of the quotient, and then the remainder.', { c: 2 }, ['q', 'r']],
      [t`f(@x:c{c}) = (c - c)\,q(c) + r = @y:r{r}`, 'Remainder theorem: at $x = c$ the first part is 0.', { c: 2 }, ['c', 'r']],
      [t`f(@x:c{c}) = 0 \iff (x - c) \text{ is a factor}`, 'Factor theorem: the remainder is 0 exactly at the zeros.', { c: 3 }, ['c']],
    ],
    pitfalls: [
      [t`x^3 - 8: \; 1, \; -8`, t`x^3 - 8: \; 1, \; 0, \; 0, \; -8`, 'Write a 0 for every missing power.', 'Without the zeros the columns stand for the wrong powers.'],
      [t`\text{divide by } x + 3: \text{ use } 3`, t`x + 3 = x - (-3): \text{ use } -3`, 'Synthetic division uses the zero of the divisor.', '$x + 3$ is zero at $-3$.'],
    ],
    formulas: [['Division algorithm', t`f(x) = d(x)q(x) + r(x)`], ['Remainder theorem', t`f(c) = r`], ['Factor theorem', t`f(c) = 0 \iff (x - c) \mid f(x)`]],
    skills: { quotient: ['Divide polynomials', 'a graph and its quotient'], remainder: ['Use the remainder theorem', 'the height of a graph at c'], factor: ['Use the factor theorem', 'the height of a graph at c'] },
  },
  'rational-zeros': {
    summary: 'A polynomial with whole-number coefficients has only a short list of possible rational zeros. Test them, divide, and repeat.',
    connection: [t`@x:cand{\frac{p}{q}}: \; p \mid 3, \; q \mid 2`, 'Every cyan mark is a candidate for $2x^3 - 3x^2 - 8x - 3$. The probe visits each one. Only three of them hit the axis.'],
    steps: [
      [t`f(x) = 2x^3 - 3x^2 - 8x - 3`, 'If $\\frac{p}{q}$ in lowest terms is a zero, $p$ divides the last coefficient and $q$ divides the first.', { i: 1 }, ['curve']],
      [t`\pm 1, \pm 3, \pm \tfrac{1}{2}, \pm \tfrac{3}{2}`, 'Eight candidates instead of infinitely many numbers.', { i: 1 }, ['cand']],
      [t`f(3) = 54 - 27 - 24 - 3 = @m:probe{0}`, 'Test them until one works.', { i: 8 }, ['probe']],
      [t`f(x) = (x - 3)(2x^2 + 3x + 1)`, 'Divide by the factor you found. The problem gets one degree smaller.', { i: 8 }],
      [t`= (x - 3)(2x + 1)(x + 1)`, 'A quadratic is left, and you can always finish that. The zeros are $3$, $-\\frac{1}{2}$ and $-1$.', { i: 4 }, ['zero']],
    ],
    pitfalls: [
      [t`\text{every candidate is a zero}`, t`\text{every rational zero is a candidate}`, 'The theorem gives a list to test, not a list of answers.', '$x^2 - 2$ has the candidates $\\pm 1, \\pm 2$, and none of them works.'],
      [t`2x^3 - \ldots - 3: \; \tfrac{2}{3}`, t`\tfrac{p}{q} = \tfrac{\text{divisor of } -3}{\text{divisor of } 2}`, 'The last coefficient goes on top, the first below.', 'For $2x - 3$ the zero is $\\frac{3}{2}$.'],
    ],
    formulas: [['Rational zeros', t`\frac{p}{q}: \; p \mid a_0, \; q \mid a_n`]],
    skills: { list: ['List the candidates', 'marks on the axis to test'], solve: ['Find all zeros', 'marks on the axis to test'], factor: ['Factor completely', 'marks on the axis to test'] },
  },
  'complex-zeros': {
    summary: 'When a parabola lifts off the axis, its zeros do not vanish. They leave the real line as a mirrored pair.',
    connection: [t`(x - @x:a{a})^2 + @y:k{k} = 0 \iff x = @m:zero{a \pm \sqrt{k}\, i}`, 'Raise the amber parabola. The emerald zeros run together, meet, and then move apart up and down in the complex plane.'],
    steps: [
      [t`k < 0: \; x = @m:zero{a \pm \sqrt{-k}}`, 'Two real zeros, on the horizontal axis.', { a: 1, k: -4 }, ['zero', 'curve']],
      [t`k = 0: \; x = @m:zero{a} \text{ twice}`, 'They meet at the vertex: one zero of multiplicity 2.', { a: 1, k: 0 }, ['zero']],
      [t`k > 0: \; x = @m:zero{a \pm \sqrt{k}\, i}`, 'Now read the plane as the complex plane. The zeros are conjugates, mirrored in the real axis.', { a: 1, k: 4 }, ['zero']],
      [t`f(\bar z) = \overline{f(z)}`, 'This holds for all real coefficients. So if $z$ is a zero, $\\bar z$ is one too.', { a: 1, k: 4 }, ['zero']],
      [t`\deg f = n \Rightarrow n \text{ zeros}`, 'Counted with multiplicity and including complex ones, a polynomial of degree $n$ always has exactly $n$ zeros.', { a: 1, k: 1 }],
    ],
    pitfalls: [
      [t`x^2 + 9 = (x + 3)(x - 3)`, t`x^2 + 9 = (x + 3i)(x - 3i)`, 'A sum of squares needs complex factors.', '$(x + 3)(x - 3) = x^2 - 9$.'],
      [t`\text{zeros } 2 \text{ and } i \Rightarrow \text{degree } 2`, t`\text{zeros } 2, i, -i \Rightarrow \text{degree} \ge 3`, 'With real coefficients, $-i$ comes along.', '$(x - 2)(x - i)$ has a coefficient that is not real.'],
    ],
    formulas: [['Conjugate pair', t`(x - (a + bi))(x - (a - bi)) = x^2 - 2ax + a^2 + b^2`], ['Fundamental theorem', t`\deg f = n \ge 1 \Rightarrow n \text{ complex zeros}`]],
    skills: { find: ['Find complex zeros', 'zeros that leave the real line in pairs'], build: ['Build a real polynomial from complex zeros', 'zeros that leave the real line in pairs'], count: ['Count zeros', 'zeros that leave the real line in pairs'] },
  },
  'rational-functions': {
    summary: 'The zeros of the denominator make walls or holes. The degrees decide what happens far away.',
    connection: [t`f(x) = \frac{(x - @x:z{z})\,@n:hole{(x - h)}}{(x - @e:wall{p})\,@n:hole{(x - h)}}`, 'Drag the wall $p$ and the zero $z$. The factor that appears on top and below leaves only an open dot.'],
    steps: [
      [t`f(x) = \frac{(x - z)(x - h)}{(x - p)(x - h)}`, 'Factor first. Everything can be read from the factors.', { z: 3, p: 1, h: -2, kind: 2 }, ['curve']],
      [t`x = @e:wall{p}: \text{ vertical asymptote}`, 'The denominator goes to 0 and the numerator does not, so the values grow without bound.', { z: 3, p: 1, h: -2, kind: 2 }, ['wall']],
      [t`x = @n:hole{h}: \text{ hole}`, 'The common factor cancels. The curve is smooth there, with one point missing.', { z: 3, p: 1, h: -2, kind: 2 }, ['hole']],
      [t`\deg p < \deg q: y = 0, \quad \deg p = \deg q: @A:far{y = \tfrac{a}{b}}`, 'Compare degrees for the horizontal asymptote. With equal degrees, use the leading coefficients.', { z: 3, p: 1, h: -2, kind: 1 }, ['far']],
      [t`\deg p = \deg q + 1: @A:far{\text{slant asymptote}}`, 'One degree more on top: divide. The quotient is a slanted line and the remainder fades away.', { z: 3, p: 1, h: -2, kind: 3 }, ['far']],
    ],
    pitfalls: [
      [t`\frac{(x - 2)(x + 1)}{x - 2}: \text{ wall at } 2`, t`\text{hole at } (2, 3)`, 'If the factor cancels completely below, the graph has a hole.', 'Near 2 the values are near 3, not huge.'],
      [t`\text{a graph never crosses its asymptote}`, t`\frac{x}{x^2 + 1} \text{ crosses } y = 0 \text{ at } 0`, 'That is true for vertical asymptotes only. A horizontal one describes the far ends.', 'At $x = 0$ the value is exactly 0.'],
    ],
    formulas: [['Vertical asymptote', t`q(p) = 0 \text{ after cancelling}`], ['Horizontal asymptote', t`y = \frac{a_n}{b_n} \text{ if degrees are equal, } y = 0 \text{ if the top is smaller}`], ['Slant asymptote', t`\frac{p}{q} = mx + b + \frac{r}{q}`]],
    skills: { walls: ['Tell walls from holes', 'walls and holes of a graph'], far: ['Find horizontal and slant asymptotes', 'the line a graph approaches far out'], build: ['Build a rational function', 'walls and holes of a graph'], hole: ['Locate a hole', 'walls and holes of a graph'] },
  },
};
