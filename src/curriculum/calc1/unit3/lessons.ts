import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'chain-rule': {
    summary: 'When one quantity drives a second, and the second drives a third, the rates multiply. Gears do exactly this.',
    connection: [t`\frac{dy}{dx} = @m:mid{\frac{dy}{du}} \cdot @x:first{\frac{du}{dx}}`, 'Turn the cyan gear. The middle one is smaller, so it turns faster by a fixed factor. The amber one multiplies that by its own factor.'],
    steps: [
      [t`y = f(u), \quad u = g(x)`, 'An inner function $g$ and an outer function $f$.', { p: 2, q: 1.5, turn: 0.2 }, ['first', 'mid', 'last']],
      [t`\Delta u \approx g'(x)\,\Delta x`, 'The first link: how fast $u$ moves when $x$ moves.', { p: 2, q: 1.5, turn: 0.5 }, ['first', 'mid']],
      [t`\Delta y \approx f'(u)\,\Delta u \approx f'(g(x))\,g'(x)\,\Delta x`, 'The second link acts on the result of the first.', { p: 2, q: 1.5, turn: 0.5 }, ['mid', 'last']],
      [t`\frac{d}{dx}f(g(x)) = f'(g(x)) \cdot g'(x)`, 'Outer derivative, with the inside left alone, times inner derivative.'],
      [t`\frac{d}{dx}\sin(x^3) = \cos(x^3) \cdot 3x^2`, 'Outside: sine to cosine. Inside: stays $x^3$. Then multiply by $3x^2$.'],
    ],
    pitfalls: [
      [t`((3x+1)^5)' = 5(3x+1)^4`, t`5(3x+1)^4 \cdot 3`, 'Do not forget the inner derivative.', 'For $(3x)^2 = 9x^2$ the slope is $18x$, not $2 \\cdot 3x$.'],
      [t`(\sin(x^2))' = \cos(2x)`, t`\cos(x^2) \cdot 2x`, 'The inside stays as it is. Its derivative is a separate factor.', 'At $x = 0$ the wrong formula gives 1, but $\\sin(x^2)$ has a lowest point there.'],
    ],
    formulas: [['Chain rule', t`(f \circ g)' = (f' \circ g) \cdot g'`], ['Power version', t`(u^n)' = nu^{n-1}u'`]],
    skills: { power: ['Differentiate powers of functions', 'three linked gears'], outer: ['Differentiate other compositions', 'three linked gears'], table: ['Use the chain rule with values', 'three linked gears'], nested: ['Combine it with other rules', 'three linked gears'] },
  },
  implicit: {
    summary: 'A curve can have a tangent even if it is not the graph of one function. Differentiate the equation as it stands and treat y as a function of x.',
    connection: [t`x^2 - xy + y^2 = 3 \;\Rightarrow\; @m:tangent{\frac{dy}{dx}} = \frac{2@x:P{x} - @y:P{y}}{@x:P{x} - 2@y:P{y}}`, 'Move the point around the curve. The slope needs both coordinates, because one $x$ can belong to two points.'],
    steps: [
      [t`x^2 - xy + y^2 = 3`, 'Solving for $y$ would give two messy functions. There is no need to.', { s: 0.6 }, ['curve']],
      [t`\frac{d}{dx}y^2 = 2y\,\frac{dy}{dx}`, 'By the chain rule: $y$ depends on $x$, so every derivative of a $y$-term brings a factor $\\frac{dy}{dx}$.'],
      [t`2x - \left(y + x\frac{dy}{dx}\right) + 2y\frac{dy}{dx} = 0`, 'Differentiate both sides. The middle term needs the product rule.', { s: 0.6 }, ['P', 'tangent']],
      [t`\frac{dy}{dx} = \frac{2x - y}{x - 2y}`, 'Collect the terms with $\\frac{dy}{dx}$ and solve. This is always a linear equation.', { s: 0.6 }, ['tangent']],
      [t`2x = y: \text{ level}, \quad x = 2y: \text{ vertical}`, 'The top and the bottom of the curve, and its right and left ends.', { s: 1.05 }, ['tangent']],
    ],
    pitfalls: [
      [t`\frac{d}{dx}y^3 = 3y^2`, t`\frac{d}{dx}y^3 = 3y^2\frac{dy}{dx}`, 'You differentiate with respect to $x$, not $y$.', 'If $y = x^2$, then $y^3 = x^6$ has derivative $6x^5 = 3x^4 \\cdot 2x$.'],
      [t`\frac{d}{dx}(xy) = \frac{dy}{dx}`, t`\frac{d}{dx}(xy) = y + x\frac{dy}{dx}`, 'It is a product of two functions of $x$.', 'With $y = x$ the left side is $(x^2)\' = 2x$, not 1.'],
    ],
    formulas: [['Key step', t`\frac{d}{dx}f(y) = f'(y)\frac{dy}{dx}`], ['Circle', t`x^2 + y^2 = r^2 \Rightarrow \frac{dy}{dx} = -\frac{x}{y}`]],
    skills: { slope: ['Find slopes on curves', 'a point on a tilted ellipse'], formula: ['Solve for dy/dx', 'a point on a tilted ellipse'], tangent: ['Find tangent lines', 'a point on a tilted ellipse'] },
  },
  logarithmic: {
    summary: 'Logarithms turn products into sums and powers into products. So take the logarithm first, differentiate the easy result, and multiply back.',
    connection: [t`@y:curve{y'} = @y:curve{y} \cdot @A:log{(\ln y)'}`, 'The amber curve is $y = x^x$, the violet one its logarithm. At each $x$, the slope of the amber curve is its height times the slope of the violet one.'],
    steps: [
      [t`y = x^x \Rightarrow @A:log{\ln y = x\ln x}`, 'The variable is in the base and in the exponent, so neither the power rule nor the exponential rule applies.', { x: 1.5 }, ['curve', 'log']],
      [t`\frac{y'}{y} = \ln x + 1`, 'Differentiate both sides. The left side is a chain rule, the right side a product rule.', { x: 1.5 }, ['logT']],
      [t`y' = @y:curve{x^x}(\ln x + 1)`, 'Multiply by $y$ and write it with $x$.', { x: 1.5 }, ['curveT']],
      [t`y' = 0 \iff x = \tfrac{1}{e}`, 'Both curves have their lowest point at the same place.', { x: 0.37 }, ['curveT', 'logT']],
      [t`y = \frac{u^a v^b}{w^c}: \; \frac{y'}{y} = a\frac{u'}{u} + b\frac{v'}{v} - c\frac{w'}{w}`, 'For long products and quotients this is much shorter than the usual rules.'],
    ],
    pitfalls: [
      [t`(x^x)' = x \cdot x^{x-1}`, t`(x^x)' = x^x(\ln x + 1)`, 'The exponent is not constant.', 'At $x = 1$ both give 1, but at $x = 2$ the first gives 4 and the true slope is $4(\\ln 2 + 1) \\approx 6.77$.'],
      [t`\ln(u + v) = \ln u + \ln v`, t`\ln(uv) = \ln u + \ln v`, 'The method helps with products, not with sums.', '$\\ln(1 + 1) = \\ln 2$, but $\\ln 1 + \\ln 1 = 0$.'],
    ],
    formulas: [['Logarithmic derivative', t`(\ln y)' = \frac{y'}{y}`], ['Variable power', t`(u^v)' = u^v\left(v'\ln u + v\frac{u'}{u}\right)`]],
    skills: { variable: ['Differentiate variable powers', 'a curve and its logarithm'], product: ['Handle long products', 'a curve and its logarithm'], choose: ['Choose the right rule', 'a curve and its logarithm'] },
  },
  'inverse-derivatives': {
    summary: 'The inverse graph is a mirror image. Mirroring swaps rise and run, so the slope becomes its reciprocal.',
    connection: [t`(f^{-1})'(@y:P{b}) = \frac{1}{f'(@x:P{a})}, \quad b = f(a)`, 'The two slope triangles are mirror images. What is the run of one is the rise of the other.'],
    steps: [
      [t`f(@x:P{a}) = @y:P{b} \iff f^{-1}(b) = a`, 'Each point $(a, b)$ has the partner $(b, a)$.', { a: 1.4 }, ['P', 'Q']],
      [t`f(f^{-1}(x)) = x \Rightarrow f'(f^{-1}(x)) \cdot (f^{-1})'(x) = 1`, 'Differentiate with the chain rule.', { a: 1.4 }, ['P', 'Q']],
      [t`(f^{-1})'(x) = \frac{1}{f'(f^{-1}(x))}`, 'Solve. Note the point: the slope of $f$ is taken at $a$, not at $b$.', { a: 2 }, ['P', 'Q']],
      [t`y = \arctan x: \; \tan y = x \Rightarrow \sec^2 y \cdot y' = 1 \Rightarrow y' = \frac{1}{1 + x^2}`, 'Because $\\sec^2 y = 1 + \\tan^2 y$. The angles are gone.'],
      [t`(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}, \quad (\arccos x)' = -\frac{1}{\sqrt{1 - x^2}}`, 'The same method with $\\cos y = \\sqrt{1 - \\sin^2 y}$.'],
    ],
    pitfalls: [
      [t`(f^{-1})'(3) = \frac{1}{f'(3)}`, t`(f^{-1})'(3) = \frac{1}{f'(f^{-1}(3))}`, 'First find the $a$ with $f(a) = 3$.', 'For $f(x) = x^3$: $(f^{-1})\'(8) = \\frac{1}{f\'(2)} = \\frac{1}{12}$, not $\\frac{1}{192}$.'],
      [t`(\arcsin x)' = \arccos x`, t`(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}`, 'The rule for the sine does not carry over to its inverse.', 'At 0, $\\arccos 0 = \\frac{\\pi}{2}$, but the slope of arcsin is 1.'],
    ],
    formulas: [['Inverse', t`(f^{-1})'(b) = \frac{1}{f'(a)}, \; b = f(a)`], ['Inverse trig', t`(\arctan x)' = \frac{1}{1 + x^2}, \; (\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}`]],
    skills: { value: ['Find a slope of an inverse', 'two mirrored slope triangles'], trig: ['Differentiate inverse trig functions', 'two mirrored slope triangles'], mixed: ['Combine with other rules', 'two mirrored slope triangles'] },
  },
  'linear-approximation': {
    summary: 'Near the point of contact, the tangent is almost the curve. So use the line, which is easy to compute, in place of the function.',
    connection: [t`f(a + @x:dx{dx}) \approx f(a) + \underbrace{f'(a)\,@x:dx{dx}}_{@m:dy{dy}}`, 'The emerald step is the change along the tangent, the coral piece is the error. Halve $dx$, and the error drops to about a quarter.'],
    steps: [
      [t`@m:tangent{L(x)} = f(a) + f'(a)(x - a)`, 'The linearization of $f$ at $a$: simply the tangent line.', { a: 4, dx: 3 }, ['tangent']],
      [t`\sqrt{4.1} \approx \sqrt{4} + \frac{1}{2\sqrt{4}} \cdot 0.1 = 2.025`, 'Choose an $a$ near the target where everything is easy.', { a: 4, dx: 0.5 }, ['tangent', 'dx']],
      [t`@m:dy{dy} = f'(a)\,@x:dx{dx}`, 'The differential: the change along the tangent.', { a: 4, dx: 3 }, ['dy', 'dx']],
      [t`\Delta y - dy = @e:error{\text{error}}`, 'It shrinks like $dx^2$, much faster than $dx$ itself.', { a: 4, dx: 1.5 }, ['error']],
      [t`V = s^3: \; \frac{dV}{V} = 3\,\frac{ds}{s}`, 'Errors in measurement: 1 % in the side of a cube becomes about 3 % in its volume.'],
    ],
    pitfalls: [
      [t`\sqrt{9.2} \approx 3 + \tfrac{1}{6} \cdot 9.2`, t`3 + \tfrac{1}{6} \cdot 0.2 \approx 3.033`, 'Multiply the slope by the step $x - a$, not by $x$.', '$3 + 1.53 = 4.53$ is far too large, because $4.53^2 \\approx 20.5$.'],
      [t`\sqrt{30} \approx 2 + \tfrac{1}{4} \cdot 26 = 8.5`, t`5 + \tfrac{1}{10} \cdot 5 = 5.5`, 'The method works only near $a$. Choose a closer square.', 'The true value is about 5.48.'],
    ],
    formulas: [['Linearization', t`L(x) = f(a) + f'(a)(x - a)`], ['Differential', t`dy = f'(x)\,dx`]],
    skills: { estimate: ['Estimate values', 'a tangent that stands in for a curve'], linearize: ['Find linearizations', 'a tangent that stands in for a curve'], differential: ['Estimate errors', 'a tangent that stands in for a curve'] },
  },
  'related-rates': {
    summary: 'Two quantities are tied together by an equation. When one changes with time, the other must follow. Differentiate the equation with respect to time to find out how fast.',
    connection: [t`@x:first{x}^2 + @y:second{y}^2 = L^2 \;\Rightarrow\; 2x@x:first{\frac{dx}{dt}} + 2y@y:second{\frac{dy}{dt}} = 0`, 'Run the ladder first. The foot slides at constant speed, but the top falls faster and faster. Then try the balloon and the tank.'],
    steps: [
      [t`\text{1. Draw, and name what changes}`, 'A name for each changing quantity. Fixed quantities get their numbers.', { kind: 1, t: 0.3 }, ['first', 'second']],
      [t`x^2 + y^2 = 25`, '2. Find an equation that is true at every moment.', { kind: 1, t: 0.5 }, ['first', 'second', 'body']],
      [t`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`, '3. Differentiate with respect to time. Every variable brings its own rate.', { kind: 1, t: 0.5 }, ['first', 'second']],
      [t`x = 3, \; y = 4, \; \frac{dx}{dt} = 1: \; \frac{dy}{dt} = -\frac{3}{4}`, '4. Only now put in the numbers of the moment.', { kind: 1, t: 0.5 }, ['first', 'second']],
      [t`V = \tfrac{1}{3}\pi r^2h, \; r = \tfrac{h}{2} \Rightarrow V = \tfrac{\pi}{12}h^3`, 'In the tank, similar triangles remove one variable before you differentiate.', { kind: 3, t: 0.6 }, ['second', 'body']],
    ],
    pitfalls: [
      [t`3^2 + y^2 = 25 \Rightarrow 2y\frac{dy}{dt} = 0`, t`x^2 + y^2 = 25 \Rightarrow 2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`, 'If you put in the number too early, you freeze the motion.', 'The wrong line says the top does not move, although the foot does.'],
      [t`\frac{dV}{dt} = 4\pi r^2`, t`\frac{dV}{dt} = 4\pi r^2\,\frac{dr}{dt}`, 'The derivative is with respect to time, so the chain rule adds a rate.', 'The units show it: area times speed gives volume per time.'],
    ],
    formulas: [['Method', t`\text{draw} \to \text{equation} \to \frac{d}{dt} \to \text{numbers}`], ['Sphere', t`V = \tfrac{4}{3}\pi r^3, \; \frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}`]],
    skills: { pythagoras: ['Rates in right triangles', 'a sliding ladder'], volume: ['Rates of volumes', 'a balloon and a tank'], similar: ['Use similar triangles', 'a balloon and a tank'] },
  },
};
