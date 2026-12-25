import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'exponential-functions': {
    summary: 'Linear growth adds the same amount each step. Exponential growth multiplies by the same factor. If you split the growth into ever smaller steps, the number $e$ appears.',
    connection: [t`@y:stairs{\left(1 + \tfrac{1}{n}\right)^{n}} \to @m:limit{e} \approx 2.718`, 'Each stair pays interest once. More stairs per year mean interest on interest sooner. The amber stairs climb toward the emerald curve, but never above it.'],
    steps: [
      [t`f(x) = a \cdot b^x`, 'The start value is $a = f(0)$. Each step to the right multiplies by $b$.', { n: 1 }, ['stairs']],
      [t`b > 1: \text{ growth}, \quad 0 < b < 1: \text{ decay}`, 'A rate of $+5\\%$ means the factor $1.05$. A rate of $-20\\%$ means $0.80$.', { n: 1 }],
      [t`A = P\left(1 + \frac{r}{@x{n}}\right)^{@x{n}t}`, 'Interest paid $n$ times a year: each payment is smaller, but there are more of them.', { n: 2 }, ['stairs']],
      [t`n \to \infty: \; @m:limit{A = Pe^{rt}}`, 'With 100 % interest, one dollar becomes $e$ dollars after one year of continuous growth.', { n: 40 }, ['stairs', 'limit']],
      [t`e \approx 2.71828`, 'This number is the natural base. In calculus you will see that the graph of $e^x$ has a slope equal to its own height.', { n: 60 }, ['limit']],
    ],
    pitfalls: [
      [t`2 \cdot 3^x = 6^x`, t`2 \cdot 3^x`, 'The exponent belongs to the base only.', 'At $x = 2$: $2 \\cdot 9 = 18$, but $6^2 = 36$.'],
      [t`+10\% \text{ then } -10\% = 0\%`, t`1.1 \cdot 0.9 = 0.99`, 'Percent changes multiply. The second one acts on a different amount.', '$100 \\to 110 \\to 99$.'],
    ],
    formulas: [['Exponential function', t`f(x) = a b^x, \; b > 0, \; b \ne 1`], ['Compound interest', t`A = P\left(1 + \frac{r}{n}\right)^{nt}`], ['Continuous growth', t`A = Pe^{rt}`]],
    skills: { evaluate: ['Evaluate exponential functions', 'a graph that multiplies at every step'], build: ['Find an exponential function', 'a graph that multiplies at every step'], interest: ['Compute compound interest', 'stairs that approach the curve of e'], graph: ['Read exponential graphs', 'a graph that multiplies at every step'] },
  },
  logarithms: {
    summary: 'A logarithm is an exponent. $\\log_b y$ answers the question “to what power must I raise $b$ to get $y$?”.',
    connection: [t`@x:p{b^{a} = y} \iff @y:q{\log_b y = a}`, 'The cyan point says “the exponent $a$ gives $y$”. Its mirror image says “$y$ needs the exponent $a$”. Same fact, read backward.'],
    steps: [
      [t`@y:q{\log_b y = a} \iff @x:p{b^a = y}`, 'Every logarithm question can be turned into an exponent question.', { b: 2, a: 2 }, ['p', 'q']],
      [t`\log_2 8 = 3 \text{ since } 2^3 = 8`, 'Ask: 2 to which power is 8?', { b: 2, a: 3 }, ['p', 'q']],
      [t`\log_b 1 = 0, \quad \log_b b = 1`, 'Because $b^0 = 1$ and $b^1 = b$. Every logarithm graph passes through $(1, 0)$.', { b: 2, a: 0 }, ['log', 'q']],
      [t`\log_b x: \; x > 0`, 'A power of a positive number is never 0 or negative, so the logarithm accepts only positive inputs. The vertical axis is a wall.', { b: 2, a: -3 }, ['log', 'wall']],
      [t`\ln x = \log_e x, \quad \log x = \log_{10} x`, 'Two bases have short names.', { b: 2.7, a: 1 }, ['log']],
    ],
    pitfalls: [
      [t`\log_2(-8) = -3`, t`\log_2(-8) \text{ is undefined}, \; \log_2 \tfrac{1}{8} = -3`, 'A logarithm may be negative. Its input may not.', '$2^{-3} = \\frac{1}{8}$, which is positive.'],
      [t`\log_3 9 = 3`, t`\log_3 9 = 2`, 'The answer is the exponent, not the quotient $9 \\div 3$.', '$3^2 = 9$.'],
    ],
    formulas: [['Definition', t`\log_b y = a \iff b^a = y`], ['Inverse pair', t`\log_b(b^x) = x, \quad b^{\log_b x} = x`]],
    skills: { evaluate: ['Evaluate logarithms', 'a point and its mirror image'], convert: ['Change between forms', 'a point and its mirror image'], domain: ['Find the domain of a logarithm', 'the wall at zero'] },
  },
  'log-laws': {
    summary: 'Logarithms are exponents, so they follow the exponent laws. Multiplying numbers means adding their logarithms, and that is how a slide rule works.',
    connection: [t`@A:sum{\log(ab)} = @x:a{\log a} + @y:b{\log b}`, 'On this scale, 1, 10 and 100 are equally far apart. Put the length for $b$ after the length for $a$ and you land on the product.'],
    steps: [
      [t`\log(ab) = @x:a{\log a} + @y:b{\log b}`, 'Lengths add, numbers multiply.', { a: 2, b: 3 }, ['a', 'b', 'sum']],
      [t`\log\frac{a}{b} = \log a - \log b`, 'Going back along the scale divides.', { a: 6, b: 2 }],
      [t`\log a^n = n \log a`, 'The same length $n$ times. This law brings an unknown exponent down to the ground.', { a: 3, b: 3 }, ['a', 'b', 'sum']],
      [t`\log_b x = \frac{\ln x}{\ln b}`, 'Change of base: any logarithm is a quotient of two others, so one calculator key is enough.', { a: 8, b: 2 }],
      [t`\ln\frac{x^2\sqrt{y}}{z} = 2\ln x + \tfrac{1}{2}\ln y - \ln z`, 'All laws together, for positive $x$, $y$ and $z$.', { a: 4, b: 5 }],
    ],
    pitfalls: [
      [t`\log(a + b) = \log a + \log b`, t`\log(ab) = \log a + \log b`, 'There is no law for the logarithm of a sum.', '$\\log(10 + 10) \\approx 1.3$, but $\\log 10 + \\log 10 = 2$.'],
      [t`\frac{\log 8}{\log 2} = \log 4`, t`\frac{\log 8}{\log 2} = \log_2 8 = 3`, 'A quotient of logarithms is a change of base. A difference is a logarithm of a quotient.', '$\\log 8 - \\log 2 = \\log 4$.'],
    ],
    formulas: [['Product', t`\log_b(xy) = \log_b x + \log_b y`], ['Quotient', t`\log_b\frac{x}{y} = \log_b x - \log_b y`], ['Power', t`\log_b x^n = n\log_b x`], ['Change of base', t`\log_b x = \frac{\log_c x}{\log_c b}`]],
    skills: { expand: ['Expand logarithms', 'lengths on a logarithmic ruler'], condense: ['Condense logarithms', 'lengths on a logarithmic ruler'], value: ['Compute with the laws', 'lengths on a logarithmic ruler'], law: ['Recognize valid laws', 'lengths on a logarithmic ruler'] },
  },
  'exp-log-equations': {
    summary: 'To free an exponent, take a logarithm. To free the inside of a logarithm, raise the base to both sides. Then check, because logarithms are choosy about inputs.',
    connection: [t`@y:curve{b^{x}} = @A:level{c} \iff @m:sol{x = \log_b c}`, 'The solution is the input where the amber curve reaches the violet level. If the level is not positive, the curve never gets there.'],
    steps: [
      [t`2^{x} = 8 = 2^3 \Rightarrow x = 3`, 'If both sides are powers of the same base, compare exponents. This works because the curve never takes a value twice.', { b: 2, c: 8 }, ['curve', 'level', 'sol']],
      [t`2^{x} = 5 \Rightarrow @m:sol{x = \log_2 5 = \frac{\ln 5}{\ln 2}}`, 'Otherwise take logarithms on both sides and use the power law.', { b: 2, c: 5 }, ['sol']],
      [t`2^{x} = -1`, 'No solution. The curve stays above the axis.', { b: 2, c: -1 }, ['level']],
      [t`\log_2(x - 1) = 3 \Rightarrow x - 1 = 2^3`, 'For a logarithm equation, isolate the logarithm and switch to exponent form.', { b: 2, c: 8 }],
      [t`\log x + \log(x - 3) = 1 \Rightarrow x = 5 \text{ or } @e{x = -2}`, 'Combining logarithms can add false solutions. Here $\\log(-2)$ does not exist, so only 5 counts.', { b: 2, c: 8 }],
    ],
    pitfalls: [
      [t`3 \cdot 2^x = 12 \Rightarrow 6^x = 12`, t`2^x = 4 \Rightarrow x = 2`, 'Divide first to isolate the power.', 'At $x = 2$: $3 \\cdot 4 = 12$, but $6^2 = 36$.'],
      [t`\log x^2 = 2 \Rightarrow x = 10`, t`x^2 = 100 \Rightarrow x = \pm 10`, 'Pulling the 2 out front assumes $x > 0$.', '$\\log((-10)^2) = \\log 100 = 2$.'],
    ],
    formulas: [['Free an exponent', t`b^x = c \iff x = \frac{\ln c}{\ln b} \quad (c > 0)`], ['Free an input', t`\log_b x = a \iff x = b^a`]],
    skills: { samebase: ['Solve by matching bases', 'a curve that meets a level'], takelog: ['Solve by taking logarithms', 'a curve that meets a level'], logeq: ['Solve logarithmic equations', 'a curve that meets a level'], hidden: ['Solve hidden quadratics', 'a curve that meets a level'] },
  },
  modeling: {
    summary: 'Half-life, doubling time and cooling all follow one pattern: in equal times, the same fraction is lost or gained.',
    connection: [t`@y:curve{y} = @A:floor{T} + D \cdot 2^{-@x:t{t}/@m:half{h}}`, 'Every emerald step has the same width $h$. Each one halves the distance to the violet floor.'],
    steps: [
      [t`@y:curve{y = 8 \cdot 2^{-t/3}}`, 'A start value of 8 and a half-life of 3. After 3, 6 and 9 hours, 4, 2 and 1 are left.', { h: 3, T: 0, t: 3 }, ['half', 'curve']],
      [t`y = y_0 e^{kt}, \quad k = -\frac{\ln 2}{@m:half{h}}`, 'The same model with base $e$. Growth has $k > 0$ and decay has $k < 0$.', { h: 3, T: 0, t: 6 }, ['curve']],
      [t`\tfrac{1}{2} = e^{kh} \Rightarrow h = \frac{\ln 2}{|k|}`, 'Half-life and doubling time depend only on the rate, not on the amount.', { h: 2, T: 0, t: 4 }, ['half']],
      [t`T(t) = @A:floor{T_s} + (T_0 - T_s)e^{kt}`, 'Cooling: not the temperature itself, but its distance to the surroundings decays.', { h: 3, T: 2, t: 6 }, ['floor', 'curve']],
      [t`y(t) = c \Rightarrow t = \frac{\ln(c / y_0)}{k}`, 'To find a time, isolate the power and take a logarithm.', { h: 3, T: 0, t: 7.5 }, ['t']],
    ],
    pitfalls: [
      [t`\text{two half-lives} \Rightarrow \text{all gone}`, t`\left(\tfrac{1}{2}\right)^2 = \tfrac{1}{4} \text{ left}`, 'Each half-life takes half of what is still there.', '$8 \\to 4 \\to 2$, not $8 \\to 4 \\to 0$.'],
      [t`T(t) = T_0 e^{kt}`, t`T(t) = T_s + (T_0 - T_s)e^{kt}`, 'Coffee cools to room temperature, not to 0.', 'For large $t$ the first formula gives a frozen cup.'],
    ],
    formulas: [['Half-life', t`y = y_0 \left(\tfrac{1}{2}\right)^{t/h}`], ['Doubling time', t`y = y_0 \cdot 2^{t/d}`], ['Newton cooling', t`T(t) = T_s + (T_0 - T_s)e^{kt}`]],
    skills: { amount: ['Predict an amount', 'equal steps that halve'], rate: ['Find a rate or half-life', 'equal steps that halve'], time: ['Find a time', 'equal steps that halve'], cooling: ['Model cooling', 'a curve that sinks to a floor'] },
  },
};
