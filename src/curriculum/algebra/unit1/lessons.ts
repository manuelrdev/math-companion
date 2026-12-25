import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'real-numbers': {
    summary: 'Every real number is a place on a line. Intervals are stretches of that line, and most of algebra is saying exactly which stretch you mean.',
    connection: [t`@x:A{A} \cap @y:B{B} = @m:both{[c, b]}`, 'Slide the ends. The emerald stretch is where the cyan and amber intervals overlap. It is empty when they do not meet.'],
    steps: [
      [t`\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}`, 'Counting numbers sit inside the integers, which sit inside the fractions. Numbers such as $\\sqrt{2}$ and $\\pi$ are not fractions. All of them are real.', { a: -4, b: 2, c: -1 }],
      [t`@x:A{A = [a, b]} \iff a \le x \le b`, 'A square bracket includes the end, shown as a filled point. A round bracket leaves it out.', { a: -4, b: 2, c: -1 }, ['A']],
      [t`@y:B{B = [c, \infty)} \iff x \ge c`, 'Infinity is a direction, not a number, so it always gets a round bracket.', { a: -4, b: 2, c: -1 }, ['B']],
      [t`@m:both{A \cap B} = \{x : x \in A \textbf{ and } x \in B\}`, 'The intersection keeps points that lie in both. The union $A \\cup B$ keeps points that lie in at least one.', { a: -4, b: 2, c: -1 }, ['both']],
      [t`|a - b|`, 'Distance on the line is the absolute value of a difference. The order of subtraction does not matter.', { a: -4, b: 2, c: 1 }],
    ],
    pitfalls: [
      [t`[3, \infty]`, t`[3, \infty)`, 'Nothing on the line equals infinity, so it can never be included.', 'If $\\infty$ were in the set, it would have to be a point you could mark.'],
      [t`x < -2 \text{ or } x > 5 \;\to\; 5 < x < -2`, t`(-\infty, -2) \cup (5, \infty)`, 'Two separate pieces need a union. One chained inequality describes a single stretch.', 'No number is both greater than 5 and less than $-2$.'],
    ],
    formulas: [['Distance', t`d(a, b) = |a - b|`], ['Closed and open', t`[a, b]: a \le x \le b, \quad (a, b): a < x < b`]],
    skills: { sets: ['Place a number in the right set', 'nested number sets'], interval: ['Write sets in interval notation', 'a stretch of line with filled or open ends'], combine: ['Find unions and intersections', 'two overlapping stretches of the line'], distance: ['Use absolute value as distance', 'the gap between two points'] },
  },
  exponents: {
    summary: 'An exponent counts repeated multiplication. Each law is that count, done carefully, and it keeps working for zero and negative exponents.',
    connection: [t`@y:bar{b^{n}} \cdot @g{b} = b^{n+1}`, 'Each step to the right multiplies the bar by $b$. Each step to the left divides by $b$. Keep dividing and you pass 1 at $n = 0$, then fractions.'],
    steps: [
      [t`b^3 \cdot b^2 = (b \cdot b \cdot b)(b \cdot b) = b^{5}`, 'Same base, multiplying: count all the factors, so add the exponents.', { n: 3, b: 2 }],
      [t`\frac{b^5}{b^2} = \frac{b \cdot b \cdot b \cdot @c{b} \cdot @c{b}}{@c{b} \cdot @c{b}} = b^{3}`, 'Same base, dividing: factors cancel in pairs, so subtract the exponents.', { n: 3, b: 2 }],
      [t`@y:bar{b^0} = 1`, 'Going from $b^1$ to $b^0$ is one more division by $b$, and $\\frac{b}{b} = 1$.', { n: 0, b: 2 }, ['bar']],
      [t`@y:bar{b^{-n}} = \frac{1}{b^n}`, 'Keep dividing. A negative exponent means a reciprocal. It does not make the number negative.', { n: -2, b: 2 }, ['bar']],
      [t`(b^m)^n = b^{mn}, \qquad (ab)^n = a^n b^n`, 'A power of a power repeats the count, so multiply. A power reaches every factor inside the brackets.', { n: 2, b: 3 }],
    ],
    pitfalls: [
      [t`2^3 \cdot 2^4 = 4^7`, t`2^3 \cdot 2^4 = 2^7`, 'The base says what is multiplied, and that has not changed.', '$8 \\cdot 16 = 128 = 2^7$, but $4^7 = 16384$.'],
      [t`(a + b)^2 = a^2 + b^2`, t`(a + b)^2 = a^2 + 2ab + b^2`, 'Powers spread over products, never over sums.', '$(1 + 2)^2 = 9$, but $1 + 4 = 5$.'],
    ],
    formulas: [['Product and quotient', t`b^m b^n = b^{m+n}, \quad \frac{b^m}{b^n} = b^{m-n}`], ['Power', t`(b^m)^n = b^{mn}, \quad (ab)^n = a^n b^n`], ['Zero and negative', t`b^0 = 1, \quad b^{-n} = \frac{1}{b^n} \quad (b \ne 0)`]],
    skills: { product: ['Multiply and divide powers', 'bars that grow by one factor per step'], power: ['Raise powers and products to a power', 'bars that grow by one factor per step'], negative: ['Use zero and negative exponents', 'bars shrinking past 1 on the left'] },
  },
  radicals: {
    summary: 'A square root is the side of a square with a given area. Seeing roots as sides, and as fractional exponents, explains every rule for them.',
    connection: [t`\sqrt{@A:big{k^2 m}} = @x:side{k\sqrt{m}}`, 'The big square is built from $k \\times k$ tiles of area $m$. Its side is $k$ tile sides long.'],
    steps: [
      [t`\sqrt{@A:big{A}} = @x:side{s} \iff s^2 = A,\; s \ge 0`, 'The root is the side of the square whose area is $A$. A side is never negative.', { k: 2, m: 3 }],
      [t`\sqrt{12} = \sqrt{@g{4} \cdot 3} = @g{2}\sqrt{3}`, 'Look for the largest square factor. Four tiles of area 3 make a square two tile sides wide.', { k: 2, m: 3 }, ['side']],
      [t`5\sqrt{3} + 2\sqrt{3} = 7\sqrt{3}`, 'Roots of the same number add like any like terms. Different roots do not combine.', { k: 3, m: 3 }],
      [t`x^{1/n} = \sqrt[n]{x}, \qquad x^{m/n} = \left(\sqrt[n]{x}\right)^m`, 'The exponent laws demand this: $(x^{1/2})^2$ must equal $x^1$. So the denominator is the root and the numerator is the power.', { k: 2, m: 2 }],
      [t`\frac{6}{\sqrt{3}} \cdot @g{\frac{\sqrt{3}}{\sqrt{3}}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}`, 'To clear a root from a denominator, multiply by 1 in a useful form. For $a + \\sqrt{b}$, use the conjugate $a - \\sqrt{b}$.', { k: 2, m: 3 }],
    ],
    pitfalls: [
      [t`\sqrt{9 + 16} = 3 + 4`, t`\sqrt{9 + 16} = \sqrt{25} = 5`, 'Roots split over products, never over sums.', '$5 \\ne 7$.'],
      [t`\sqrt{x^2} = x`, t`\sqrt{x^2} = |x|`, 'The square root symbol means the nonnegative root.', '$\\sqrt{(-5)^2} = \\sqrt{25} = 5$, not $-5$.'],
    ],
    formulas: [['Product and quotient', t`\sqrt{ab} = \sqrt{a}\sqrt{b}, \quad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}`], ['Rational exponents', t`x^{m/n} = \sqrt[n]{x^m}`], ['Conjugate', t`(a + \sqrt{b})(a - \sqrt{b}) = a^2 - b`]],
    skills: { simplify: ['Simplify and combine square roots', 'a square built from square tiles'], rational: ['Work with rational exponents', 'a square built from square tiles'], rationalize: ['Rationalize a denominator', 'multiplying by 1 in a useful form'] },
  },
  polynomials: {
    summary: 'Multiplying polynomials is finding the area of a rectangle by cutting it into pieces. Nothing gets lost if you count every piece.',
    connection: [t`(x + a)(x + b) = @A:sq{x^2} + @x:pa{ax} + @y:pb{bx} + @m:ab{ab}`, 'The whole rectangle is one product. The four colored pieces are its four terms.'],
    steps: [
      [t`(3x^2 + 5x) - (x^2 - 2x) = 2x^2 @s{+} 7x`, 'Add and subtract like terms only. A minus sign in front of brackets flips every sign inside.', { x: 3, a: 2, b: 1.5 }],
      [t`(x + a)(x + b)`, 'Read the product as an area: one side is $x + a$ and the other is $x + b$.', { x: 3, a: 2, b: 1.5 }],
      [t`@A:sq{x \cdot x} + @x:pa{a \cdot x} + @y:pb{x \cdot b} + @m:ab{a \cdot b}`, 'Each part of one side meets each part of the other. Two terms times two terms gives four pieces.', { x: 3, a: 2, b: 1.5 }, ['sq', 'pa', 'pb', 'ab']],
      [t`x^2 + (a + b)x + ab`, 'The two middle pieces are both multiples of $x$, so they combine.', { x: 3, a: 2, b: 1.5 }, ['pa', 'pb']],
      [t`(x + a)^2 = x^2 + @g{2}ax + a^2`, 'When both sides are equal, the middle pieces are twins. That is where the 2 comes from.', { x: 3, a: 2, b: 2 }, ['pa', 'pb']],
    ],
    pitfalls: [
      [t`(x + 3)^2 = x^2 + 9`, t`(x + 3)^2 = x^2 + 6x + 9`, 'This forgets the two middle rectangles.', 'At $x = 1$: $4^2 = 16$, but $1 + 9 = 10$.'],
      [t`5 - (x - 2) = 3 - x`, t`5 - (x - 2) = 7 - x`, 'The minus sign applies to every term in the brackets.', 'At $x = 2$: $5 - 0 = 5$, but $3 - 2 = 1$.'],
    ],
    formulas: [['Square of a sum', t`(a \pm b)^2 = a^2 \pm 2ab + b^2`], ['Sum times difference', t`(a + b)(a - b) = a^2 - b^2`], ['Cube of a sum', t`(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3`]],
    skills: { combine: ['Add and subtract polynomials', 'pieces of the same shape'], multiply: ['Multiply polynomials', 'a rectangle cut into pieces'], special: ['Use special products', 'the two twin rectangles in a square'] },
  },
  factoring: {
    summary: 'Factoring runs multiplication backward: given the area, find the sides. A few patterns and one systematic method cover almost everything.',
    connection: [t`@A:big{a^2} - @e:hole{b^2} = @m:strip{(a - b)(a + b)}`, 'Cut the small square from the corner of the big one. Swing the leftover strip around and it forms a single rectangle.'],
    steps: [
      [t`6x^3 + 9x^2 = @g{3x^2}(2x + 3)`, 'Always start with the greatest common factor. Everything after that is easier.', { t: 0, b: 1.5 }],
      [t`x^2 + 7x + 12 = (x + 3)(x + 4)`, 'For $x^2 + bx + c$, find two numbers with product $c$ and sum $b$.', { t: 0, b: 1.5 }],
      [t`2x^2 + 7x + 3 = 2x^2 + @g{6x + x} + 3`, 'For $ax^2 + bx + c$, find two numbers with product $ac$ and sum $b$. Split the middle term, then factor in pairs: $2x(x + 3) + 1(x + 3)$.', { t: 0, b: 1.5 }],
      [t`@A:big{a^2} - @e:hole{b^2}`, 'A difference of squares is a square with a corner missing.', { t: 0, b: 1.5 }, ['big', 'hole']],
      [t`= @m:strip{(a - b)(a + b)}`, 'Move the strip. The new rectangle is $a + b$ wide and $a - b$ tall. A sum of squares has no such trick.', { t: 1, b: 1.5 }, ['strip', 'big']],
    ],
    pitfalls: [
      [t`x^2 + 9 = (x + 3)^2`, t`x^2 + 9 \text{ does not factor over the reals}`, 'Squaring $x + 3$ also creates $6x$.', 'At $x = 1$: $10$, but $4^2 = 16$.'],
      [t`2x^2 - 8 = 2(x^2 - 4) \text{, done}`, t`2x^2 - 8 = 2(x - 2)(x + 2)`, 'After each step, check whether a factor can be factored again.', '$x^2 - 4$ is still a difference of squares.'],
    ],
    formulas: [['Difference of squares', t`a^2 - b^2 = (a - b)(a + b)`], ['Sum and difference of cubes', t`a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)`], ['Perfect square', t`a^2 \pm 2ab + b^2 = (a \pm b)^2`]],
    skills: { gcf: ['Take out common factors and group', 'a shared side of several rectangles'], trinomial: ['Factor trinomials', 'a rectangle rebuilt from its four pieces'], patterns: ['Factor squares and cubes', 'the strip that swings around'] },
  },
  'rational-expressions': {
    summary: 'Rational expressions are fractions whose top and bottom are polynomials. The rules for number fractions all carry over, once you factor.',
    connection: [t`\frac{(x + 1)@y:zero{(x - p)}}{@e:wall{x - 1}}`, 'Drag the amber zero $p$. While it stays away from 1, the graph has a wall there. When $p = 1$ the factors cancel and only a hole is left.'],
    steps: [
      [t`\frac{(x + 1)(x - 3)}{@e:wall{x - 1}},\quad x \ne 1`, 'First find the excluded values: those that make a denominator zero. They stay excluded for good.', { p: 3 }, ['wall']],
      [t`\frac{(x + 1)@c{(x - 1)}}{@c{x - 1}} = x + 1,\quad x \ne 1`, 'Factor, then cancel common factors. The wall becomes a hole, but $x = 1$ is still not allowed.', { p: 1 }],
      [t`\frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot @g{\frac{d}{c}}`, 'Multiply straight across. To divide, multiply by the reciprocal. Cancel before multiplying out.', { p: 2 }],
      [t`\frac{2}{x} + \frac{3}{x + 1} = \frac{2@g{(x + 1)} + 3@g{x}}{x(x + 1)}`, 'To add, build a common denominator from every factor that appears. Multiply each top by what its bottom was missing.', { p: 2 }],
    ],
    pitfalls: [
      [t`\frac{@c{x} + 4}{@c{x}} = 4`, t`\frac{x + 4}{x} = 1 + \frac{4}{x}`, 'Only factors cancel. Here $x$ is a term of the top, not a factor of it.', 'At $x = 2$: $\\frac{6}{2} = 3$, not 4.'],
      [t`\frac{1}{x} + \frac{1}{y} = \frac{2}{x + y}`, t`\frac{1}{x} + \frac{1}{y} = \frac{x + y}{xy}`, 'Fractions never add straight across.', '$\\frac{1}{2} + \\frac{1}{2} = 1$, but $\\frac{2}{4} = \\frac{1}{2}$.'],
    ],
    formulas: [['Cancel factors', t`\frac{ac}{bc} = \frac{a}{b} \quad (c \ne 0)`], ['Add', t`\frac{a}{b} + \frac{c}{d} = \frac{ad + bc}{bd}`]],
    skills: { excluded: ['Find excluded values', 'the wall where the denominator is zero'], simplify: ['Simplify by canceling factors', 'a wall that turns into a hole'], multiply: ['Multiply and divide', 'a wall that turns into a hole'], add: ['Add and subtract with a common denominator', 'pieces cut to the same size'] },
  },
};
