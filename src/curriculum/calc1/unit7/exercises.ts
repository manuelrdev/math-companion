import { bank, co, ex, F as ev, family, fr, num, nz, one, pick, poly, proof, sg, t, tx, type ExerciseSet } from '../../authoring';
import { area, near, pi, slopeAt } from '../numeric';

type S = [string, string][];
const POS: [number, number] = [0.3, 4];
const anti = (src: string, dom?: [number, number]) => ex(src, { upToConstant: true, ...(dom ? { domain: { x: dom } } : {}) });
const on = (src: string, dom: [number, number]) => ex(src, { domain: { x: dom } });
/** y solves y' = rate(x, y) and starts at y(x0) = y0. */
const solves = (y: string, rate: (x: number, y: number) => number, x0: number, y0: number, xs: number[]) => { const f = ev(y); return near(f(x0), y0) && xs.every((x) => near(slopeAt(f, x), rate(x, f(x)), 1e-5)); };
/** Limits that settle slowly: follow the ratio along x = e^s. */
const settles = (f: (x: number) => number, L: number, s = 600, e = 0.01) => Math.abs(f(Math.exp(s)) - L) < e;

// ---------------------------------------------------------- ln as an integral

const reciprocal = family('area', (r) => { const a = r.int(1, 4); return [r.int(1, 6), a, a * r.int(2, 5)]; }, (k, a, b) => ({
  q: t`Find $\displaystyle\int_{${a}}^{${b}} \frac{${k}}{x}\,dx$ exactly.`, a: num(`${co(k)}ln(${b / a})`), h: [t`The area under $\frac{1}{x}$ is a logarithm.`, t`$\int \frac{${k}}{x}\,dx = ${co(k)}\ln|x| + C$.`], s: [[t`${co(k)}\ln ${b} - ${k === 1 ? '' : k}\ln ${a} = ${co(k)}\ln ${b / a}`, 'The quotient of the limits is all that matters.']], check: ['integral', `${k}/x`, `${a}`, `${b}`],
}));
const logLinear = family('integrate', (r) => { const a = r.int(2, 5), b = r.int(1, 4); return [a, b, r.int(1, 4)]; }, (a, b, n) => ({
  q: t`Find $\displaystyle\int_0^{${n}} \frac{dx}{${tx(poly([a, b]))}}$ exactly.`, a: num(`ln(${fr(a * n + b, b)})/${a}`), h: [t`Substitute $u = ${tx(poly([a, b]))}$.`, t`$du = ${a}\,dx$, so a factor $\frac{1}{${a}}$ appears.`], s: [[t`\frac{1}{${a}}\left[\ln|${tx(poly([a, b]))}|\right]_0^{${n}}`, 'Derivative over function, up to a constant.'], [t`\frac{1}{${a}}(\ln ${a * n + b} - \ln ${b}) = ${tx(`ln(${fr(a * n + b, b)})/${a}`)}`, 'Evaluate.']], check: ['integral', `1/(${a}x + ${b})`, '0', `${n}`],
}));
const logQuad = family('integrate', (r) => [r.int(1, 7), r.int(1, 9)], (k, c) => {
  const G = k === 2 ? `ln(x^2 + ${c})` : k % 2 ? `${co(k)}ln(x^2 + ${c})/2` : `${k / 2}ln(x^2 + ${c})`, f = `${co(k)}x/(x^2 + ${c})`;
  return { q: t`Find $\displaystyle\int ${tx(f)}\,dx$.`, a: anti(G), h: ['Compare the top with the derivative of the bottom.', t`$(x^2 + ${c})' = 2x$.`], s: [[t`${tx(G)} + C`, t`The bottom is always positive, so no absolute value is needed.`]], check: ['anti', f] };
});
const logForms = bank('integrate', ([
  ['cos(x)/sin(x)', 'ln(abs(sin(x)))', [0.3, 2.8], t`$(\sin x)' = \cos x$ stands on top.`], ['1/(x*ln(x))', 'ln(ln(x))', [1.3, 6], t`$u = \ln x$, and $\frac{1}{x}\,dx = du$.`], ['ln(x)/x', 'ln(x)^2/2', POS, t`$u = \ln x$. The result is a power, not a logarithm.`],
  ['e^x/(1 + e^x)', 'ln(1 + e^x)', [-3, 3], t`$(1 + e^x)' = e^x$.`], ['sin(x)/(2 + cos(x))', '-ln(2 + cos(x))', [-3, 3], t`$(2 + \cos x)' = -\sin x$.`], ['sec(x)^2/tan(x)', 'ln(abs(tan(x)))', [0.2, 1.4], t`$(\tan x)' = \sec^2 x$.`],
] as [string, string, [number, number], string][]).map(([f, G, d, h]) => ({ q: t`Find $\displaystyle\int ${tx(f)}\,dx$${d[0] > 0 ? t` for ${d[0] > 1 ? '$x > 1$' : d[1] > 2 && G.includes('sin') ? t`$0 < x < \pi$` : G.includes('tan') ? t`$0 < x < \frac{\pi}{2}$` : '$x > 0$'}` : ''}.`, a: anti(G, d), h: ['Which part is the derivative of another part?', h], s: [[t`${tx(G)} + C`, h]] as S, check: ['anti', f] as const })));
const accumulate = family('area', (r) => [r.int(2, 9), r.int(2, 6)], (a, n) => ({
  q: t`$F(x) = \displaystyle\int_1^{${a}x^{${n}}} \frac{dt}{t}$ for $x > 0$. Find $F'(x)$.`, a: on(`${n}/x`, POS), h: [t`$F(x) = \ln(${a}x^{${n}})$.`, 'Use the log laws before you differentiate.'], s: [[t`F(x) = \ln ${a} + ${n}\ln x`, 'Product and power become a sum and a factor.'], [t`F'(x) = \frac{${n}}{x}`, t`The factor ${a} has no effect on the slope.`]], check: ['deriv', `ln(${a}x^${n})`],
}));
const areaFacts = bank('laws', ([
  [t`Why is $\int_2^6 \frac{dt}{t} = \int_{10}^{30} \frac{dt}{t}$?`, t`Because $\frac{6}{2} = \frac{30}{10}$, and only the quotient of the limits counts`, ['They are not equal: the second interval is longer', t`Because both intervals start with an even number`, t`Because $6 - 2$ and $30 - 10$ differ by a factor of 5`], t`Stretch by 5: five times as wide, a fifth as high.`],
  [t`What is $\int_{1/3}^{1} \frac{dt}{t}$?`, t`$\ln 3$`, [t`$-\ln 3$`, t`$\ln\frac{1}{3}$`, 'It does not exist'], t`$\ln 1 - \ln\frac{1}{3} = 0 + \ln 3$. The area is positive.`],
  [t`Rectangles show that $\ln 4 > 1$. Which sum does it?`, t`$\frac{1}{2} + \frac{1}{3} + \frac{1}{4} > 1$, with rectangles below the curve`, [t`$1 + \frac{1}{2} + \frac{1}{3} > 1$, with rectangles above the curve`, t`$\frac{1}{2} + \frac{1}{4} < 1$, with rectangles below the curve`, t`$3 \cdot \frac{1}{4} < 1$, with one rectangle`], t`Lower rectangles are smaller than the area, and already add up to $\frac{13}{12}$. So $e < 4$.`],
  [t`Is there a largest value of $\ln x$?`, t`No. $\ln 2^n = n\ln 2$ grows beyond every number`, [t`Yes, because $\frac{1}{t}$ approaches 0`, t`Yes, its limit is $e$`, 'No, but it stays below 100'], 'Each doubling adds the same area again.'],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Think of the area under the curve.', 'What happens to a region when you stretch it?'], s: [[t`\ln x = \int_1^x \frac{dt}{t}`, why]] as S })));
const logLaw = one('laws', {
  q: t`Prove $\ln(ax) = \ln a + \ln x$ for $a, x > 0$ from the derivative alone. Put the steps in order.`, a: proof([t`Fix $a$ and let $g(x) = \ln(ax)$.`, t`By the chain rule, $g'(x) = \frac{1}{ax} \cdot a = \frac{1}{x}$.`, t`So $g$ and $\ln$ have the same derivative, and $g(x) = \ln x + C$.`, t`Put $x = 1$: $\ln a = \ln 1 + C = C$.`, t`Therefore $\ln(ax) = \ln x + \ln a$.`], [t`Because $\ln$ is linear, $\ln(ax) = a\ln x$.`, t`Put $x = 0$: $C = 0$.`]),
  h: ['Compare two functions with the same derivative.', 'How do you find a constant? Put in a simple value.'], s: [[t`g' = \ln' \Rightarrow g = \ln + C`, 'This is a consequence of the mean value theorem.']],
});

// ------------------------------------------------- inverses and exponentials

const inverseSlope = family('inverse', (r): [number, number, number] => [r.int(-2, 3), r.int(1, 6), r.int(-5, 5)], (a, p, q) => {
  const b = a ** 3 + p * a + q, m = 3 * a * a + p, f = tx(poly([1, 0, p, q]));
  return { q: t`$f(x) = ${f}$ always increases. Find $(f^{-1})'(${b})$.`, a: num(fr(1, m)), h: [t`First solve $f(a) = ${b}$. A small whole number works.`, t`$a = ${a}$.`], s: [[t`f(${a}) = ${b}`, t`So the partner point is at $x = ${a}$.`], [t`f'(x) = ${tx(poly([3, 0, p]))}, \quad f'(${a}) = ${m}`, 'The slope of the original.'], [t`(f^{-1})'(${b}) = ${tx(fr(1, m))}`, 'Turn it over.']], check: () => near(1 / slopeAt((x) => x ** 3 + p * x + q, a), 1 / m) && near(a ** 3 + p * a + q, b) };
});
const expInt = family('integrate', (r) => [r.int(2, 9), nz(r, -5, 5)], (k, a) => {
  const G = k % a === 0 ? `${co(k / a)}e^(${co(a)}x)` : `${fr(k, a)}*e^(${co(a)}x)`, f = `${k}e^(${co(a)}x)`;
  return { q: t`Find $\displaystyle\int ${tx(f)}\,dx$.`, a: anti(G, [-1, 1]), h: ['Integrating divides by the inner factor.', t`Divide by $${a}$.`], s: [[t`${tx(G)} + C`, 'Check: the chain rule brings the factor back.']], check: ['anti', f] };
});
const baseInt = family('integrate', (r) => [r.int(2, 6), r.int(1, 3)], (b, n) => ({
  q: t`Find $\displaystyle\int_0^{${n}} ${b}^x\,dx$ exactly.`, a: num(`${b ** n - 1}/ln(${b})`), h: [t`$${b}^x = e^{x\ln ${b}}$.`, t`$\int ${b}^x\,dx = \frac{${b}^x}{\ln ${b}} + C$.`], s: [[t`\left[\frac{${b}^x}{\ln ${b}}\right]_0^{${n}} = \frac{${b ** n} - 1}{\ln ${b}} = \frac{${b ** n - 1}}{\ln ${b}}`, t`About ${((b ** n - 1) / Math.log(b)).toFixed(2)}.`]], check: ['integral', `${b}^x`, '0', `${n}`],
}));
const expLog = family('integrate', (r) => [r.int(2, 5), r.int(1, 3)], (n, k) => ({
  q: t`Find $\displaystyle\int_0^{\ln ${n}} e^{${k === 1 ? '' : k}x}\,dx$ exactly.`, a: num(fr(n ** k - 1, k)), h: [t`$e^{${k === 1 ? '' : k}\ln ${n}}$ is a whole number.`, t`$e^{${k === 1 ? '' : k}\ln ${n}} = ${k === 1 ? n : t`${n}^{${k}} = ${n ** k}`}$.`], s: [[k === 1 ? t`\left[e^x\right]_0^{\ln ${n}} = ${n} - 1 = ${n - 1}` : t`\left[\frac{e^{${k}x}}{${k}}\right]_0^{\ln ${n}} = \frac{${n ** k} - 1}{${k}} = ${tx(fr(n ** k - 1, k))}`, 'The logarithm and the exponential undo each other.']], check: ['integral', `e^(${k}x)`, '0', `ln(${n})`],
}));
const expSub = bank('integrate', ([
  ['e^(sqrt(x))/sqrt(x)', '2e^(sqrt(x))', t`u = \sqrt{x}, \; du = \tfrac{1}{2\sqrt{x}}\,dx`, POS], ['cos(x)*e^(sin(x))', 'e^(sin(x))', t`u = \sin x, \; du = \cos x\,dx`, [-3, 3]], ['e^(1/x)/x^2', '-e^(1/x)', t`u = \tfrac{1}{x}, \; du = -\tfrac{1}{x^2}\,dx`, POS], ['x^2*e^(-x^3)', '-e^(-x^3)/3', t`u = -x^3, \; du = -3x^2\,dx`, [-1.2, 1.5]], ['2^(ln(x))/x', '2^(ln(x))/ln(2)', t`u = \ln x, \; du = \tfrac{1}{x}\,dx`, POS],
] as [string, string, string, [number, number]][]).map(([f, G, u, d]) => ({ q: t`Find $\displaystyle\int ${tx(f)}\,dx$${d === POS ? ' for $x > 0$' : ''}.`, a: anti(G, d), h: [t`Let $u$ be the exponent.`, `$${u}$.`], s: [[u, 'The rest of the integrand is du, up to a constant.'], [t`${tx(G)} + C`, 'Integrate and go back.']] as S, check: ['anti', f] as const })));
const inverseFacts = bank('reason', ([
  [t`The graph of $f$ has slope $\frac{2}{3}$ at $(4, 7)$. What is certain about $f^{-1}$?`, t`Its slope is $\frac{3}{2}$ at $(7, 4)$`, [t`Its slope is $\frac{3}{2}$ at $(4, 7)$`, t`Its slope is $-\frac{3}{2}$ at $(7, 4)$`, t`Its slope is $\frac{2}{3}$ at $(7, 4)$`], 'The coordinates swap, and so do rise and run. The sign stays.'],
  [t`$f$ has a level tangent at $(1, 5)$ and is increasing. What happens to $f^{-1}$ at 5?`, 'Its tangent is upright, so it has no derivative there', ['Its slope is 0', 'Its slope is 1', t`$f^{-1}(5)$ does not exist`], t`$x^3$ and $\sqrt[3]{x}$ at 0 show the same thing.`],
  [t`Why is $e^{a + b} = e^ae^b$?`, t`Because $\ln(e^ae^b) = a + b$, and $\ln$ never takes a value twice`, [t`Because $(e^x)' = e^x$ for every function`, t`Because $\ln(a + b) = \ln a + \ln b$`, t`Because $e$ is irrational`], t`The law for products of $\ln$ becomes the law for sums of its inverse.`],
  [t`Which function has no inverse on its whole domain?`, t`$\cosh x$`, [t`$e^x$`, t`$x^3$`, t`$\ln x$`], t`$\cosh(-1) = \cosh 1$: one output for two inputs.`],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Flip the graph over the diagonal.', 'What happens to a point and to a slope?'], s: [[t`f(a) = b \iff f^{-1}(b) = a`, why]] as S })));
const expProof = one('reason', {
  q: t`$\ln$ has the derivative $\frac{1}{x}$, and $e^x$ is its inverse. Prove $(e^x)' = e^x$. Put the steps in order.`, a: proof([t`Let $y = e^x$. Then $\ln y = x$.`, t`Differentiate both sides with respect to $x$: $\frac{1}{y} \cdot y' = 1$.`, t`Multiply by $y$: $y' = y$.`, t`Replace $y$ by $e^x$.`], [t`By the power rule, $y' = xe^{x - 1}$.`, t`Because $\ln y = x$, $y' = \frac{1}{x}$.`]),
  h: ['Start from the inverse.', 'Use implicit differentiation.'], s: [[t`\frac{y'}{y} = 1 \Rightarrow y' = y = e^x`, t`That $y$ has a derivative at all follows from $\ln' \ne 0$.`]],
});

// ------------------------------------------------ separable differential equations

const growth = family('separate', (r) => [nz(r, -6, 9), nz(r, -5, 5)], (c, k) => {
  const y = `${co(c)}e^(${co(k)}x)`;
  return { q: t`Solve $y' = ${co(k)}y$ with $y(0) = ${c}$.`, a: ex(y, { domain: { x: [-1, 1] } }), h: ['Which functions are proportional to their own slope?', t`$y = Ae^{${co(k)}x}$.`], s: [[t`\frac{dy}{y} = ${k}\,dx \Rightarrow y = Ae^{${co(k)}x}`, 'Separate and integrate.'], [t`y(0) = A = ${c}`, 'The starting value.'], [`y = ${tx(y)}`, 'Check by differentiating.']], check: () => solves(y, (_, v) => k * v, 0, c, [-0.7, 0.4, 0.9]) };
});
const bell = family('separate', (r) => [nz(r, -3, 3), nz(r, -5, 7)], (a, c) => {
  const y = `${co(c)}e^(${co(a)}x^2)`;
  return { q: t`Solve $y' = ${co(2 * a)}xy$ with $y(0) = ${c}$.`, a: ex(y, { domain: { x: [-1.2, 1.2] } }), h: [t`Divide by $y$ and integrate the side with $x$.`, t`$\int ${co(2 * a)}x\,dx = ${co(a)}x^2 + C$.`], s: [[t`\frac{dy}{y} = ${co(2 * a)}x\,dx \Rightarrow \ln|y| = ${co(a)}x^2 + C`, 'Separate and integrate.'], [`y = ${tx(y)}`, 'The constant becomes the factor in front.']], check: () => solves(y, (x, v) => 2 * a * x * v, 0, c, [-0.9, 0.5, 1.1]) };
});
const separable = bank('separate', ([
  [t`y' = y^2`, '1', '1/(1 - x)', [-3, 0.8], (_: number, y: number) => y * y, t`-\frac{1}{y} = x + C`, 'The solution explodes at $x = 1$, although the equation looks harmless.'], [t`y' = e^{-y}`, '0', 'ln(x + 1)', [-0.7, 4], (_: number, y: number) => Math.exp(-y), t`e^y = x + C`, 'It grows forever, but more and more slowly.'],
  [t`y' = 1 + y^2`, '0', 'tan(x)', [-1.3, 1.3], (_: number, y: number) => 1 + y * y, t`\arctan y = x + C`, 'The tangent is the function whose slope is 1 plus its square.'], [t`y' = \frac{x}{y}`, '3', 'sqrt(x^2 + 9)', [-3, 3], (x: number, y: number) => x / y, t`\tfrac{1}{2}y^2 = \tfrac{1}{2}x^2 + C`, 'Take the positive root, because $y(0) = 3$.'],
  [t`y' = \cos x \cdot y`, '2', '2e^(sin(x))', [-3, 3], (x: number, y: number) => Math.cos(x) * y, t`\ln|y| = \sin x + C`, 'The factor repeats, so the solution does too.'],
] as [string, string, string, [number, number], (x: number, y: number) => number, string, string][]).map(([q, y0, y, d, f, st, why]) => ({ q: t`Solve $${q}$ with $y(0) = ${y0}$.`, a: ex(y, { domain: { x: d } }), h: [t`Bring all $y$ to one side, together with $dy$.`, `$${st}$.`], s: [[st, 'Integrate both sides.'], [`y = ${tx(y)}`, why]] as S, check: () => solves(y, f, 0, Number(y0), [d[0] * 0.6, d[1] * 0.4, d[1] * 0.8]) })));
const multiply = family('model', (r) => { const s = r.int(1, 5); return [100 * r.int(1, 9), r.int(2, 4), s, s * r.int(2, 4)]; }, (A, m, s, T) => ({
  q: t`A culture of ${A} bacteria grows in proportion to its size. After ${s} hour${s === 1 ? '' : 's'} there are ${A * m}. How many are there after ${T} hours?`, a: num(A * m ** (T / s)), h: ['In equal times, the number grows by equal factors.', t`${T} hours are ${T / s} periods of ${s} hour${s === 1 ? '' : 's'}.`], s: [[t`k = \frac{\ln ${m}}{${s}}, \quad y = ${A}e^{kt}`, 'From the two known values.'], [t`y(${T}) = ${A} \cdot ${m}^{${T / s}} = ${A * m ** (T / s)}`, 'The number $e$ cancels.']], check: () => near(A * Math.exp((Math.log(m) / s) * T), A * m ** (T / s)),
}));
const halfLife = family('model', (r) => [r.int(3, 40), r.pick([10, 20, 30, 40, 5])], (H, p) => ({
  q: t`A substance has a half-life of ${H} years. After how many years is ${p}% left? Give an exact answer or a decimal.`, a: num(`${H}*ln(${fr(100, p)})/ln(2)`, 0.02), h: [t`$y = y_0 e^{-kt}$ with $k = \frac{\ln 2}{${H}}$.`, t`Solve $e^{-kt} = ${tx(fr(p, 100))}$.`], s: [[t`-kt = \ln ${tx(fr(p, 100))} \Rightarrow t = \frac{${H}\ln ${tx(fr(100, p))}}{\ln 2}`, 'Take logarithms.'], [t`t \approx ${((H * Math.log(100 / p)) / Math.LN2).toFixed(2)}`, t`Check: $\left(\frac{1}{2}\right)^{t/${H}} \approx ${p / 100}$.`]], check: () => near(0.5 ** (ev(`${H}*ln(${fr(100, p)})/ln(2)`)(0) / H), p / 100),
}));
const cooling = family('model', (r) => [r.int(15, 25), 8 * r.int(5, 9), r.int(4, 15), r.int(2, 3)], (T, D, m, n) => ({
  q: t`Soup at ${T + D} °C stands in a room at ${T} °C. After ${m} minutes it is at ${T + D / 2} °C. How many minutes after the start is it at ${T + D / 2 ** n} °C?`, a: num(m * n), h: ['Look at the difference from the room temperature.', t`The difference goes from ${D} to ${D / 2} in ${m} minutes. It halves.`], s: [[t`y - ${T} = ${D}e^{-kt}, \quad e^{-${m}k} = \tfrac{1}{2}`, 'Newton’s law of cooling.'], [t`${D / 2 ** n} = ${D} \cdot \left(\tfrac{1}{2}\right)^{${n}} \Rightarrow t = ${n} \cdot ${m} = ${n * m}`, 'The same factor in equal times.']], check: () => near(T + D * Math.exp(-(Math.LN2 / m) * m * n), T + D / 2 ** n),
}));
const odeFacts = bank('field', ([
  [t`Which equation is separable?`, t`$y' = x^2e^{y}$`, [t`$y' = x + y$`, t`$y' = \sin(xy)$`, t`$y' = 1 + xy$`], t`$x^2e^y$ is a function of $x$ times a function of $y$.`],
  [t`Which constant functions solve $y' = y(3 - y)$?`, t`$y = 0$ and $y = 3$`, [t`Only $y = 0$`, t`Only $y = 3$`, 'None, because solutions must change'], t`A constant has $y' = 0$. Dividing by $y(3 - y)$ would lose both.`],
  [t`In a slope field, all marks in the same column are parallel. What does the equation look like?`, t`$y' = g(x)$`, [t`$y' = h(y)$`, t`$y' = ky$`, t`$y' = \frac{x}{y}$`], 'Same $x$, any $y$, same slope: the slope depends on $x$ only.'],
  [t`Can two solutions of $y' = ky$ with different starting values ever meet?`, 'No, their quotient is constant and never 1', ['Yes, after a long time', 'Yes, when both reach 0', t`Only if $k < 0$`], t`$\frac{Ae^{kx}}{Be^{kx}} = \frac{A}{B} \ne 1$.`],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Look at what the slope depends on.', t`Separable means $y' = g(x)h(y)$.`], s: [[t`\frac{dy}{h(y)} = g(x)\,dx`, why]] as S })));
const odeProof = one('field', {
  q: t`Prove that every solution of $y' = ky$ has the form $Ce^{kx}$, without dividing by $y$. Put the steps in order.`, a: proof([t`Let $y$ be any solution and let $q(x) = y(x)e^{-kx}$.`, t`By the product rule, $q' = y'e^{-kx} - ky\,e^{-kx}$.`, t`Because $y' = ky$, this is 0 for all $x$.`, t`So $q$ is a constant $C$.`, t`Multiply by $e^{kx}$: $y = Ce^{kx}$.`], [t`Because $y \ne 0$, divide by $y$.`, t`By the chain rule, $q' = y' - k$.`]),
  h: ['Compare the unknown solution with a known one.', 'What is the derivative of the quotient?'], s: [[t`\left(ye^{-kx}\right)' = 0 \Rightarrow y = Ce^{kx}`, t`This also covers the solution $y = 0$, which separating loses.`]],
});

// ------------------------------------------------------- inverse trigonometry

const atanInt = family('integrate', (r) => [r.int(1, 6), r.int(2, 7)], (k, a) => {
  const G = k % a === 0 ? `${co(k / a)}arctan(x/${a})` : `${fr(k, a)}*arctan(x/${a})`;
  return { q: t`Find $\displaystyle\int \frac{${k}}{x^2 + ${a * a}}\,dx$.`, a: anti(G), h: ['A sum of squares and no $x$ on top.', t`$a^2 = ${a * a}$, so $a = ${a}$.`], s: [[t`${k === 1 ? '' : `${k} \\cdot `}\frac{1}{${a}}\arctan\frac{x}{${a}} + C`, t`The factor $\frac{1}{${a}}$ comes from the substitution $x = ${a}u$.`]], check: ['anti', `${k}/(x^2 + ${a * a})`] };
});
const asinInt = family('integrate', (r) => [r.int(1, 6), r.int(2, 7)], (k, a) => ({
  q: t`Find $\displaystyle\int \frac{${k}}{\sqrt{${a * a} - x^2}}\,dx$.`, a: anti(`${co(k)}arcsin(x/${a})`, [-0.9 * a, 0.9 * a]), h: ['A root of a constant minus a square.', t`$a = ${a}$. This form has no factor $\frac{1}{a}$.`], s: [[t`${co(k)}\arcsin\frac{x}{${a}} + C`, t`Valid for $|x| < ${a}$.`]], check: ['anti', `${k}/sqrt(${a * a} - x^2)`],
}));
const atanDefinite = family('integrate', (r) => [r.int(1, 6), r.int(0, 1)], (a, w) => {
  const v = w ? pi(1, 3 * a) : pi(1, 4 * a), top = w ? `${co(a)}sqrt(3)` : `${a}`;
  return { q: t`Find $\displaystyle\int_0^{${tx(top)}} \frac{dx}{x^2 + ${a * a}}$ exactly.`, a: num(v), h: [a === 1 ? t`The antiderivative is $\arctan x$.` : t`The antiderivative is $\frac{1}{${a}}\arctan\frac{x}{${a}}$.`, t`$\arctan ${w ? t`\sqrt{3}` : 1} = \frac{\pi}{${w ? 3 : 4}}$.`], s: [[t`${a === 1 ? '' : t`\frac{1}{${a}} \cdot `}\frac{\pi}{${w ? 3 : 4}}${a === 1 ? '' : ` = ${tx(v)}`}`, 'At 0, the arctangent is 0.']], check: ['integral', `1/(x^2 + ${a * a})`, '0', top] };
});
const inverseDeriv = family('derive', (r) => [r.int(2, 9), r.int(0, 1)], (k, w) => {
  const f = `${w ? 'arcsin' : 'arctan'}(${k}x)`, d = w ? `${k}/sqrt(1 - ${k * k}x^2)` : `${k}/(1 + ${k * k}x^2)`;
  return { q: t`Differentiate $${tx(f)}$.`, a: w ? on(d, [-0.9 / k, 0.9 / k]) : ex(d), h: ['Chain rule: the outer derivative at the inner function, times the inner derivative.', t`The inner derivative is ${k}.`], s: [[tx(d), t`$(${k}x)^2 = ${k * k}x^2$.`]], check: ['deriv', f] };
});
const trigForms = bank('integrate', ([
  ['1/(x^2 + 4x + 13)', 'arctan((x + 2)/3)/3', [-6, 4], t`$x^2 + 4x + 13 = (x + 2)^2 + 9$.`], ['1/(x^2 - 6x + 10)', 'arctan(x - 3)', [-2, 7], t`$x^2 - 6x + 10 = (x - 3)^2 + 1$.`], ['e^x/(1 + e^(2x))', 'arctan(e^x)', [-2, 2], t`$u = e^x$, so $e^{2x} = u^2$.`],
  ['x/sqrt(1 - x^4)', 'arcsin(x^2)/2', [-0.9, 0.9], t`$u = x^2$, so $x^4 = u^2$.`], ['cos(x)/(1 + sin(x)^2)', 'arctan(sin(x))', [-3, 3], t`$u = \sin x$.`], ['arctan(x)/(1 + x^2)', 'arctan(x)^2/2', [-3, 3], t`$u = \arctan x$.`],
] as [string, string, [number, number], string][]).map(([f, G, d, h]) => ({ q: t`Find $\displaystyle\int ${tx(f)}\,dx$.`, a: anti(G, d), h: [t`Look for a hidden square: $1 + u^2$ or $1 - u^2$.`, h], s: [[t`${tx(G)} + C`, h]] as S, check: ['anti', f] as const })));
const whichForm = bank('recognize', ([
  [t`Which of these integrals gives an arctangent?`, t`$\int \frac{dx}{x^2 + 7}$`, [t`$\int \frac{x\,dx}{x^2 + 7}$`, t`$\int \frac{dx}{\sqrt{7 - x^2}}$`, t`$\int \frac{dx}{(x + 7)^2}$`], t`Here $a = \sqrt{7}$. The others give a logarithm, an arcsine and a power.`],
  [t`What is $\arcsin x + \arccos x$ for $-1 \le x \le 1$?`, t`$\frac{\pi}{2}$ for every $x$`, [t`$0$ for every $x$`, t`$\pi$ for every $x$`, t`It depends on $x$`], t`Their derivatives are opposite, so the sum is constant. At $x = 0$ it is $0 + \frac{\pi}{2}$.`],
  [t`Why is $\int_0^b \frac{dx}{1 + x^2}$ less than 1.6 for every $b$, however large?`, t`It equals $\arctan b$, which is less than $\frac{\pi}{2}$`, [t`Because $\frac{1}{1 + x^2} < 1$`, 'It is not: the area grows without bound', t`Because $\ln(1 + b^2)$ grows slowly`], 'An angle in a right triangle stays below a right angle.'],
  [t`What is true about $\int_0^2 \frac{dx}{\sqrt{4 - x^2}}$?`, t`The curve goes to infinity at 2, but the area approaches $\frac{\pi}{2}$`, ['The area is infinite, because the curve is', t`The area is 0, because $\arcsin 0 = 0$`, 'The integrand is negative near 2'], t`$\arcsin\frac{b}{2} \to \arcsin 1 = \frac{\pi}{2}$ as $b \to 2^-$.`],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Write down the two standard forms.', t`$\frac{1}{a^2 + x^2}$ and $\frac{1}{\sqrt{a^2 - x^2}}$.`], s: [[t`(\arctan x)' = \frac{1}{1 + x^2}, \quad (\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}`, why]] as S })));
const asinProof = one('derive', {
  q: t`Prove $(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}$ for $-1 < x < 1$. Put the steps in order.`, a: proof([t`Let $y = \arcsin x$. Then $\sin y = x$ and $-\frac{\pi}{2} < y < \frac{\pi}{2}$.`, t`Differentiate: $\cos y \cdot y' = 1$.`, t`On this interval $\cos y > 0$, so $\cos y = \sqrt{1 - \sin^2 y} = \sqrt{1 - x^2}$.`, t`Divide: $y' = \frac{1}{\sqrt{1 - x^2}}$.`], [t`Because $\arcsin x = \frac{1}{\sin x}$, use the quotient rule.`, t`Because $\cos y$ may be negative, take $-\sqrt{1 - x^2}$.`]),
  h: ['Undo the arcsine first.', 'Which sign does the cosine have?'], s: [[t`y' = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - x^2}}`, 'The choice of the principal interval decides the sign of the root.']],
});

// ------------------------------------------------------- hyperbolic functions

const hypValue = family('values', (r) => [r.int(2, 9), r.int(0, 1)], (n, w) => {
  const v = fr(w ? n * n - 1 : n * n + 1, 2 * n), f = w ? 'sinh' : 'cosh';
  return { q: `Find $${tx(`${f}(ln(${n}))`)}$ exactly.`, a: num(v), h: ['Write it with exponentials.', t`$e^{\ln ${n}} = ${n}$ and $e^{-\ln ${n}} = \frac{1}{${n}}$.`], s: [[t`\frac{${n} ${w ? '-' : '+'} \frac{1}{${n}}}{2} = ${tx(v)}`, 'Half the sum or half the difference.']], check: ['same', `${f}(ln(${n}))`] };
});
const TRI = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]] as const;
const hypOther = family('values', (r) => [r.int(0, TRI.length - 1), r.int(0, 1)], (i, w) => {
  const [s, c, z] = TRI[i]!; // sinh = s/c, cosh = z/c, tanh = s/z
  return { q: t`$\sinh x = ${tx(fr(s, c))}$. Find $${w ? t`\tanh` : t`\cosh`} x$ exactly.`, a: num(w ? fr(s, z) : fr(z, c)), h: [t`$\cosh^2 x = 1 + \sinh^2 x$.`, t`$\cosh^2 x = ${tx(fr(z * z, c * c))}$, and $\cosh x$ is always positive.`], s: [[t`\cosh x = ${tx(fr(z, c))}`, 'The positive root.'], ...(w ? [[t`\tanh x = \frac{\sinh x}{\cosh x} = ${tx(fr(s, z))}`, 'Divide.'] as const] : [])], check: ['same', `${w ? 'tanh' : 'cosh'}(ln(${fr(s + z, c)}))`] };
});
const hypDeriv = bank('calculus', ([
  ['cosh(3x)', '3sinh(3x)', t`The outer derivative is $\sinh$, with no minus sign.`], ['ln(cosh(x))', 'tanh(x)', t`Derivative over function: $\frac{\sinh x}{\cosh x}$.`], ['x*sinh(x) - cosh(x)', 'x*cosh(x)', 'The product rule gives $\\sinh x + x\\cosh x$, and $\\sinh x$ cancels.'],
  ['tanh(x)', '1/cosh(x)^2', t`Quotient rule: $\frac{\cosh^2 x - \sinh^2 x}{\cosh^2 x}$.`], ['sinh(x)^2', '2sinh(x)*cosh(x)', t`Chain rule. This is also $\sinh 2x$.`], ['cosh(x^2)', '2x*sinh(x^2)', t`The inner derivative is $2x$.`],
] as const).map(([f, d, why]) => ({ q: t`Differentiate $${tx(f)}$.`, a: ex(d, { domain: { x: [-2, 2] } }), h: ['The rules are the same as for sine and cosine, except for one sign.', t`$(\sinh x)' = \cosh x$ and $(\cosh x)' = \sinh x$.`], s: [[tx(d), why]] as S, check: ['deriv', f] as const })));
const hypInt = family('calculus', (r) => [r.int(2, 9), r.int(2, 5), r.int(0, 1)], (k, a, w) => {
  const f = `${k}${w ? 'sinh' : 'cosh'}(${a}x)`, g = w ? 'cosh' : 'sinh', G = k % a === 0 ? `${co(k / a)}${g}(${a}x)` : `${fr(k, a)}*${g}(${a}x)`;
  return { q: t`Find $\displaystyle\int ${tx(f)}\,dx$.`, a: anti(G, [-1.5, 1.5]), h: ['Read the derivative rules backward.', t`Divide by the inner factor ${a}.`], s: [[t`${tx(G)} + C`, 'No sign changes.']], check: ['anti', f] };
});
const areaSinh = family('values', (r) => [r.int(0, TRI.length - 1)], (i) => {
  const [s, c, z] = TRI[i]!, v = `ln(${fr(s + z, c)})`;
  return { q: t`Find $\sinh^{-1}\left(${tx(fr(s, c))}\right)$ as a logarithm.`, a: num(v), h: [t`$\sinh^{-1} x = \ln\left(x + \sqrt{x^2 + 1}\right)$.`, t`$\sqrt{${tx(fr(s * s, c * c))} + 1} = ${tx(fr(z, c))}$.`], s: [[t`\ln\left(${tx(fr(s, c))} + ${tx(fr(z, c))}\right) = ${tx(v)}`, 'Add inside the logarithm.']], check: () => near(Math.asinh(s / c), ev(v)(0)) };
});
const cable = bank('apply', ([
  [t`A cable hangs in the shape $y = 10\cosh\frac{x}{10}$ (in meters). How high is its lowest point?`, '10', t`$\cosh 0 = 1$ is the smallest value of $\cosh$.`, () => ev('10cosh(x/10)')(0)], [t`How long is the cable $y = 5\cosh\frac{x}{5}$ from $x = 0$ to $x = 5\ln 2$?`, '15/4', t`$\int_0^{5\ln 2}\cosh\frac{x}{5}\,dx = 5\sinh(\ln 2) = 5 \cdot \frac{3}{4}$.`, () => area((x) => Math.hypot(1, Math.sinh(x / 5)), 0, 5 * Math.LN2)],
  [t`What is the slope of the cable $y = 5\cosh\frac{x}{5}$ at $x = 5\ln 3$?`, '4/3', t`$y' = \sinh\frac{x}{5}$ and $\sinh(\ln 3) = \frac{4}{3}$.`, () => slopeAt((x) => 5 * Math.cosh(x / 5), 5 * Math.log(3))],
] as [string, string, string, () => number][]).map(([q, a, why, f]) => ({ q, a: num(a), h: [t`For $y = a\cosh\frac{x}{a}$, the slope is $\sinh\frac{x}{a}$.`, why], s: [[tx(a), why]] as S, check: () => near(f(), ev(a)(0), 1e-5) })));
const hypFacts = bank('apply', ([
  [t`What does $\tanh x$ do as $x \to \infty$?`, t`It approaches 1`, ['It approaches 0', 'It grows without bound', t`It approaches $e$`], t`$\frac{1 - e^{-2x}}{1 + e^{-2x}} \to 1$. The speed of a falling object with air resistance has this shape.`],
  [t`Which statement about $\cosh x$ and $\sinh x$ is true for every $x$?`, t`$\cosh x + \sinh x = e^x$`, [t`$\cosh^2 x + \sinh^2 x = 1$`, t`$\cosh x \ge \sinh x + 1$`, t`$\sinh x > 0$`], 'Add the definitions: the two halves of $e^{-x}$ cancel.'],
  [t`Which function solves both $y'' = y$ and $y(0) = 0$, $y'(0) = 1$?`, t`$\sinh x$`, [t`$\cosh x$`, t`$\sin x$`, t`$e^x - 1$`], t`$\sinh'' = \sinh$, $\sinh 0 = 0$, $\cosh 0 = 1$. For $y'' = -y$ it would be the sine.`],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Go back to the exponentials.', t`$e^{-x}$ becomes tiny for large $x$.`], s: [[t`\cosh x = \frac{e^x + e^{-x}}{2}, \quad \sinh x = \frac{e^x - e^{-x}}{2}`, why]] as S })));
const hypProof = one('apply', {
  q: t`Prove $\sinh^{-1}x = \ln\left(x + \sqrt{x^2 + 1}\right)$. Put the steps in order.`, a: proof([t`Let $y = \sinh^{-1}x$, so $x = \frac{e^y - e^{-y}}{2}$.`, t`Multiply by $2e^y$: $(e^y)^2 - 2xe^y - 1 = 0$.`, t`This is quadratic in $e^y$: $e^y = x \pm \sqrt{x^2 + 1}$.`, t`Because $e^y > 0$ and $\sqrt{x^2 + 1} > |x|$, only the plus sign is possible.`, t`Take logarithms.`], [t`Because $\sinh$ is even, both signs are possible.`, t`Multiply by 2: $e^y - e^{-y} = x$.`]),
  h: [t`Solve $x = \sinh y$ for $y$.`, t`Treat $e^y$ as the unknown.`], s: [[t`e^y = x + \sqrt{x^2 + 1}`, 'An equation that looks transcendental is a quadratic in disguise.']],
});

// ------------------------------------------------------------ rates of growth

const polyRatio = family('limits', (r) => [r.int(2, 9), r.int(2, 9), r.int(1, 9), r.int(2, 4)], (a, b, c, n) => ({
  q: t`Find $${t`\lim_{x \to \infty}`} \frac{${a}x^{${n}} + ${c}x}{${b}x^{${n}} + 1}$.`, a: num(fr(a, b)), h: ['Only the fastest-growing terms matter.', t`Divide top and bottom by $x^{${n}}$.`], s: [[t`\frac{${a} + ${c}/x^{${n - 1}}}{${b} + 1/x^{${n}}} \to ${tx(fr(a, b))}`, 'A positive number: top and bottom grow at the same rate.']], check: ['limit', `(${a}x^${n} + ${c}x)/(${b}x^${n} + 1)`, 'inf'],
}));
const logBases = family('limits', (r) => { const a = r.int(2, 5); return [a, a + r.int(1, 5)]; }, (a, b) => ({
  q: t`Find $${t`\lim_{x \to \infty}`} \frac{\log_{${a}} x}{\log_{${b}} x}$ exactly.`, a: num(`ln(${b})/ln(${a})`), h: ['Change both to natural logarithms.', t`$\log_{${a}} x = \frac{\ln x}{\ln ${a}}$.`], s: [[t`\frac{\ln x/\ln ${a}}{\ln x/\ln ${b}} = \frac{\ln ${b}}{\ln ${a}}`, t`$\ln x$ cancels: all logarithms grow at the same rate.`]], check: () => near(Math.log(1e9) / Math.log(a) / (Math.log(1e9) / Math.log(b)), Math.log(b) / Math.log(a)),
}));
const compound = family('limits', (r) => [nz(r, -4, 5)], (a) => ({
  q: t`Find $${t`\lim_{x \to \infty}`} \left(1 ${sg(a)[0] === '-' ? '-' : '+'} \frac{${Math.abs(a)}}{x}\right)^x$ exactly.`, a: num(a === 1 ? 'e' : `e^(${a})`), h: ['Take the logarithm first. The exponent becomes a factor.', t`$\frac{\ln(1 + ${a < 0 ? `(${a})` : a}/x)}{1/x}$ has the form $\frac{0}{0}$.`], s: [[t`\ln y = \frac{\ln\left(1 ${a < 0 ? '-' : '+'} ${Math.abs(a)}/x\right)}{1/x} \to ${a}`, 'By L’Hôpital’s rule.'], [t`y \to ${a === 1 ? 'e' : `e^{${a}}`}`, 'Undo the logarithm.']], check: () => near((1 + a / 1e7) ** 1e7, Math.exp(a), 1e-4),
}));
const slowLimits = bank('limits', ([
  [t`\frac{\ln(x^2 + 1)}{\ln x}`, '2', (x: number) => (2 * Math.log(x)) / Math.log(x), t`L’Hôpital: $\frac{2x/(x^2 + 1)}{1/x} = \frac{2x^2}{x^2 + 1} \to 2$.`], [t`\frac{x + \ln x}{x}`, '1', (x: number) => 1 + Math.log(x) / x, t`$\frac{\ln x}{x} \to 0$.`], [t`\frac{(\ln x)^2}{x}`, '0', (x: number) => Math.log(x) ** 2 / x, t`L’Hôpital twice: $\frac{2\ln x}{x} \to \frac{2}{x} \to 0$.`],
  [t`x^{1/x}`, '1', (x: number) => Math.exp(Math.log(x) / x), t`$\ln y = \frac{\ln x}{x} \to 0$, so $y \to e^0$.`], [t`x^3e^{-x}`, '0', (x: number) => (x > 700 ? 0 : x ** 3 * Math.exp(-x)), t`$\frac{x^3}{e^x} \to \frac{6}{e^x} \to 0$ after three steps.`], [t`\frac{e^x + x^2}{e^x - x}`, '1', (x: number) => (x > 700 ? 1 : (Math.exp(x) + x * x) / (Math.exp(x) - x)), t`Divide by $e^x$. The powers vanish.`],
] as [string, string, (x: number) => number, string][]).map(([f, v, g, why]) => ({ q: t`Find $${t`\lim_{x \to \infty}`} ${f}$.`, a: num(v), h: ['Which part grows fastest?', why], s: [[t`${f} \to ${v}`, why]] as S, check: () => settles(g, Number(v)) })));
const ranking = bank('compare', ([
  [t`Which function grows fastest?`, t`$1.01^x$`, [t`$x^{100}$`, t`$1000x^{50}$`, t`$(\ln x)^{1000}$`], 'Every exponential with a base above 1 beats every power, sooner or later.'],
  [t`Which function grows at the same rate as $x^2$?`, t`$\sqrt{x^4 + x^3}$`, [t`$x^2\ln x$`, t`$x^{2.01}$`, t`$\frac{x^3}{100}$`], t`$\frac{\sqrt{x^4 + x^3}}{x^2} = \sqrt{1 + \frac{1}{x}} \to 1$.`],
  [t`Which function grows more slowly than $\ln x$?`, t`$\ln(\ln x)$`, [t`$\log_{10} x$`, t`$\frac{\ln x}{1000}$`, t`$x^{0.001}$`], t`With $u = \ln x$, the ratio is $\frac{\ln u}{u} \to 0$. The first two others are constant multiples of $\ln x$.`],
  [t`Order from slowest to fastest.`, t`$\sqrt{x}, \; x\ln x, \; x^2, \; 3^x$`, [t`$x\ln x, \; \sqrt{x}, \; x^2, \; 3^x$`, t`$\sqrt{x}, \; x^2, \; x\ln x, \; 3^x$`, t`$\sqrt{x}, \; x\ln x, \; 3^x, \; x^2$`], t`$\ln x$ is slower than $x$, so $x\ln x$ is slower than $x^2$.`],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Compare two at a time, with a quotient.', 'Logarithms, then powers, then exponentials.'], s: [[t`\ln x \ll x^p \ll b^x`, why]] as S })));
const orders = bank('notation', ([
  [t`Which statement is true as $x \to \infty$?`, t`$x = o(x\ln x)$`, [t`$x\ln x = o(x)$`, t`$2x = o(x)$`, t`$x^2 = O(x)$`], t`$\frac{x}{x\ln x} = \frac{1}{\ln x} \to 0$.`],
  [t`Which statement is true as $x \to \infty$?`, t`$3x + \sin x = O(x)$`, [t`$3x + \sin x = o(x)$`, t`$e^{2x} = O(e^x)$`, t`$x = O(\ln x)$`], t`The ratio stays below 4 for $x \ge 1$.`],
  [t`$f = o(g)$ as $x \to \infty$, with positive functions. What follows?`, t`$f = O(g)$`, [t`$g = O(f)$`, t`$f(x) < g(x)$ for every $x$`, t`$g - f$ approaches 0`], 'If the ratio approaches 0, it is bounded for large $x$. Small $x$ do not count.'],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Translate into a quotient.', t`Little-o: the quotient approaches 0. Big-O: it stays bounded.`], s: [[t`\frac{f(x)}{g(x)}`, why]] as S })));
const bisect = family('notation', (r) => [r.int(8, 24)], (k) => ({
  q: t`A sorted list has $2^{${k}}$ names. Each step of a search looks at the middle and throws away half of the list. After how many steps is one name left?`, a: num(k), h: ['Each step divides the length by 2.', t`Solve $\frac{2^{${k}}}{2^n} = 1$.`], s: [[t`n = \log_2 2^{${k}} = ${k}`, t`Searching one by one could take $${2 ** k}$ steps. That is the difference between $O(\ln n)$ and $O(n)$.`]], check: ['same', `ln(2^${k})/ln(2)`],
}));
const growthProof = one('compare', {
  q: t`Prove that $\frac{\ln x}{x^p} \to 0$ as $x \to \infty$ for every $p > 0$. Put the steps in order.`, a: proof([t`Because $p > 0$, both $\ln x$ and $x^p$ go to infinity, so L’Hôpital’s rule may be tried.`, t`The derivatives are $\frac{1}{x}$ and $px^{p - 1}$.`, t`Their quotient is $\frac{1}{x} \cdot \frac{1}{px^{p - 1}} = \frac{1}{px^p}$.`, t`This approaches 0, because $x^p \to \infty$.`, t`So the original quotient also approaches 0.`], [t`By the quotient rule, differentiate the whole fraction.`, t`Because $p$ may be small, $x^p \to 1$.`]),
  h: ['Check the form before you use a rule.', 'Differentiate top and bottom separately.'], s: [[t`\lim_{x \to \infty}\frac{\ln x}{x^p} = \lim_{x \to \infty}\frac{1}{px^p} = 0`, t`Even $x^{0.001}$ wins in the end.`]],
});

export const exercises: Record<string, ExerciseSet> = {
  'ln-as-integral': { families: { reciprocal, logLinear, logQuad, logForms, accumulate, areaFacts }, tiers: [
    [reciprocal(1, 2, 6), reciprocal(3, 1, 4), areaFacts(1), accumulate(5, 2)],
    [logQuad(1, 3), logLinear(2, 1, 1), logForms(0), areaFacts(0), logForms(3), logLinear(3, 2, 2)],
    [logForms(1), areaFacts(2), logLaw]] },
  'exp-inverse-transcendentals': { families: { inverseSlope, expInt, baseInt, expLog, expSub, inverseFacts }, tiers: [
    [inverseFacts(0), expInt(6, 3), expLog(4, 1), inverseSlope(1, 2, 0)],
    [baseInt(2, 3), expSub(1), inverseSlope(2, 1, -3), expLog(3, 2), expInt(5, -2), inverseFacts(1)],
    [expSub(0), inverseFacts(2), expProof]] },
  'separable-ode': { families: { growth, bell, separable, multiply, halfLife, cooling, odeFacts }, tiers: [
    [growth(4, 3), odeFacts(0), multiply(200, 3, 2, 6), growth(5, -2)],
    [bell(1, 3), separable(3), halfLife(12, 20), odeFacts(1), cooling(20, 64, 8, 3), separable(1)],
    [separable(0), separable(2), odeProof]] },
  'inverse-trig-calculus': { families: { atanInt, asinInt, atanDefinite, inverseDeriv, trigForms, whichForm }, tiers: [
    [atanInt(1, 5), asinInt(1, 3), whichForm(0), inverseDeriv(3, 0)],
    [atanDefinite(2, 0), inverseDeriv(2, 1), trigForms(1), atanDefinite(3, 1), trigForms(2), whichForm(1)],
    [trigForms(0), trigForms(3), asinProof]] },
  'hyperbolic-functions': { families: { hypValue, hypOther, hypDeriv, hypInt, areaSinh, cable, hypFacts }, tiers: [
    [hypValue(2, 0), hypValue(3, 1), hypDeriv(0), hypFacts(1)],
    [hypOther(0, 0), hypInt(6, 2, 1), hypDeriv(1), cable(1), hypOther(2, 1), hypDeriv(3)],
    [areaSinh(1), hypFacts(2), hypProof]] },
  'relative-growth': { families: { polyRatio, logBases, compound, slowLimits, ranking, orders, bisect }, tiers: [
    [polyRatio(3, 5, 2, 2), ranking(0), slowLimits(1), bisect(10)],
    [logBases(2, 8), slowLimits(0), orders(0), slowLimits(2), ranking(3), compound(3)],
    [slowLimits(3), orders(2), growthProof]] },
};
