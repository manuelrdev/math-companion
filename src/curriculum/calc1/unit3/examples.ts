import { el, fig, t, type ExampleDef } from '../../authoring';

const PI = Math.PI;
/** x³ + y³ = 6xy, traced by the direction angle a (so y = x·tan a). */
const folium = (a: number) => { const [c, s] = [Math.cos(a), Math.sin(a)], r = (6 * c * s) / (c ** 3 + s ** 3); return [r * c, r * s] as const; };

export const examples: Record<string, ExampleDef[]> = {
  'chain-rule': [
    { level: 'basic', q: t`Differentiate $f(x) = (x^2 + 1)^3$.`,
      fig: fig([-2, 2, -12, 16], [[0, el.fn('f', 'output', '(x^2+1)^3', 'f')], [3, el.fn('d', 'slope', '6x(x^2+1)^2', { label: 'f′', dashed: true })]]),
      steps: [['Name the parts', t`u = x^2 + 1, \quad y = u^3`, 'Inner and outer function.'], ['Both derivatives', t`u' = 2x, \quad \frac{dy}{du} = 3u^2`, 'Each one is easy.'], ['Multiply', t`@m:d{f'(x) = 3(x^2+1)^2 \cdot 2x = 6x(x^2+1)^2}`, 'Put $u$ back in.']] },
    { level: 'intermediate', q: t`Differentiate $f(x) = e^{-x^2/2}$ and find where $f'$ is 0.`,
      fig: fig([-3.5, 3.5, -0.9, 1.4], [[0, el.fn('f', 'output', 'e^(-x^2/2)', 'f')], [1, el.fn('d', 'slope', '-x*e^(-x^2/2)', { label: 'f′', dashed: true })], [2, el.pt('P', 'area', [0, 1], '(0, 1)')]]),
      steps: [['Chain rule', t`@m:d{f'(x) = e^{-x^2/2} \cdot (-x)}`, 'The derivative of $-\\frac{x^2}{2}$ is $-x$.'], ['Zero', t`-xe^{-x^2/2} = 0 \Rightarrow @A:P{x = 0}`, 'The exponential is never 0. This is the bell curve, with its top at 0.']] },
    { level: 'exam', q: t`Differentiate $f(x) = \sin^2(3x)$ in two ways.`,
      fig: fig([-0.5, 3.5, -3.6, 3.6], [[0, el.fn('f', 'output', 'sin(3x)^2', 'f')], [2, el.fn('d', 'slope', '3sin(6x)', { label: 'f′', dashed: true })]], { pi: true }),
      steps: [['Three layers', t`2\sin(3x) \cdot \cos(3x) \cdot 3 = 6\sin(3x)\cos(3x)`, 'Square, sine, $3x$: one factor for each layer.'], ['Simplify', t`@m:d{f'(x) = 3\sin(6x)}`, '$2\\sin u\\cos u = \\sin 2u$.'], ['Second way', t`\sin^2(3x) = \frac{1 - \cos 6x}{2} \Rightarrow f'(x) = \frac{6\sin 6x}{2} = 3\sin 6x`, 'Lower the power first, then differentiate. Same result.']] },
  ],
  implicit: [
    { level: 'basic', q: t`Find the slope of $x^2 + y^2 = 25$ at $(3, -4)$.`,
      fig: fig([-7.5, 7.5, -5.8, 5.8], [[0, el.circle('c', 'neutral', [0, 0], 5), el.pt('P', 'input', [3, -4], '(3, −4)')], [2, el.line('T', 'slope', [3, -4], [7, -1], 'slope 3/4')]], { equal: true }),
      steps: [['Differentiate', t`2x + 2y\frac{dy}{dx} = 0 \Rightarrow \frac{dy}{dx} = -\frac{x}{y}`, 'The term $y^2$ brings a factor $\\frac{dy}{dx}$.'], ['Point', t`-\frac{3}{-4} = @m:T{\frac{3}{4}}`, 'Rising, on the lower half to the right. The picture agrees.']] },
    { level: 'intermediate', q: t`Find the tangent to $x^3 + y^3 = 6xy$ at $(3, 3)$.`,
      fig: fig([-5, 6, -4.2, 4.6], [[0, el.par('c.loop', 'neutral', folium, [-0.64, Math.PI / 2 - 1e-6]), el.par('c.tail', 'neutral', folium, [-Math.PI / 2 + 1e-6, -0.93]), el.pt('P', 'input', [3, 3], '(3, 3)')], [3, el.line('T', 'slope', [3, 3], [4, 2], 'y = 6 − x')]], { equal: true }),
      steps: [['Differentiate', t`3x^2 + 3y^2\frac{dy}{dx} = 6y + 6x\frac{dy}{dx}`, 'Product rule on the right side.'], ['Put in the point', t`27 + 27\frac{dy}{dx} = 18 + 18\frac{dy}{dx} \Rightarrow \frac{dy}{dx} = -1`, 'Numbers now make the algebra short.'], ['Line', t`@m:T{y = 6 - x}`, 'The curve is symmetric in $x$ and $y$, so slope $-1$ on the diagonal is no surprise.']] },
    { level: 'exam', q: t`Find $\frac{d^2y}{dx^2}$ for $x^2 + y^2 = r^2$ on the upper half.`,
      fig: fig([-3, 3, -0.8, 3.2], [[0, el.fn('c', 'output', (x) => (Math.abs(x) <= 2 ? Math.sqrt(4 - x * x) : NaN), 'y')], [3, el.txt('b', 'alert', [0, 0.9], 'bends down everywhere')]], { equal: true }),
      steps: [['First derivative', t`\frac{dy}{dx} = -\frac{x}{y}`, 'As before.'], ['Quotient rule', t`\frac{d^2y}{dx^2} = -\frac{y - x\frac{dy}{dx}}{y^2} = -\frac{y + \frac{x^2}{y}}{y^2}`, '$y$ still depends on $x$. Replace $\\frac{dy}{dx}$.'], ['Use the equation', t`-\frac{y^2 + x^2}{y^3} = -\frac{r^2}{y^3} @e:b{< 0}`, 'The original equation simplifies the result. For $y > 0$ the curve bends down.']] },
  ],
  logarithmic: [
    { level: 'basic', q: t`Differentiate $f(x) = x^{\sqrt{x}}$ for $x > 0$.`,
      fig: fig([-0.4, 5, -1, 9], [[0, el.fn('f', 'output', (x) => (x > 0 ? x ** Math.sqrt(x) : NaN), 'f')], [1, el.fn('l', 'area', (x) => (x > 0 ? Math.sqrt(x) * Math.log(x) : NaN), { label: 'ln f', dashed: true })]]),
      steps: [['Logarithm', t`@A:l{\ln f = \sqrt{x}\ln x}`, 'The exponent comes down.'], ['Differentiate', t`\frac{f'}{f} = \frac{\ln x}{2\sqrt{x}} + \frac{\sqrt{x}}{x} = \frac{\ln x + 2}{2\sqrt{x}}`, 'Product rule.'], ['Multiply', t`f'(x) = @y:f{x^{\sqrt{x}}} \cdot \frac{\ln x + 2}{2\sqrt{x}}`, 'The lowest point is at $\\ln x = -2$.']] },
    { level: 'intermediate', q: t`Differentiate $f(x) = \frac{(x+1)^3\sqrt{x+4}}{(x+2)^2}$ and find $f'(0)$.`,
      fig: fig([-1.4, 3, -1, 10], [[0, el.fn('f', 'output', (x) => ((x + 1) ** 3 * Math.sqrt(x + 4)) / (x + 2) ** 2, 'f')], [3, el.line('T', 'slope', [0, 0.5], [1, 1.5625], 'f′(0)')]]),
      steps: [['Logarithm', t`\ln f = 3\ln(x+1) + \tfrac{1}{2}\ln(x+4) - 2\ln(x+2)`, 'Three simple terms.'], ['Differentiate', t`\frac{f'}{f} = \frac{3}{x+1} + \frac{1}{2(x+4)} - \frac{2}{x+2}`, 'Much shorter than quotient and product rule.'], ['At 0', t`f(0) = \tfrac{1}{2}, \quad @m:T{f'(0) = \tfrac{1}{2}\left(3 + \tfrac{1}{8} - 1\right) = \tfrac{17}{16}}`, 'Multiply by the height.']] },
    { level: 'exam', q: t`Which is larger, $e^\pi$ or $\pi^e$?`,
      fig: fig([-0.4, 7, -0.9, 0.8], [[1, el.fn('g', 'output', (x) => (x > 0 ? Math.log(x) / x : NaN), 'ln x / x')], [2, el.pt('e', 'slope', [Math.E, 1 / Math.E], 'e')], [3, el.pt('p', 'alert', [PI, Math.log(PI) / PI], 'π')]]),
      steps: [['Compare logarithms', t`e^\pi > \pi^e \iff \pi > e\ln\pi \iff @y:g{\frac{\ln e}{e} > \frac{\ln\pi}{\pi}}`, 'The question becomes one about a single function.'], ['Differentiate', t`\left(\frac{\ln x}{x}\right)' = \frac{1 - \ln x}{x^2}`, 'Positive before $e$, negative after it.'], ['Conclude', t`@m:e{\frac{1}{e}} > @e:p{\frac{\ln\pi}{\pi}} \Rightarrow e^\pi > \pi^e`, 'The function is largest at $e$. Numerically: $23.14 > 22.46$.']] },
  ],
  'inverse-derivatives': [
    { level: 'basic', q: t`$f(x) = x^3 + x$. Find $(f^{-1})'(2)$.`,
      fig: fig([-3, 4, -2.4, 3], [[0, el.fn('f', 'input', 'x^3+x', 'f'), el.fn('m', 'neutral', 'x', { dashed: true, opacity: 0.4 })], [1, el.pt('P', 'input', [1, 2], '(1, 2)'), el.pt('Q', 'output', [2, 1], '(2, 1)')], [2, el.line('T', 'slope', [2, 1], [6, 2], 'slope 1/4')]], { equal: true }),
      steps: [['Partner point', t`f(1) = 2 \Rightarrow f^{-1}(2) = 1`, 'Found by trying. No formula for the inverse is needed.'], ['Reciprocal', t`f'(1) = 4 \Rightarrow @m:T{(f^{-1})'(2) = \tfrac{1}{4}}`, '$f\'(x) = 3x^2 + 1$.']] },
    { level: 'intermediate', q: t`Differentiate $f(x) = \arcsin\frac{x}{3}$.`,
      fig: fig([-4, 4, -2, 2.6], [[0, el.fn('f', 'output', (x) => (Math.abs(x) <= 3 ? Math.asin(x / 3) : NaN), 'f')], [2, el.fn('d', 'slope', (x) => (Math.abs(x) < 3 ? 1 / Math.sqrt(9 - x * x) : NaN), { label: 'f′', dashed: true })]]),
      steps: [['Chain rule', t`\frac{1}{\sqrt{1 - \frac{x^2}{9}}} \cdot \frac{1}{3}`, 'Inner function $\\frac{x}{3}$.'], ['Simplify', t`@m:d{f'(x) = \frac{1}{\sqrt{9 - x^2}}}`, 'Pull the 3 under the root: $3\\sqrt{1 - \\frac{x^2}{9}} = \\sqrt{9 - x^2}$. The slope is infinite at $x = \\pm 3$.']] },
    { level: 'exam', q: t`A screen 6 m high hangs 2 m above eye level. From what distance $x$ is the viewing angle $\theta = \arctan\frac{8}{x} - \arctan\frac{2}{x}$ largest?`,
      fig: fig([-1, 12, -1, 9], [[0, el.seg('s', 'input', [0, 2], [0, 8], '6 m'), el.seg('floor', 'neutral', [0, 0], [12, 0])], [3, el.pt('e', 'slope', [4, 0], 'x = 4'), el.seg('e.a', 'slope', [4, 0], [0, 8]), el.seg('e.b', 'slope', [4, 0], [0, 2])]], { equal: true }),
      steps: [['Differentiate', t`\frac{d\theta}{dx} = -\frac{8}{x^2 + 64} + \frac{2}{x^2 + 4}`, '$\\frac{1}{1 + 64/x^2} \\cdot \\left(-\\frac{8}{x^2}\\right) = -\\frac{8}{x^2 + 64}$, and the same with 2.'], ['Set to 0', t`2(x^2 + 64) = 8(x^2 + 4) \Rightarrow 6x^2 = 96`, 'Cross-multiply.'], ['Solve', t`@m:e{x = 4}`, 'Closer or farther, the angle gets smaller: it tends to 0 on both sides.']] },
  ],
  'linear-approximation': [
    { level: 'basic', q: t`Estimate $\sqrt{16.4}$.`,
      fig: fig([8, 26, 2.6, 5.4], [[0, el.fn('f', 'output', 'sqrt(x)', '√x'), el.pt('P', 'input', [16, 4], '(16, 4)')], [2, el.line('T', 'slope', [16, 4], [24, 5], 'slope 1/8')]]),
      steps: [['Near point', t`f(16) = @x:P{4}, \quad f'(16) = \frac{1}{2 \cdot 4} = \frac{1}{8}`, 'A square close to 16.4.'], ['Step', t`@m:T{4 + \tfrac{1}{8} \cdot 0.4 = 4.05}`, 'The true value is 4.04969…']] },
    { level: 'intermediate', q: t`Estimate $\sin 31^\circ$.`,
      fig: fig([-0.2, 1.4, -0.1, 1.1], [[0, el.fn('f', 'output', 'sin(x)', 'sin x'), el.pt('P', 'input', [PI / 6, 0.5], '30°')], [2, el.line('T', 'slope', [PI / 6, 0.5], [PI / 6 + 1, 0.5 + Math.sqrt(3) / 2], 'tangent')]]),
      steps: [['Radians', t`1^\circ = \frac{\pi}{180} \approx 0.01745`, 'The derivative formula holds only in radians.'], ['Tangent at 30°', t`@m:T{\tfrac{1}{2} + \tfrac{\sqrt{3}}{2} \cdot 0.01745 \approx 0.51511}`, 'True value: 0.51504.']] },
    { level: 'exam', q: t`The radius of a sphere is measured as 10 cm, with an error of at most 0.1 cm. Estimate the error of the volume, absolute and in percent.`,
      fig: fig([-14, 14, -11, 11], [[0, el.circle('s', 'input', [0, 0], 10), el.seg('s.r', 'input', [0, 0], [10, 0], '10')], [1, el.circle('e', 'alert', [0, 0], 10.4, { dashed: true })]], { equal: true }),
      steps: [['Differential', t`dV = 4\pi r^2\,dr = 4\pi \cdot 100 \cdot 0.1 = 40\pi \approx 126 \text{ cm}^3`, 'Think of a thin shell: surface times thickness.'], ['Relative error', t`\frac{dV}{V} = \frac{4\pi r^2\,dr}{\frac{4}{3}\pi r^3} = 3\,\frac{dr}{r}`, 'The exponent 3 appears as a factor.'], ['Percent', t`3 \cdot 1\,\% = 3\,\%`, '126 cm³ sounds like a lot, but it is only 3 % of 4189 cm³.']] },
  ],
  'related-rates': [
    { level: 'basic', q: t`Oil spreads in a circle. The radius grows at 2 m/min. How fast does the area grow when the radius is 15 m?`,
      fig: fig([-26, 26, -19, 19], [[0, el.circle('c', 'area', [0, 0], 15), el.seg('r', 'input', [0, 0], [15, 0], '15')], [1, el.vec('v', 'output', [15, 0], [21, 0], '2')]], { equal: true }),
      steps: [['Equation and derivative', t`@A:c{A = \pi r^2} \Rightarrow \frac{dA}{dt} = 2\pi r\,@y:v{\frac{dr}{dt}}`, 'True at every moment.'], ['Numbers', t`2\pi \cdot @x:r{15} \cdot @y:v{2} = 60\pi \approx 188 \text{ m}^2/\text{min}`, 'Rim times speed.']] },
    { level: 'intermediate', q: t`A balloon rises at 3 m/s from a point 40 m away from you. How fast does your viewing angle change when it is 30 m high?`,
      fig: fig([-5, 55, -6, 40], [[0, el.seg('x', 'neutral', [0, 0], [40, 0], '40'), el.seg('y', 'output', [40, 0], [40, 30], 'y = 30'), el.seg('z', 'neutral', [0, 0], [40, 30], '50')], [0, el.arc('t', 'slope', [0, 0], 9, [0, Math.atan(0.75)], 'θ')]], { equal: true }),
      steps: [['Equation', t`\tan@m:t{\theta} = \frac{@y:y{y}}{40}`, 'The horizontal distance is constant.'], ['Differentiate', t`\sec^2\theta\,\frac{d\theta}{dt} = \frac{1}{40}\frac{dy}{dt}`, 'Chain rule on the left.'], ['Numbers', t`\cos\theta = \tfrac{4}{5}: \; \frac{d\theta}{dt} = \tfrac{16}{25} \cdot \tfrac{3}{40} = 0.048 \text{ rad/s}`, 'About 2.75° per second.']] },
    { level: 'exam', q: t`Water runs out of a conical tank (radius 3 m, height 6 m, point down) at 2 m³/min. How fast does the level fall when it is 4 m deep?`,
      fig: fig([-5, 5, -0.8, 6.8], [[0, el.poly('k', 'neutral', [[0, 0], [3, 6], [-3, 6]], { filled: false }), el.poly('w', 'area', [[0, 0], [2, 4], [-2, 4]])], [1, el.seg('r', 'input', [0, 4], [2, 4], 'r = h/2'), el.seg('h', 'output', [0, 0], [0, 4], 'h')], [3, el.vec('v', 'alert', [-2.8, 4], [-2.8, 3], 'dh/dt')]], { equal: true }),
      steps: [['One variable', t`@x:r{r = \tfrac{h}{2}} \Rightarrow @A:w{V = \tfrac{1}{3}\pi\left(\tfrac{h}{2}\right)^2h = \tfrac{\pi}{12}h^3}`, 'Similar triangles: $\\frac{r}{h} = \\frac{3}{6}$.'], ['Differentiate', t`\frac{dV}{dt} = \tfrac{\pi}{4}h^2\,\frac{dh}{dt}`, 'With respect to time.'], ['Numbers', t`-2 = \tfrac{\pi}{4} \cdot 16 \cdot \frac{dh}{dt} \Rightarrow @e:v{\frac{dh}{dt} = -\frac{1}{2\pi} \approx -0.16 \text{ m/min}}`, 'The volume shrinks, so both rates are negative.']] },
  ],
};
