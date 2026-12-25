import { cases, t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  functions: {
    summary: 'A function is a promise: give it an input and it returns exactly one output. A graph keeps that promise when no vertical line meets it twice.',
    connection: [t`@x:scan{x} \;\longmapsto\; @y:hit{y}`, 'The cyan line asks the question “which outputs belong to this input?”. One amber point is the answer of a function. Two points break the promise.'],
    steps: [
      [t`@y:hit{f(x)} = \tfrac{1}{2}@x:scan{x}^2 - 2`, 'The name is $f$, the input is $x$, and $f(x)$ is the output. It is not a product of $f$ and $x$.', { part: 1, x: 1 }, ['scan', 'hit']],
      [t`f(@x:scan{2}) = \tfrac{1}{2}(@x:scan{2})^2 - 2 = @y:hit{0}`, 'To evaluate, replace every $x$ by the input, in brackets.', { part: 1, x: 2 }, ['scan', 'hit']],
      [t`f(@x{a + h}) = \tfrac{1}{2}(@x{a + h})^2 - 2`, 'The input may be a whole expression. Put all of it in the brackets.', { part: 1, x: -1 }],
      [t`@y:curve{x = \tfrac{1}{2}y^2 - 2}`, 'This curve gives two outputs for the same input. It is a relation, but $y$ is not a function of $x$.', { part: 2, x: 1 }, ['curve', 'hit']],
      [t`f(x) = c`, 'Reading a graph backward: a function may reach the same output twice. That is allowed. Only repeated inputs with different outputs are not.', { part: 1, x: -2 }],
    ],
    pitfalls: [
      [t`f(x + 2) = f(x) + 2`, t`f(x + 2) = (x + 2)^2 \text{ for } f(x) = x^2`, 'The brackets mean “apply $f$ to”, not “multiply”.', 'With $f(x) = x^2$ and $x = 1$: $f(3) = 9$, but $f(1) + 2 = 3$.'],
      [t`f(-3) = -3^2 = -9`, t`f(-3) = (-3)^2 = 9`, 'Without brackets the square applies only to the 3.', 'A square of a real number is never negative.'],
    ],
    formulas: [['Function notation', t`y = f(x)`], ['Difference quotient', t`\frac{f(x + h) - f(x)}{h}`]],
    skills: { evaluate: ['Evaluate functions', 'one output for each input'], expression: ['Use expressions as inputs', 'one output for each input'], recognize: ['Decide whether a relation is a function', 'the vertical line that scans a graph'], solve: ['Find inputs that give an output', 'reading the graph from the vertical axis'] },
  },
  'domain-range': {
    summary: 'The domain is the shadow of a graph on the horizontal axis. The range is its shadow on the vertical axis.',
    connection: [t`@y:curve{y = \sqrt{x - h} + k} \qquad @x:domain{x \ge h} \qquad @m:range{y \ge k}`, 'Drag the corner. Its position alone decides where the cyan shadow and the emerald shadow begin.'],
    steps: [
      [t`@x:domain{\text{domain}} = \text{all allowed inputs}`, 'Look straight down from the graph. Every $x$ below or above a point of the curve is in the domain.', { h: -2, k: 1, x: 2 }, ['domain', 'curve']],
      [t`@m:range{\text{range}} = \text{all outputs that occur}`, 'Now look sideways. Every $y$ level that the curve reaches is in the range.', { h: -2, k: 1, x: 2 }, ['range', 'curve']],
      [t`\sqrt{u}: \; u \ge 0`, 'Start with all real numbers and remove what breaks a rule. An even root needs something nonnegative.', { h: -2, k: 1, x: -2 }],
      [t`\frac{1}{u}: \; u \ne 0`, 'A denominator must not be zero.', { h: 1, k: 0, x: 3 }],
      [t`\frac{1}{\sqrt{u}}: \; u > 0`, 'Both rules at once: the root allows zero, but the denominator does not.', { h: 1, k: 0, x: 3 }],
    ],
    pitfalls: [
      [t`\sqrt{5 - x}: \; x \ge 5`, t`5 - x \ge 0 \Rightarrow x \le 5`, 'Solve the inequality. Do not guess it from the sign in front of $x$.', 'At $x = 9$ the root would be $\\sqrt{-4}$.'],
      [t`\frac{x - 2}{x^2 - 4} = \frac{1}{x + 2}: \; x \ne -2 \text{ only}`, t`x \ne -2, \; x \ne 2`, 'Find the domain before simplifying.', 'At $x = 2$ the original formula is $\\frac{0}{0}$.'],
    ],
    formulas: [['Even root', t`\sqrt{u}: \; u \ge 0`], ['Quotient', t`\frac{p}{q}: \; q \ne 0`]],
    skills: { root: ['Find domains with roots', 'the shadow on the horizontal axis'], quotient: ['Find domains with denominators', 'the shadow on the horizontal axis'], range: ['Find a range', 'the shadow on the vertical axis'] },
  },
  piecewise: {
    summary: 'A piecewise function uses different rules on different parts of the line. Every input belongs to exactly one rule, so first find the rule, then compute.',
    connection: [t`f(x) = ${cases([t`@x:left{x + 2}`, 'x < 1'], [t`@y:right{k - x}`, t`x \ge 1`])}`, 'Move the probe across 1 and the rule changes. The coral gap closes only when both rules agree at the border.'],
    steps: [
      [t`f(-1): \; -1 < 1 \Rightarrow @x:left{-1 + 2} = 1`, 'Compare the input with the border. That picks the rule.', { k: 6, x: -1 }, ['left', 'probe']],
      [t`f(3): \; 3 \ge 1 \Rightarrow @y:right{6 - 3} = 3`, 'The other side uses the other rule. Never use both.', { k: 6, x: 3 }, ['right', 'probe']],
      [t`f(1) = @y:right{6 - 1} = 5`, 'At the border, the sign $\\ge$ says which rule owns the point: a filled point. The other rule ends in an open one.', { k: 6, x: 1 }, ['right', 'probe', 'gap']],
      [t`@x:left{1 + 2} = @y:right{k - 1} \Rightarrow k = 4`, 'The pieces join when both rules give the same value at the border.', { k: 4, x: 1 }, ['left', 'right']],
      [t`|x| = ${cases(['-x', 'x < 0'], ['x', t`x \ge 0`])}`, 'You already know a piecewise function. The absolute value flips negative inputs and keeps the others.', { k: 4, x: 0 }],
    ],
    pitfalls: [
      [t`f(2) = (2 + 2) + (6 - 2) = 8`, t`f(2) = 6 - 2 = 4`, 'The rules are alternatives, not terms of a sum.', 'A function gives one output, from one rule.'],
      [t`|x| = \pm x`, t`|x| = -x \text{ only when } x < 0`, 'The minus sign makes a negative input positive.', '$|-5| = -(-5) = 5$.'],
    ],
    formulas: [['Absolute value', t`|x| = ${cases(['-x', 'x < 0'], ['x', t`x \ge 0`])}`]],
    skills: { evaluate: ['Evaluate piecewise functions', 'a probe that changes rules at the border'], join: ['Make the pieces meet', 'the gap at the border'], model: ['Build and read piecewise models', 'a probe that changes rules at the border'], absolute: ['Rewrite absolute values piecewise', 'two rays that meet in a corner'] },
  },
  'rate-of-change': {
    summary: 'Average rate of change is the slope of the line through two points of a graph. It is the bridge from slopes of lines to calculus.',
    connection: [t`@m:secant{\frac{@y:rise{f(b) - f(a)}}{@x:run{b - a}}}`, 'Rise and run belong to the curve’s two points. Their ratio is the slope of the emerald line, whatever the curve does in between.'],
    steps: [
      [t`@x:run{b - a}, \quad @y:rise{f(b) - f(a)}`, 'Choose two inputs. Measure how far apart the inputs are, then the outputs.', { a: -1, b: 3 }, ['run', 'rise']],
      [t`@m:secant{\frac{@y:rise{\Delta y}}{@x:run{\Delta x}}}`, 'Their ratio says how much the output changed per unit of input, on average. The line through both points is a secant line.', { a: -1, b: 3 }, ['secant']],
      [t`f(b) = f(a) \Rightarrow @m:secant{0}`, 'An average hides detail. The rate can be 0 even though the curve moved.', { a: -2, b: 2 }, ['secant']],
      [t`x_1 < x_2 \Rightarrow f(x_1) < f(x_2)`, 'On an interval where this always holds, $f$ is increasing. Then every secant slope there is positive.', { a: 2, b: 3.5 }],
      [t`\frac{f(x + h) - f(x)}{h}`, 'Name the second input $x + h$. Pull it closer and the secant settles into the direction of the curve itself. Calculus starts here.', { a: 1, b: 1.2 }, ['secant']],
    ],
    pitfalls: [
      [t`\frac{f(b) - f(a)}{a - b}`, t`\frac{f(b) - f(a)}{b - a}`, 'Subtract in the same order above and below.', 'For $f(x) = x$ the rate must be 1, not $-1$.'],
      [t`60 \text{ km/h there}, 40 \text{ back} \Rightarrow 50 \text{ on average}`, t`\frac{\text{total distance}}{\text{total time}} = 48`, 'You spend more time at the slower speed.', 'Over 120 km each way: 240 km in $2 + 3 = 5$ hours.'],
    ],
    formulas: [['Average rate of change', t`\frac{f(b) - f(a)}{b - a}`]],
    skills: { average: ['Compute average rates of change', 'the secant line through two points'], quotient: ['Simplify difference quotients', 'a secant line whose points move together'], monotone: ['Find where a function increases', 'a curve that climbs or falls'], model: ['Interpret rates in context', 'the secant line through two points'] },
  },
  composition: {
    summary: 'Composition feeds the output of one function into another. The inner function works first, and the outer one never sees $x$ itself.',
    connection: [t`@x:in{x} \to @A:inner{g(x)} \to @y:out{f(g(x))}`, 'Follow the path: up to $g$, across to the line $y = x$, which turns the output into a new input, and on to $f$.'],
    steps: [
      [t`(f \circ g)(x) = @y:out{f}(@A:inner{g(x)})`, 'Read it from the inside out. Here $g(x) = x - 1$ and $f(u) = \\frac{1}{2}u^2$.', { x: 3, c: 1 }, ['in', 'inner']],
      [t`@A:inner{g(3)} = 2`, 'First $g$ acts on the input.', { x: 3, c: 1 }, ['inner']],
      [t`@y:out{f(2)} = 2`, 'Then $f$ acts on that result.', { x: 3, c: 1 }, ['out']],
      [t`f(g(x)) = \tfrac{1}{2}(@A:inner{x - 1})^2`, 'For a formula, put the whole expression $g(x)$ in place of the input of $f$.', { x: -1, c: 1 }, ['inner', 'whole']],
      [t`g(f(x)) = \tfrac{1}{2}x^2 - 1`, 'The other order gives another function. Socks before shoes is not shoes before socks.', { x: 2, c: 1 }],
    ],
    pitfalls: [
      [t`f(g(x)) = f(x) \cdot g(x)`, t`f(g(x)): \text{ first } g, \text{ then } f`, 'The small circle is not a multiplication dot.', 'With $f(x) = g(x) = x + 1$: $f(g(0)) = 2$, but $f(0)g(0) = 1$.'],
      [t`f(x) = x^2, \; g(x) = \sqrt{x}: \text{ domain of } f \circ g \text{ is } \mathbb{R}`, t`f(g(x)) = x \text{ with } x \ge 0`, 'The input must get through $g$ first. Simplifying does not remove that condition.', '$g(-4)$ is not a real number, so $f$ never receives anything.'],
    ],
    formulas: [['Composition', t`(f \circ g)(x) = f(g(x))`], ['Domain', t`x \in D_g \text{ and } g(x) \in D_f`]],
    skills: { evaluate: ['Evaluate compositions', 'the path through two graphs'], formula: ['Build a formula for a composition', 'the path through two graphs'], domain: ['Find the domain of a composition', 'an input that must pass two gates'], decompose: ['Split a function into two', 'the path through two graphs'] },
  },
  transformations: {
    summary: 'Four numbers move, stretch and flip any graph. Changes outside $f$ act on outputs, as you expect. Changes inside act on inputs, in the opposite way.',
    connection: [t`y = @y:a{a}\,f(@x:b{b}(x - @x:h{h})) + @A:k{k}`, 'The gray curve is the parent $\\sqrt{x}$. The amber corner sits at $(h, k)$. The other two numbers stretch the curve from there.'],
    steps: [
      [t`y = f(x) + @A:k{k}`, 'Adding outside lifts every output by $k$.', { a: 1, b: 1, h: 0, k: 2 }, ['k', 'curve']],
      [t`y = f(x - @x:h{h})`, 'Subtracting inside moves the graph to the right. The new graph needs an input that is $h$ larger to reach the same output.', { a: 1, b: 1, h: 2, k: 0 }, ['h', 'curve']],
      [t`y = @y:a{a} f(x)`, 'Multiplying outside stretches vertically. A negative $a$ also flips the graph over the horizontal axis.', { a: -2, b: 1, h: 0, k: 0 }, ['curve']],
      [t`y = f(@x:b{b}x)`, 'Multiplying inside squeezes horizontally by the factor $b$. A negative $b$ flips left and right.', { a: 1, b: -2, h: 0, k: 0 }, ['curve']],
      [t`(x, y) \to \left(\tfrac{x}{b} + h, \; a y + k\right)`, 'All together: each point of the parent goes here. Stretch and flip first, shift last.', { a: 2, b: 1, h: -2, k: -1 }, ['curve', 'parent']],
    ],
    pitfalls: [
      [t`y = f(x + 3): \text{ 3 to the right}`, t`y = f(x + 3): \text{ 3 to the left}`, 'Inside changes act on the input, before $f$ does.', 'For $f(x) = x^2$, the vertex of $(x + 3)^2$ is where $x + 3 = 0$, at $-3$.'],
      [t`y = f(2x - 6): \text{ 6 to the right}`, t`y = f(2(x - 3)): \text{ 3 to the right}`, 'Factor out the inside coefficient before reading the shift.', 'The corner of $\\sqrt{2x - 6}$ is at $2x = 6$, so $x = 3$.'],
    ],
    formulas: [['General form', t`y = a f(b(x - h)) + k`], ['Even', t`f(-x) = f(x)`], ['Odd', t`f(-x) = -f(x)`]],
    skills: { write: ['Write a transformed formula', 'a graph and its ghost parent'], track: ['Track a point through a transformation', 'a graph and its ghost parent'], describe: ['Describe a transformation', 'a graph and its ghost parent'], symmetry: ['Test for even and odd', 'a graph that matches its mirror image'] },
  },
  inverses: {
    summary: 'An inverse function undoes the original: it takes the output back to the input. On the graph, inputs and outputs trade places, which is a reflection in the line $y = x$.',
    connection: [t`@x:p{(a, b)} \text{ on } f \iff @y:q{(b, a)} \text{ on } f^{-1}`, 'Fold the plane along the diagonal. The cyan point lands exactly on the amber one.'],
    steps: [
      [t`f(@x{a}) = @y{b} \iff f^{-1}(@y{b}) = @x{a}`, 'The inverse answers the backward question: which input gave this output?', { a: 2, fold: 0 }, ['p', 'f']],
      [t`@x:p{(a, b)} \to @y:q{(b, a)}`, 'Swapping coordinates reflects every point in the line $y = x$.', { a: 2, fold: 1 }, ['p', 'q', 'mirror']],
      [t`f(x_1) = f(x_2) \Rightarrow x_1 = x_2`, 'The backward question needs one answer, so no output may occur twice. No horizontal line may meet the graph twice. That is why this parabola is cut at $x = 0$.', { a: 1, fold: 0 }, ['f']],
      [t`y = \tfrac{1}{2}x^2 - 1 \;\to\; x = \tfrac{1}{2}y^2 - 1`, 'To find the formula, swap $x$ and $y$, then solve for $y$.', { a: 2.5, fold: 1 }, ['inv']],
      [t`f^{-1}(x) = \sqrt{2x + 2}`, 'Take the positive root, since the original inputs were not negative. Check: $f(f^{-1}(x)) = x$.', { a: 2.5, fold: 1 }, ['inv']],
    ],
    pitfalls: [
      [t`f^{-1}(x) = \frac{1}{f(x)}`, t`f^{-1}(f(x)) = x`, 'This $-1$ is part of the name, not an exponent.', 'For $f(x) = 2x$ the inverse is $\\frac{x}{2}$, not $\\frac{1}{2x}$.'],
      [t`f(x) = x^2 \Rightarrow f^{-1}(x) = \sqrt{x} \text{ for all } x`, t`f(x) = x^2, \; x \ge 0`, 'The full parabola is not one-to-one. Restrict it first.', '$\\sqrt{(-3)^2} = 3$, not $-3$.'],
    ],
    formulas: [['Inverse', t`f^{-1}(f(x)) = x, \quad f(f^{-1}(x)) = x`], ['Domain and range', t`D_{f^{-1}} = R_f, \quad R_{f^{-1}} = D_f`]],
    skills: { find: ['Find an inverse formula', 'the plane folded along y = x'], evaluate: ['Evaluate an inverse', 'reading a graph from output to input'], oneone: ['Decide whether an inverse exists', 'a horizontal line that scans a graph'], domain: ['Find the domain of an inverse', 'the plane folded along y = x'] },
  },
};
