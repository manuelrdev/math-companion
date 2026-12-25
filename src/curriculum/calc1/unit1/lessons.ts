import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'intuitive-limits': {
    summary: 'A limit describes where a function is heading, not where it is. You will walk toward a point from both sides and see whether the two walks agree.',
    connection: [t`\lim_{@x:inp{x \to 2}} @y:out{f(x)} = @m:target{L}`, 'Both cyan points move toward $x = 2$. The amber heights are the outputs. The limit is the one height that both sides close in on.'],
    steps: [
      [t`@x:inp{x \to 2}`, 'Let $x$ get close to 2 without ever equaling 2. What happens exactly at 2 is a separate question.', { h: 1.6, gap: 0 }],
      [t`\lim_{x \to 2^-} @y:left{f(x)}`, 'Come from the left, through values such as 1.9 and 1.99. Follow the heights. This is the left-hand limit.', { h: 0.6, gap: 0 }, ['left']],
      [t`\lim_{x \to 2^+} @y:right{f(x)}`, 'Now come from the right, through 2.1 and 2.01. This is the right-hand limit.', { h: 0.6, gap: 0 }, ['right']],
      [t`\lim_{x \to 2} f(x) = @m:target{3}`, 'The two sides agree on 3, so the two-sided limit exists and equals 3. The open circle does not matter.', { h: 0.05, gap: 0 }],
      [t`@e:gap{\lim_{x \to 2^-} f(x) \ne \lim_{x \to 2^+} f(x)}`, 'Pull the right piece up. Each side still has its own limit, but they disagree, so the two-sided limit does not exist.', { h: 0.05, gap: 1.5 }, ['gap']],
    ],
    pitfalls: [
      [t`\lim_{x \to a} f(x) = f(a) \text{ always}`, t`\lim_{x \to a} f(x) \text{ ignores } f(a)`, 'The limit uses only values near $a$. The function may have a different value there, or none.', 'Let $f(x) = x + 1$ for $x \\ne 2$ and $f(2) = 10$. The limit at 2 is 3, not 10.'],
      [t`f(a) \text{ undefined} \Rightarrow \text{no limit}`, t`f(a) \text{ undefined} \Rightarrow \text{look at both sides}`, 'A missing point leaves a hole, and a hole still has a definite height.', '$\\frac{x^2 - 1}{x - 1}$ is undefined at 1, yet its limit there is 2.'],
    ],
    formulas: [
      ['Two-sided limit', t`\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L`],
    ],
    skills: {
      read: ['Read a limit from nearby values', 'two points closing in on one height'],
      sides: ['Compare one-sided limits', 'the gap between the left and right pieces'],
      value: ['Separate the limit from the value', 'the open circle that does not affect the limit'],
    },
  },
  'limit-laws': {
    summary: 'Most limits need no graph. Substitute first. If you get $\\frac{0}{0}$, the top and bottom share a hidden factor, and removing it reveals the answer.',
    connection: [t`\frac{@y:top{x^2 - 1}}{@x:bottom{x - 1}} = @m:ratio{x + 1}`, 'The amber and cyan bars both shrink to nothing at $x = 1$. Their ratio does not: it settles at 2.'],
    steps: [
      [t`\lim_{x \to 1} \frac{x^2 - 1}{x - 1}`, 'Always try substitution first. Sums, products and quotients of limits behave as you would hope, as long as no denominator tends to 0.', { x: 2.4 }],
      [t`\frac{@y:top{1^2 - 1}}{@x:bottom{1 - 1}} = @e{\frac{0}{0}}`, 'Substituting gives $\\frac{0}{0}$. That is not an answer. It says both bars vanish together, so there is more work to do.', { x: 1.05 }, ['top', 'bottom']],
      [t`\frac{@c{(x - 1)}(x + 1)}{@c{x - 1}}`, 'Factor. Since $x$ only approaches 1, $x - 1$ is not zero, and we may cancel it.', { x: 1.6 }, ['top', 'bottom']],
      [t`\lim_{x \to 1} @m:ratio{(x + 1)} = 2`, 'What is left has no trouble at 1, so substitute. The original graph is this line with one point missing.', { x: 1.02 }, ['ratio']],
      [t`\frac{\sqrt{x + 3} - 2}{x - 1} \cdot @g{\frac{\sqrt{x + 3} + 2}{\sqrt{x + 3} + 2}}`, 'With square roots, multiply by the conjugate instead. The difference of squares on top uncovers the same hidden factor.', { x: 1.6 }],
    ],
    pitfalls: [
      [t`\frac{0}{0} = 0 \quad\text{or}\quad \frac{0}{0} = 1`, t`\frac{0}{0} \text{ means: simplify first}`, 'The form $\\frac{0}{0}$ can hide any value at all.', '$\\frac{5x}{x}$ gives $\\frac{0}{0}$ at 0, and its limit is 5.'],
      [t`\frac{@c{x^2} + 3}{@c{x^2} + 1}`, t`\frac{(x-1)(x+3)}{(x-1)(x+1)} = \frac{x+3}{x+1}`, 'Only factors of the whole top and whole bottom cancel. Terms in a sum do not.', 'At $x = 1$, $\\frac{x^2+3}{x^2+1} = 2$, but canceling $x^2$ would give 3.'],
    ],
    formulas: [
      ['Sum and product laws', t`\lim (f \pm g) = \lim f \pm \lim g, \quad \lim (fg) = \lim f \cdot \lim g`],
      ['Quotient law', t`\lim \frac{f}{g} = \frac{\lim f}{\lim g} \quad (\lim g \ne 0)`],
      ['Conjugates', t`(\sqrt{u} - v)(\sqrt{u} + v) = u - v^2`],
    ],
    skills: {
      direct: ['Use limit laws and substitution', 'a curve with no break at the point'],
      factor: ['Resolve 0/0 by factoring', 'two bars that shrink together'],
      conjugate: ['Resolve 0/0 with a conjugate', 'two bars that shrink together'],
      fractions: ['Resolve 0/0 in difference quotients', 'two bars that shrink together'],
    },
  },
  squeeze: {
    summary: 'When a function is trapped between two others that meet, it has no choice but to meet them too. This gives the most important limit in trigonometric calculus.',
    connection: [t`@x:low{\cos x} \le @y:mid{\frac{\sin x}{x}} \le @m:high{1}`, 'The amber curve never leaves the space between the cyan and emerald ones. At $x = 0$ that space closes at height 1.'],
    steps: [
      [t`@y:mid{\frac{\sin x}{x}}`, 'At 0 this is $\\frac{0}{0}$, and nothing factors. We need a different idea.', { x: 2.4 }, ['mid']],
      [t`@x:low{\cos x} \le @y:mid{\frac{\sin x}{x}} \le @m:high{1}`, 'Comparing areas in the unit circle gives these bounds for $x$ near 0, on both sides.', { x: 1.6 }],
      [t`\lim_{x \to 0} @x:low{\cos x} = 1, \quad \lim_{x \to 0} @m:high{1} = 1`, 'Both bounds head for the same height.', { x: 0.7 }, ['low', 'high']],
      [t`\lim_{x \to 0} @y:mid{\frac{\sin x}{x}} = 1`, 'The trapped function has to go there too. That is the Squeeze Theorem.', { x: 0.05 }],
      [t`\lim_{x \to 0} \frac{\sin @g{3x}}{x} = @g{3} \cdot \lim_{x \to 0} \frac{\sin 3x}{@g{3x}} = 3`, 'To use the result, the angle and the denominator must match. Adjust with a constant.', { x: 0.4 }],
    ],
    pitfalls: [
      [t`\lim_{x \to 0} \frac{\sin 3x}{x} = 1`, t`\lim_{x \to 0} \frac{\sin 3x}{x} = 3`, 'The limit is 1 only when the denominator is exactly the angle.', 'At $x = 0.01$, $\\frac{\\sin 0.03}{0.01} \\approx 2.9996$.'],
      [t`\lim_{x \to 0} x \sin\tfrac{1}{x} = 0 \cdot \lim_{x \to 0} \sin\tfrac{1}{x}`, t`-|x| \le x \sin\tfrac{1}{x} \le |x|`, 'The product law needs both limits to exist, and $\\sin\\frac{1}{x}$ has none at 0. Bounds do the job.', 'The same false step would “prove” things about $x \\cdot \\frac{1}{x}$, whose limit is 1.'],
    ],
    formulas: [
      ['Squeeze Theorem', t`g \le f \le h,\; \lim g = \lim h = L \;\Rightarrow\; \lim f = L`],
      ['Sine limit', t`\lim_{x \to 0} \frac{\sin x}{x} = 1`],
      ['Cosine limit', t`\lim_{x \to 0} \frac{1 - \cos x}{x} = 0`],
    ],
    skills: {
      bounds: ['Trap a function between bounds', 'two curves closing on a third'],
      sine: ['Use the limit of sin x / x', 'the amber curve pinched at height 1'],
      trig: ['Combine trigonometric limits', 'the amber curve pinched at height 1'],
    },
  },
  infinity: {
    summary: 'Infinity enters limits in two ways. Outputs can grow without bound near a point, and inputs can run off forever while the outputs settle down.',
    connection: [t`\lim_{@x:inp{x \to \infty}} \frac{2x^2}{x^2 - 1} = @m:level{2}`, 'Push the cyan point to the right. The gap to the emerald line shrinks toward zero. Near the coral lines the outputs explode instead.'],
    steps: [
      [t`\lim_{x \to 1^+} \frac{2x^2}{@e:wall{x^2 - 1}} = \infty`, 'Just right of 1 the top is near 2 and the bottom is tiny and positive. The quotient grows past every bound.', { x: 1.12 }, ['wall', 'curve']],
      [t`\lim_{x \to 1^-} \frac{2x^2}{@e:wall{x^2 - 1}} = @s{-}\infty`, 'Just left of 1 the bottom is tiny and negative, so the sign flips. Always check the sign on each side.', { x: 0.86 }, ['wall', 'curve']],
      [t`\frac{2x^2}{x^2 - 1} = \frac{2}{1 - @x:inp{\frac{1}{x^2}}}`, 'For large $x$, divide top and bottom by the highest power in the denominator.', { x: 3 }],
      [t`\lim_{x \to \infty} \frac{2}{1 - @x:inp{\frac{1}{x^2}}} = @m:level{2}`, 'As $x$ grows, $\\frac{1}{x^2}$ dies away. Only the leading terms matter, and the line $y = 2$ is a horizontal asymptote.', { x: 7.5 }, ['level', 'gap']],
    ],
    pitfalls: [
      [t`\lim_{x \to 0} \frac{1}{x} = \infty`, t`\lim_{x \to 0^-} \frac{1}{x} = -\infty, \; \lim_{x \to 0^+} \frac{1}{x} = \infty`, 'The two sides run in opposite directions, so there is no two-sided limit, not even an infinite one.', '$\\frac{1}{0.01} = 100$ but $\\frac{1}{-0.01} = -100$.'],
      [t`\sqrt{x^2} = x`, t`\sqrt{x^2} = |x| = -x \;\text{ for } x < 0`, 'When $x \\to -\\infty$, pulling $x$ out of a root changes the sign.', '$\\frac{\\sqrt{x^2 + 1}}{x}$ at $x = -100$ is about $-1$, not 1.'],
    ],
    formulas: [
      ['Powers at infinity', t`\lim_{x \to \pm\infty} \frac{1}{x^n} = 0 \quad (n > 0)`],
      ['Rational functions', t`\frac{ax^n + \cdots}{bx^m + \cdots} \to \begin{cases} 0 & n < m \\ \frac{a}{b} & n = m \\ \pm\infty & n > m \end{cases}`],
    ],
    skills: {
      poles: ['Find infinite limits and their signs', 'the curve climbing along a vertical wall'],
      ends: ['Find limits at infinity', 'the gap to a horizontal line closing'],
      roots: ['Handle roots at infinity', 'the gap to a horizontal line closing'],
    },
  },
  continuity: {
    summary: 'A function is continuous where its limit and its value agree. Graphs can fail this in three ways, and where none happens, they cannot skip any height.',
    connection: [t`@y:lim{\lim_{x \to 1} f(x)} = @x:val{f(1)}`, 'Move the type slider. The curve is continuous only when the approaching heights and the filled point coincide.'],
    steps: [
      [t`f(1) \text{ exists}, \quad \lim_{x \to 1} f(x) \text{ exists}, \quad \text{and they are equal}`, 'Three things must hold for continuity at a point. Each kind of break violates one of them.', { kind: 0, x: 0.3 }],
      [t`@y:lim{\lim_{x \to 1} f(x)} \ne @x:val{f(1)}`, 'Removable: the limit exists but the point is missing or misplaced. Changing one value repairs it.', { kind: 1, x: 0.9 }],
      [t`@y:lim{\lim_{x \to 1^-} f} \ne \lim_{x \to 1^+} f`, 'Jump: the sides settle at different heights. No single value can repair it.', { kind: 2, x: 0.9 }],
      [t`\lim_{x \to 1} |f(x)| = @e:wall{\infty}`, 'Infinite: the outputs run away along a vertical asymptote.', { kind: 3, x: 0.7 }],
      [t`f(a) < @m:level{N} < f(b) \;\Rightarrow\; f(c) = @m:level{N}`, 'Intermediate Value Theorem: a function continuous on $[a, b]$ takes every height between its end values. A sign change therefore guarantees a root.', { kind: 0, x: 0.98 }],
    ],
    pitfalls: [
      [t`f(0) < 0 < f(2) \Rightarrow \text{root}`, t`f \text{ continuous},\; f(0) < 0 < f(2) \Rightarrow \text{root}`, 'Without continuity the graph can jump over zero.', '$f(x) = \\frac{1}{x - 1}$ has $f(0) = -1$ and $f(2) = 1$, but no root.'],
      [t`f(1) \text{ exists} \Rightarrow f \text{ continuous at } 1`, t`\lim_{x \to 1} f(x) = f(1)`, 'Having a value is only one of the three conditions.', 'A filled point floating above a hole has a value and is still a break.'],
    ],
    formulas: [
      ['Continuity at a', t`\lim_{x \to a} f(x) = f(a)`],
      ['Intermediate Value Theorem', t`f \text{ continuous on } [a,b],\; N \text{ between } f(a), f(b) \Rightarrow \exists\, c \in [a, b]: f(c) = N`],
    ],
    skills: {
      classify: ['Classify a discontinuity', 'the hole, the jump and the wall'],
      repair: ['Choose a value that makes a function continuous', 'a filled point sliding into the hole'],
      where: ['Say where a function is continuous', 'the hole, the jump and the wall'],
      ivt: ['Apply the Intermediate Value Theorem', 'a horizontal level the curve must cross'],
    },
  },
  'epsilon-delta': {
    summary: 'The precise definition is a game. Someone names a tolerance $\\varepsilon$ around the limit. You must answer with a distance $\\delta$ that keeps the graph inside. If you can always win, the limit is proved.',
    connection: [t`0 < |@x:del{x - 1}| < @x:del{\delta} \;\Rightarrow\; |@y:eps{f(x) - 3}| < @y:eps{\varepsilon}`, 'The amber band is the challenge, the cyan band your reply. You win when the curve over the cyan band stays inside the amber one.'],
    steps: [
      [t`|f(x) - 3| < @y:eps{\varepsilon}`, 'The challenger picks $\\varepsilon$: outputs must be within $\\varepsilon$ of the limit 3.', { eps: 1.2, del: 1.4 }, ['eps']],
      [t`0 < |x - 1| < @x:del{\delta}`, 'You pick $\\delta$: inputs within $\\delta$ of 1, but not 1 itself. This $\\delta$ is too wide, and the curve escapes.', { eps: 1.2, del: 1.4 }, ['del', 'bad']],
      [t`|(2x + 1) - 3| = |2x - 2| = 2|x - 1|`, 'Work backward. Write the output error in terms of the input distance.', { eps: 1.2, del: 0.9 }],
      [t`2|x - 1| < @y:eps{\varepsilon} \iff |x - 1| < @x:del{\frac{\varepsilon}{2}}`, 'So $\\delta = \\frac{\\varepsilon}{2}$ always wins. The slope 2 stretches errors, so the reply is half the challenge.', { eps: 1.2, del: 0.6 }],
      [t`@y:eps{\varepsilon} = 0.4 \;\to\; @x:del{\delta} = 0.2`, 'A harder challenge gets a smaller reply from the same formula. That is why the formula, not one lucky number, is the proof.', { eps: 0.4, del: 0.2 }],
    ],
    pitfalls: [
      [t`\text{choose } \delta, \text{ then find } \varepsilon`, t`\text{given } \varepsilon, \text{ then find } \delta`, 'The order matters: $\\varepsilon$ is the challenge and comes first. $\\delta$ may depend on it.', 'If you could pick $\\varepsilon$ last, every bounded function would have every limit.'],
      [t`|x - a| < \delta`, t`0 < |x - a| < \delta`, 'The left part excludes $x = a$, because the limit ignores the value there.', 'With $f(x) = 2x + 1$ but $f(1) = 50$, the limit at 1 is still 3.'],
    ],
    formulas: [
      ['Limit, precisely', t`\forall \varepsilon > 0\; \exists \delta > 0:\; 0 < |x - a| < \delta \Rightarrow |f(x) - L| < \varepsilon`],
      ['Linear functions', t`f(x) = mx + b:\quad \delta = \frac{\varepsilon}{|m|}`],
    ],
    skills: {
      linear: ['Find delta for a linear function', 'the two bands and the line between them'],
      curved: ['Find delta for a curve', 'the side of the band where the curve escapes first'],
      meaning: ['State what the definition says', 'the challenge band and the reply band'],
    },
  },
};
