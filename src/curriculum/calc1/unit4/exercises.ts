import { bank, co, ex, F as ev, family, fr, iv, lim, num, nz, one, pick, poly, proof, set, sg, t, tup, tx, type ExerciseSet } from '../../authoring';

const P = (c: number[], v = 'x') => tx(poly(c, v));
const at = (c: number[], x: number) => c.reduce((s, k) => s * x + k, 0);
const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);
const lead = (n: number) => (n === 1 ? '' : n === -1 ? '-' : `${n}`);
/** A cubic with whole coefficients whose derivative is 3k(x − p)(x − q), or 6k(…) when p + q is odd. */
const cubic = (p: number, q: number, c: number, s = 1) => { const m = (p + q) % 2 === 0 ? 1 : 2; return [s * m, (-3 * s * m * (p + q)) / 2, 3 * s * m * p * q, c]; };
const dcubic = (f: number[]) => [3 * f[0]!, 2 * f[1]!, f[2]!];
const two = (r: { int: (a: number, b: number) => number }, lo: number, hi: number): [number, number] => { for (;;) { const p = r.int(lo, hi), q = r.int(lo, hi); if (p < q) return [p, q]; } };

// ------------------------------------------------------------- extreme values

const critical = family('critical', (r): [number, number, number] => [...two(r, -4, 5), r.int(-9, 9)], (p, q, c) => {
  const f = cubic(p, q, c), d = dcubic(f);
  return { q: t`Find all critical points of $f(x) = ${P(f)}$.`, a: set([p, q]), h: [t`$f'(x) = ${P(d)}$.`, t`Take out ${d[0]!} and factor.`], s: [[t`${d[0]!}(${P([1, -p - q, p * q])}) = 0`, t`Set $f'$ to 0.`], [t`x = ${p}, \; x = ${q}`, 'A polynomial has a derivative everywhere, so there are no other critical points.']], check: ['zeros', poly(d), -10, 10] };
});
const rootCrit = family('critical', (r) => [r.int(1, 8), r.pick([1, -1])], (k, s) => ({
  q: t`Find all critical points of $f(x) = x^{2/3}(x ${sg(-5 * k * s)})$.`, a: set([0, 2 * k * s]), h: ['Multiply out before you differentiate.', t`$f'(x) = \frac{5}{3}x^{2/3} ${sg(-10 * k * s).replace(/(\d+)/, t`\frac{$1}{3}`)}x^{-1/3}$.`], s: [[t`f'(x) = \frac{5(x ${sg(-2 * k * s)})}{3\sqrt[3]{x}}`, 'One fraction shows everything.'], [t`x = ${2 * k * s}: \; f' = 0; \quad x = 0: \; f' \text{ undefined}`, 'Both are critical points, because $f$ is defined at 0.']], check: () => { const f = (x: number) => Math.cbrt(x) ** 2 * (x - 5 * k * s), x = 2 * k * s; return Math.abs(f(x + 1e-5) - f(x - 1e-5)) < 1e-7 && Math.abs(f(1e-9) - f(0)) / 1e-9 > 100; },
}));
const closedMax = family('closed', (r): [number, number, number, number, number, number] => { for (;;) { const [p, q] = two(r, -3, 3), c = r.int(-5, 5), a = r.int(-4, p), b = r.int(q, 5); if (a < p && b > q) return [p, q, c, a, b, r.int(0, 1)]; } }, (p, q, c, a, b, mn) => {
  const f = cubic(p, q, c), xs = [a, p, q, b], ys = xs.map((x) => at(f, x)), v = mn ? Math.min(...ys) : Math.max(...ys);
  return { q: t`Find the ${mn ? 'smallest' : 'largest'} value of $f(x) = ${P(f)}$ on $[${a}, ${b}]$.`, a: num(v), h: ['Compare critical points and ends.', t`The critical points are ${p} and ${q}.`], s: [[xs.map((x, i) => t`f(${x}) = ${ys[i]!}`).join(t`, \; `), 'All candidates.'], [t`${v}`, `The ${mn ? 'smallest' : 'largest'} of the four numbers.`]], check: () => { let best = mn ? Infinity : -Infinity; for (let i = 0; i <= 4000; i++) { const y = at(f, a + ((b - a) * i) / 4000); best = mn ? Math.min(best, y) : Math.max(best, y); } return Math.abs(best - v) < 1e-2; } };
});
const closedTrans = bank('closed', ([
  [t`xe^{-x}`, t`$[0, 3]$`, '1/e', 'x*e^(-x)', 0, 3, t`$f'(x) = (1 - x)e^{-x}$ is 0 at $x = 1$.`, t`f(0) = 0, \; f(1) = \tfrac{1}{e} \approx 0.37, \; f(3) = \tfrac{3}{e^3} \approx 0.15`], [t`x + \frac{4}{x}`, t`$[1, 8]$`, '17/2', 'x+4/x', 1, 8, t`$f'(x) = 1 - \frac{4}{x^2}$ is 0 at $x = 2$.`, t`f(1) = 5, \; f(2) = 4, \; f(8) = 8.5`], [t`\sin x + \cos x`, t`$[0, \pi]$`, 'sqrt(2)', 'sin(x)+cos(x)', 0, Math.PI, t`$\cos x = \sin x$ at $x = \frac{\pi}{4}$.`, t`f(0) = 1, \; f\left(\tfrac{\pi}{4}\right) = \sqrt{2}, \; f(\pi) = -1`], [t`x\sqrt{8 - x^2}`, t`$[0, 2\sqrt{2}]$`, '4', 'x*sqrt(8-x^2)', 0, 2 * Math.SQRT2, t`$f'(x) = \frac{8 - 2x^2}{\sqrt{8 - x^2}}$ is 0 at $x = 2$.`, t`f(0) = 0, \; f(2) = 4, \; f(2\sqrt{2}) = 0`],
] as const).map(([f, I, v, src, a, b, h, st]) => ({ q: `Find the largest value of $f(x) = ${f}$ on ${I}.`, a: num(v), h: ['Differentiate and find the critical points inside the interval.', h], s: [[st, 'Compare all candidates.'] as [string, string]], check: () => { const g = ev(src); let m = -Infinity; for (let i = 0; i <= 4000; i++) { const y = g(a + ((b - a) * i) / 4000); if (y > m) m = y; } return Math.abs(m - ev(v)(0)) < 1e-4; } })));
const FACTS: [string, string, string[], string][] = [
  [t`$f(x) = \frac{1}{x}$ on $(0, 1]$ has no largest value. Which condition of the extreme value theorem fails?`, 'The interval is not closed', [t`$f$ is not continuous on $(0, 1]$`, t`$f$ has no critical point`, 'None: it has a largest value'], t`$f$ is continuous on $(0, 1]$, but the end 0 is missing, and $f$ grows without limit there.`],
  [t`$f$ is continuous on $[0, 5]$ and has no critical point in $(0, 5)$. Where is its largest value?`, 'At 0 or at 5', ['At 2.5', 'It has none', 'It cannot be decided whether it exists'], 'It exists by the theorem, and the ends are the only candidates left.'],
  [t`$f'(3) = 0$. What follows?`, t`3 is a critical point of $f$`, [t`$f$ has a maximum or minimum at 3`, t`$f(3) = 0$`, t`$f$ is constant near 3`], t`Example: $(x - 3)^3$ has a level tangent at 3 and no extreme.`],
  [t`$f(x) = |x|$ on $[-1, 2]$. Where is the smallest value?`, t`At $x = 0$, where $f'$ is undefined`, [t`At $x = -1$`, t`Nowhere, because $f'$ is never 0`, t`At $x = 2$`], 'The corner is a critical point too.'],
];
const facts = bank('idea', FACTS.map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Recall the exact statement of the theorem.', 'Continuous function, closed interval. Candidates: critical points and ends.'], s: [[t`\text{continuous} + [a, b] \Rightarrow \text{max and min exist}`, why]] })));
const fermat = one('idea', {
  q: t`Prove: if $f$ has a maximum at an inside point $c$ and $f'(c)$ exists, then $f'(c) = 0$. Put the steps in order.`, a: proof([t`Near $c$ we have $f(c+h) - f(c) \le 0$ for all small $h$.`, t`For $h > 0$ the quotient $\frac{f(c+h) - f(c)}{h}$ is $\le 0$, so $f'(c) \le 0$.`, t`For $h < 0$ the quotient is $\ge 0$, so $f'(c) \ge 0$.`, t`Both hold, because the two one-sided limits are equal. So $f'(c) = 0$.`], [t`For $h < 0$ the quotient is also $\le 0$.`, t`Since $f(c) = 0$, the quotient is 0.`]),
  h: ['Look at the sign of the top and of the bottom of the quotient.', 'Treat the two sides separately.'], s: [[t`0 \le f'(c) \le 0`, 'At an end of the interval only one of the two sides exists, so the argument fails there. That is why ends are checked separately.']],
});

// ----------------------------------------------------------------- mean value

const findC = family('find', (r): [number, number, number, number] => [nz(r, -4, 4), r.int(-6, 6), ...two(r, -4, 6)], (a, b, p, q) => ({
  q: t`Find the $c$ from the mean value theorem for $f(x) = ${P([a, b, 0])}$ on $[${p}, ${q}]$.`, a: num(fr(p + q, 2)), h: ['Compute the average slope first.', t`$\frac{f(${q}) - f(${p})}{${q - p}} = ${a * (p + q) + b}$.`], s: [[t`${P([2 * a, b], 'c')} = ${a * (p + q) + b}`, 'Tangent slope equals average slope.'], [t`c = ${tx(fr(p + q, 2))}`, 'For a parabola it is always the midpoint.']], check: () => { const f = (x: number) => a * x * x + b * x; return Math.abs((f(q) - f(p)) / (q - p) - (2 * a * (p + q)) / 2 - b) < 1e-9; },
}));
const findCubic = family('find', (r) => [r.int(1, 6), r.int(-5, 5)], (k, m) => ({
  q: t`Find all $c$ from the mean value theorem for $f(x) = x^3${m ? ` ${m < 0 ? '-' : '+'} ${co(Math.abs(m))}x` : ''}$ on $[0, ${3 * k}]$.`, a: num(`${k}*sqrt(3)`), h: [t`The average slope is $${9 * k * k + m}$.`, t`$3c^2 ${m ? sg(m) : ''} = ${9 * k * k + m}$.`], s: [[t`c^2 = ${3 * k * k} \Rightarrow c = ${k === 1 ? '' : k}\sqrt{3}`, t`$-${k === 1 ? '' : k}\sqrt{3}$ is outside the interval.`]], check: ['zeros', `3x^2 - ${9 * k * k}`, 0, 3 * k],
}));
const APPLY: [string, string, string[], string][] = [
  [t`$f(x) = |x - 1|$ on $[0, 3]$`, 'No: not differentiable at 1', ['Yes', 'No: not continuous at 1', 'No: the ends have different heights'], 'There is a corner inside the interval.'], [t`$f(x) = \frac{1}{x}$ on $[-1, 1]$`, 'No: not continuous at 0', ['Yes', 'No: the interval is not closed', 'No: the ends have different heights'], t`$f$ is not even defined at 0.`],
  [t`$f(x) = \sqrt{x}$ on $[0, 4]$`, 'Yes', ['No: not differentiable at 0', 'No: not continuous at 0', 'No: the ends have different heights'], 'Differentiability is needed only between the ends.'], [t`$f(x) = \sqrt[3]{x}$ on $[-1, 1]$`, 'No: not differentiable at 0', ['Yes', 'No: not continuous at 0', 'No: the ends have different heights'], t`The tangent at 0 is vertical. (There happens to be a suitable $c$ anyway, but the theorem does not promise it.)`], [t`$f(x) = \tan x$ on $[0, \pi]$`, t`No: not continuous at $\frac{\pi}{2}$`, ['Yes', t`No: not differentiable at $\pi$`, 'No: both ends have height 0'], 'There is an asymptote inside.'],
];
const applies = bank('conditions', APPLY.map(([q, a, w, why]) => ({ q: `Does the mean value theorem apply to ${q}?`, a: pick(a, ...w), h: ['Two conditions: continuous on the closed interval, differentiable inside.', 'Look for jumps, asymptotes, corners and vertical tangents.'], s: [[t`f \text{ continuous on } [a, b], \; f' \text{ exists on } (a, b)`, why]] })));
const bound = family('bound', (r) => [r.int(-5, 9), r.int(0, 4), r.int(2, 6), r.int(2, 9), r.int(0, 1)], (y, a, d, m, low) => ({
  q: t`$f(${a}) = ${y}$ and $f'(x) ${low ? t`\ge` : t`\le`} ${m}$ for all $x$. What is the ${low ? 'smallest' : 'largest'} possible value of $f(${a + d})$?`, a: num(y + m * d), h: ['Apply the mean value theorem.', t`$f(${a + d}) - f(${a}) = f'(c) \cdot ${d}$.`], s: [[t`f(${a + d}) ${low ? t`\ge` : t`\le`} ${y} + ${m} \cdot ${d} = ${y + m * d}`, t`Reached by the line with slope ${m}.`]], check: ['same', `${y} + ${m}*${d}`],
}));
const rolleCount = family('bound', (r) => [r.int(1, 9), r.int(1, 9), r.int(1, 2)], (a, b, k) => ({
  q: t`How many real solutions does $x^${2 * k + 1} + ${co(a)}x ${sg(b)} = 0$ have?`, a: num(1), h: ['What does the derivative say?', t`$f'(x) = ${2 * k + 1}x^${2 * k} + ${a} > 0$.`], s: [[t`f(-\infty) < 0 < f(\infty)`, 'At least one solution, because $f$ is continuous.'], [t`f' > 0`, 'Two solutions would need a level tangent between them, by Rolle. So there is exactly one.']], check: () => { const f = (x: number) => x ** (2 * k + 1) + a * x + b; let n = 0; for (let x = -12; x < 12; x += 0.013) if (f(x) * f(x + 0.013) < 0) n++; return n === 1; },
}));
const constProof = one('bound', {
  q: t`Prove: if $f' = 0$ on an interval, then $f$ is constant there. Put the steps in order.`, a: proof([t`Take any two points $a < b$ of the interval.`, t`$f$ is differentiable, so it is continuous, and the mean value theorem applies on $[a, b]$.`, t`So $f(b) - f(a) = f'(c)(b - a)$ for some $c$ between them.`, t`Since $f'(c) = 0$, we get $f(b) = f(a)$.`], [t`The derivative of a constant is 0, so $f$ is constant.`, t`Take $a = b$.`]),
  h: ['Show that any two values are equal.', 'The converse, that constants have derivative 0, is not what is asked.'], s: [[t`f(b) - f(a) = 0 \cdot (b - a) = 0`, 'It needs an interval. A function can be 1 on the left of a gap and 2 on the right, with derivative 0 everywhere.']],
});

// ----------------------------------------------------------- first derivative

const rising = family('intervals', (r): [number, number, number, number] => [...two(r, -4, 5), r.int(-9, 9), r.int(0, 1)], (p, q, c, neg) => {
  const f = cubic(p, q, c, neg ? -1 : 1), d = dcubic(f), up = neg ? `(${p}, ${q})` : `(-inf, ${p}) U (${q}, inf)`;
  return { q: t`Where is $f(x) = ${P(f)}$ increasing? Answer with open intervals.`, a: iv(up), h: [t`$f'(x) = ${P(d)}$.`, t`$f'(x) = ${lead(d[0]!)}(x ${sg(-p)})(x ${sg(-q)})$.`.replace('(x )', 'x')], s: [[t`f'(x) = 0: \; x = ${p}, \; x = ${q}`, 'Three pieces.'], [neg ? t`${p} < x < ${q}` : t`x < ${p} \text{ or } x > ${q}`, t`The parabola $f'$ opens ${neg ? 'down' : 'up'}, so it is positive ${neg ? 'between' : 'outside'} its zeros.`]], check: ['where', (x) => at(d, x) > 0] };
});
const which = family('classify', (r): [number, number, number, number, number] => [...two(r, -4, 5), r.int(-9, 9), r.int(0, 1), r.int(0, 1)], (p, q, c, neg, mn) => {
  const f = cubic(p, q, c, neg ? -1 : 1), x = !!mn === !!neg ? p : q;
  return { q: t`At which $x$ does $f(x) = ${P(f)}$ have a local ${mn ? 'minimum' : 'maximum'}?`, a: num(x), h: [t`Critical points: ${p} and ${q}.`, `Look for a change of sign of $f'$ from ${mn ? 'minus to plus' : 'plus to minus'}.`], s: [[neg ? '-, \\; +, \\; -' : '+, \\; -, \\; +', t`The signs of $f'$ on the three pieces.`], [t`x = ${x}`, mn ? 'Falling, then rising.' : 'Rising, then falling.']], check: () => { const y = at(f, x), s = mn ? 1 : -1; return s * (at(f, x - 0.1) - y) > 0 && s * (at(f, x + 0.1) - y) > 0; } };
});
const signs = family('read', (r): [number, number, number, number] => { for (;;) { const a = r.int(-4, 2), b = r.int(-3, 4); if (a !== b) return [a, b, r.int(1, 2), r.int(0, 1)]; } }, (a, b, m, neg) => {
  const e = m === 1 ? 2 : 3, D = (x: number) => (neg ? -1 : 1) * (x - a) ** 2 * (x - b) ** (e === 2 ? 1 : 3), what = neg ? 'maximum' : 'minimum';
  return { q: t`$f'(x) = ${neg ? '-' : ''}(x ${sg(-a)})^2(x ${sg(-b)})${e === 2 ? '' : '^3'}$. How does $f$ behave?`.replaceAll('(x )', 'x'), a: pick(t`Local ${what} at ${b}, nothing special but a pause at ${a}`, t`Local ${neg ? 'minimum' : 'maximum'} at ${b}, a pause at ${a}`, t`Local extremes at both ${a} and ${b}`, t`Local ${what} at ${a}, a pause at ${b}`), h: ['Where does the derivative change its sign?', 'A squared factor never changes sign.'], s: [[t`${neg ? '+ \\to -' : '- \\to +'} \text{ at } ${b}`, t`At ${a} the factor is squared, so $f'$ is 0 without changing sign: a level tangent, but no extreme.`]], check: () => Math.sign(D(b - 0.1)) === (neg ? 1 : -1) && Math.sign(D(b + 0.1)) === (neg ? -1 : 1) && Math.sign(D(a - 0.1)) === Math.sign(D(a + 0.1)) };
});
const TRANS: [string, string, string, string, string][] = [
  ['x*e^(-x)', '1', 'maximum', t`(1 - x)e^{-x}`, t`The factor $e^{-x}$ is always positive.`], ['x*ln(x)', '1/e', 'minimum', t`\ln x + 1`, t`$\ln x = -1$ at $x = \frac{1}{e}$.`], ['x^2*e^x', '-2', 'maximum', t`x(x + 2)e^x`, t`Signs $+, -, +$. At 0 there is a minimum.`], ['ln(x)/x', 'e', 'maximum', t`\frac{1 - \ln x}{x^2}`, t`Positive before $e$, negative after.`], ['x + 9/x', '-3', 'maximum', t`1 - \frac{9}{x^2}`, 'At 3 there is a minimum. The local maximum is lower than the local minimum, because the graph has two branches.'], ['x/(x^2+4)', '2', 'maximum', t`\frac{4 - x^2}{(x^2+4)^2}`, t`At $-2$ there is a minimum.`],
];
const trans = bank('classify', TRANS.map(([f, x, w, d, why]) => ({ q: `At which $x$ does $f(x) = ${tx(f)}$ have a local ${w}?`, a: num(x), h: ['Factor the derivative.', `$f'(x) = ${d}$.`], s: [[`f'(x) = ${d}`, 'Only the sign matters.'], [`x = ${tx(x)}`, why]], check: () => { const F = ev(f), c = ev(x)(0), s = w === 'minimum' ? 1 : -1; return s * (F(c - 0.02) - F(c)) > 0 && s * (F(c + 0.02) - F(c)) > 0; } })));
const monotone = one('intervals', {
  q: t`Which argument proves $e^x \ge 1 + x$ for all $x$?`, a: pick(t`$g(x) = e^x - 1 - x$ has $g'(x) = e^x - 1$, so it falls before 0, rises after 0, and $g(0) = 0$ is its smallest value`, t`$e^x$ grows faster than $1 + x$, so it is always larger`, t`Both sides are equal at 0, so one is larger than the other everywhere`, t`$e^1 = 2.718 > 2$ and $e^{-1} > 0$`), h: ['Turn the inequality into a statement about one function.', 'Where is the difference of the two sides smallest?'], s: [[t`g'(x) < 0 \; (x < 0), \quad g'(x) > 0 \; (x > 0)`, t`So $g(x) \ge g(0) = 0$. In pictures: the curve lies above its tangent at 0.`]],
});

// ------------------------------------------------------------------ concavity

const inflection = family('inflection', (r) => [r.int(1, 3), r.int(-4, 4), r.int(-9, 9), r.int(-9, 9)], (a, k, c, d) => {
  const f = [a, -3 * a * k, c, d];
  return { q: t`Find the inflection point $(x, y)$ of $y = ${P(f)}$.`, a: tup(k, at(f, k)), h: ['Set the second derivative to 0.', t`$y'' = ${P([6 * a, -6 * a * k])}$.`], s: [[t`x = ${k}`, t`$y''$ is linear, so it changes sign there.`], [t`y = ${at(f, k)}`, 'Put it into the function itself.']], check: () => { const h = 1e-3, s = (x: number) => (at(f, x + h) - 2 * at(f, x) + at(f, x - h)) / (h * h); return s(k - 0.2) * s(k + 0.2) < 0; } };
});
const up = family('inflection', (r) => [r.int(1, 4), r.int(-5, 5), r.int(0, 1)], (k, c, neg) => {
  const s = neg ? -1 : 1, f = [s, 0, -6 * k * k * s, c, 0], ans = neg ? `(-${k}, ${k})` : `(-inf, -${k}) U (${k}, inf)`;
  return { q: t`Where does $y = ${P(f)}$ bend up? Answer with open intervals.`, a: iv(ans), h: [t`$y'' = ${P([12 * s, 0, -12 * k * k * s])}$.`, t`$y'' = ${12 * s}(x - ${k})(x + ${k})$.`], s: [[neg ? t`-${k} < x < ${k}` : t`x < -${k} \text{ or } x > ${k}`, t`Where $y'' > 0$. The points at $\pm ${k}$ are inflection points.`]], check: ['where', (x) => s * (x * x - k * k) > 0] };
});
const second = family('test', (r): [number, number, number, number] => [...two(r, -4, 5), r.int(-9, 9), r.int(0, 1)], (p, q, c, atQ) => {
  const f = cubic(p, q, c), x = atQ ? q : p, v = 6 * f[0]! * x + 2 * f[1]!;
  return { q: t`$f(x) = ${P(f)}$ has a critical point at ${x}. Compute $f''(${x})$ and use it to classify the point.`, a: pick(t`$f''(${x}) = ${v}$: local ${v > 0 ? 'minimum' : 'maximum'}`, t`$f''(${x}) = ${v}$: local ${v > 0 ? 'maximum' : 'minimum'}`, t`$f''(${x}) = ${-v}$: local ${v > 0 ? 'maximum' : 'minimum'}`, t`$f''(${x}) = 0$: no information`), h: [t`$f''(x) = ${P([6 * f[0]!, 2 * f[1]!])}$.`, 'Positive: a bowl. Negative: a hill.'], s: [[t`f''(${x}) = ${6 * f[0]!} \cdot ${paren(x)} ${2 * f[1]! ? sg(2 * f[1]!) : ''} = ${v}`, v > 0 ? 'A level tangent in a bowl is a minimum.' : 'A level tangent on a hill is a maximum.']], check: () => { const y = at(f, x), s = v > 0 ? 1 : -1; return s * (at(f, x + 0.1) - y) > 0 && s * (at(f, x - 0.1) - y) > 0; } };
});
const REL: [string, string, string[], string][] = [
  [t`$f'$ is positive and falling. What does $f$ do?`, 'Rises and bends down', ['Falls and bends down', 'Rises and bends up', 'Falls and bends up'], 'Slopes stay positive but get smaller: the climb flattens.'], [t`$f'$ has a local maximum at 2. What does $f$ have there?`, 'An inflection point', ['A local maximum', 'A local minimum', 'A zero'], t`$f'$ rises before 2 and falls after it, so $f''$ changes sign.`],
  [t`Prices still rise, but more and more slowly. Which signs do $p'$ and $p''$ have?`, t`$p' > 0$, $p'' < 0$`, [t`$p' < 0$, $p'' < 0$`, t`$p' > 0$, $p'' > 0$`, t`$p' < 0$, $p'' > 0$`], 'Rising: first derivative positive. Slowing down: second derivative negative.'], [t`$f(x) = x^4$. What happens at 0?`, 'A minimum, not an inflection point', ['An inflection point', 'A maximum', 'A corner'], t`$f''(0) = 0$, but $f'' = 12x^2$ does not change its sign.`],
];
const relate = bank('relate', REL.map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: [t`Translate into signs of $f'$ and $f''$.`, 'Draw a small sketch.'], s: [[t`f' : \text{direction}, \quad f'' : \text{bend}`, why]] })));
const inflExp = bank('inflection', ([
  ['e^(-x^2/2)', '1', t`(x^2 - 1)e^{-x^2/2}`, 0.2, 5], ['x*e^(-x)', '2', '(x - 2)e^{-x}', 0.2, 6], ['1/(x^2+3)', '1', t`\frac{6(x^2 - 1)}{(x^2+3)^3}`, 0.2, 5], ['ln(x^2+4)', '2', t`\frac{2(4 - x^2)}{(x^2+4)^2}`, 0.2, 6],
] as const).map(([f, x, d]) => ({ q: `Find the positive $x$ at which $y = ${tx(f)}$ has an inflection point.`, a: num(x), h: ['Differentiate twice and factor.', `$y'' = ${d}$.`], s: [[`y'' = ${d} = 0`, 'Only one factor can be 0.'], [`x = ${x}`, 'The sign changes there.']] as [string, string][], check: () => { const F = ev(f), c = Number(x), h = 1e-3, s = (u: number) => F(u + h) - 2 * F(u) + F(u - h); return s(c - 0.1) * s(c + 0.1) < 0; } })));
const cubicMid = one('relate', {
  q: t`A cubic has a local maximum at $x = p$ and a local minimum at $x = q$. Where is its inflection point?`, a: pick(t`Exactly in the middle, at $\frac{p + q}{2}$`, t`At $\sqrt{pq}$`, t`At 0`, t`It depends on the constant term`), h: [t`$f'$ is a parabola with zeros $p$ and $q$.`, 'Where is the vertex of that parabola?'], s: [[t`f'(x) = k(x - p)(x - q) \Rightarrow f''(x) = k(2x - p - q)`, t`Zero at $\frac{p + q}{2}$. The whole cubic is symmetric about this point.`]],
});

// ------------------------------------------------------------------- lhopital

const zero = family('basic', (r) => [r.int(1, 9), r.int(1, 9), r.pick(['sin', 'tan', 'exp', 'ln'] as const), r.pick(['sin', 'lin', 'exp'] as const)], (a, b, f, g) => {
  const A = { sin: `sin(${co(a)}x)`, tan: `tan(${co(a)}x)`, exp: `e^(${co(a)}x) - 1`, ln: `ln(1 + ${co(a)}x)` }[f], B = { sin: `sin(${co(b)}x)`, lin: `${co(b)}x`, exp: `e^(${co(b)}x) - 1` }[g];
  return { q: t`Find $${lim('0')} \frac{${tx(A)}}{${tx(B)}}$.`, a: num(fr(a, b)), h: ['Put in 0: which form is it?', t`Derivative of the top at 0: ${a}. Derivative of the bottom at 0: ${b}.`], s: [[t`\frac{0}{0}`, 'So the rule applies.'], [t`\frac{${a}}{${b}}${fr(a, b) === `${a}/${b}` ? '' : ` = ${tx(fr(a, b))}`}`, 'Ratio of the slopes at 0.']], check: ['limit', `(${A})/(${B})`, '0'] };
});
const twice = family('basic', (r) => [r.int(1, 6), r.int(1, 6), r.int(0, 1)], (a, b, e) => {
  const A = e ? `e^(${co(a)}x) - 1 - ${co(a)}x` : `1 - cos(${co(a)}x)`;
  return { q: t`Find $${lim('0')} \frac{${tx(A)}}{${co(b)}x^2}$.`, a: num(fr(a * a, 2 * b)), h: ['After one step the form is still $\\frac{0}{0}$.', 'Use the rule a second time.'], s: [[e ? t`\frac{${co(a)}e^{${co(a)}x} - ${a}}{${2 * b}x} \to \frac{0}{0}` : t`\frac{${co(a)}\sin(${co(a)}x)}{${2 * b}x} \to \frac{0}{0}`, 'First step. Check the form again.'], [t`\frac{${a * a}}{${2 * b}}${fr(a * a, 2 * b) === `${a * a}/${2 * b}` ? '' : ` = ${tx(fr(a * a, 2 * b))}`}`, 'Second step, then put in 0.']], check: ['limit', `(${A})/(${b}x^2)`, '0'] };
});
const GROW: [string, string, string, string][] = [
  [t`\frac{\ln x}{x}`, '0', t`\frac{1/x}{1} \to 0`, 'Logarithms lose against every power.'], [t`\frac{x^2}{e^x}`, '0', t`\frac{2x}{e^x} \to \frac{2}{e^x} \to 0`, 'Two steps. Exponentials beat every power.'], [t`\frac{3x^2 + 1}{5x^2 - x}`, '3/5', t`\frac{6x}{10x - 1} \to \frac{6}{10}`, 'Same as comparing leading terms.'], [t`\frac{\ln x}{\sqrt{x}}`, '0', t`\frac{1/x}{1/(2\sqrt{x})} = \frac{2}{\sqrt{x}} \to 0`, 'Simplify after each step.'], [t`\frac{\ln(x^3 + 1)}{\ln x}`, '3', t`\frac{3x^2/(x^3+1)}{1/x} = \frac{3x^3}{x^3 + 1} \to 3`, t`$\ln x^3 = 3\ln x$ explains the result.`], [t`\frac{e^x + x}{2e^x}`, '1/2', t`\frac{e^x + 1}{2e^x} \to \frac{e^x}{2e^x} = \frac{1}{2}`, 'Two steps.'],
];
const growth = bank('infinity', GROW.map(([f, v, st, why]) => ({ q: `Find $\\displaystyle\\lim_{x \\to \\infty} ${f}$.`, a: num(v), h: [t`The form is $\frac{\infty}{\infty}$.`, 'Differentiate top and bottom separately, then simplify.'], s: [[st, why]], check: () => { const F: Record<string, (x: number) => number> = { [GROW[0]![0]]: (x) => Math.log(x) / x, [GROW[1]![0]]: (x) => (x > 700 ? 0 : (x * x) / Math.exp(x)), [GROW[2]![0]]: (x) => (3 * x * x + 1) / (5 * x * x - x), [GROW[3]![0]]: (x) => Math.log(x) / Math.sqrt(x), [GROW[4]![0]]: (x) => Math.log(x ** 3 + 1) / Math.log(x), [GROW[5]![0]]: (x) => (1 + x / Math.exp(Math.min(x, 700))) / 2 }; return Math.abs(F[f]!(1e10) - ev(v)(0)) < 1e-3; } })));
const FORMS: [string, string, string, string, string, string][] = [
  [t`\lim_{x \to 0^+} x\ln x`, '0', '0 \\cdot \\infty', t`\frac{\ln x}{1/x} \to \frac{1/x}{-1/x^2} = -x \to 0`, 'x*ln(x)', 'Write the product as a fraction.'], [t`\lim_{x \to 0^+} x^x`, '1', '0^0', t`\ln y = x\ln x \to 0 \Rightarrow y \to e^0`, 'x^x', 'Take the logarithm.'], [t`\lim_{x \to 0}\left(\frac{1}{x} - \frac{1}{\sin x}\right)`, '0', '\\infty - \\infty', t`\frac{\sin x - x}{x\sin x} \to \frac{\cos x - 1}{\sin x + x\cos x} \to \frac{-\sin x}{2\cos x - x\sin x} \to 0`, '1/x - 1/sin(x)', 'Use a common denominator.'],
  [t`\lim_{x \to 0^+} x^{\sin x}`, '1', '0^0', t`\sin x\ln x = \frac{\sin x}{x} \cdot x\ln x \to 1 \cdot 0`, 'x^(sin(x))', 'Take the logarithm.'], [t`\lim_{x \to 1}\left(\frac{1}{\ln x} - \frac{1}{x - 1}\right)`, '1/2', '\\infty - \\infty', t`\frac{x - 1 - \ln x}{(x-1)\ln x} \to \frac{1 - \frac{1}{x}}{\ln x + 1 - \frac{1}{x}} \to \frac{1}{2}`, '1/ln(x) - 1/(x-1)', 'Use a common denominator, then the rule twice.'],
];
const forms = bank('forms', FORMS.map(([q, v, form, st, src, h]) => ({ q: `Find $\\displaystyle ${q}$.`, a: num(v), h: [`The form is $${form}$.`, h], s: [[st, 'Rewrite as a fraction, then use the rule.']], check: () => { const F = ev(src), a = q.includes('\\to 1') ? 1 : 0; return Math.abs(F(a + 1e-4) - ev(v)(0)) < 2e-3; } })));
const powerE = family('forms', (r) => [nz(r, -6, 6), r.int(1, 5), r.int(0, 1)], (a, b, zeroSide) => ({
  q: zeroSide ? t`Find $\displaystyle\lim_{x \to 0} (1 ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}x)^{${b}/x}$.` : t`Find $\displaystyle\lim_{x \to \infty}\left(1 ${a < 0 ? '-' : '+'} \frac{${Math.abs(a)}}{x}\right)^{${co(b)}x}$.`, a: num(`e^(${a * b})`), h: [t`The form is $1^\infty$. Take the logarithm.`, zeroSide ? t`$\ln y = \frac{${b}\ln(1 ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}x)}{x}$.` : t`$\ln y = \frac{\ln(1 ${a < 0 ? '-' : '+'} ${Math.abs(a)}/x)}{1/(${co(b)}x)}$.`], s: [[t`\ln y \to ${a} \cdot ${b} = ${a * b}`, 'By the rule for $\\frac{0}{0}$.'], [t`y \to e^{${a * b}}`, 'Undo the logarithm.']], check: () => { const x = 1e-7; return Math.abs((b / x) * Math.log1p(a * x) - a * b) < 1e-4; },
}));
const FAIL: [string, string, string[], string][] = [[t`What is wrong with $\displaystyle\lim_{x \to 0}\frac{x^2 + 1}{x + 2} = \lim_{x \to 0}\frac{2x}{1} = 0$?`, t`The form is $\frac{1}{2}$, not $\frac{0}{0}$. The limit is $\frac{1}{2}$`, ['Nothing', 'The quotient rule should have been used', 'The derivatives are wrong'], 'Put in the number first.'], [t`What happens with $\displaystyle\lim_{x \to \infty}\frac{x + \sin x}{x}$?`, t`$\frac{1 + \cos x}{1}$ has no limit, so the rule says nothing. Dividing by $x$ gives 1`, ['The limit does not exist', 'The limit is 0', 'The limit is 2'], t`The rule works only if the new limit exists. Here $1 + \frac{\sin x}{x} \to 1$.`]];
const fail = bank('basic', FAIL.map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Check the conditions of the rule.', t`The form must be $\frac{0}{0}$ or $\frac{\infty}{\infty}$, and the new limit must exist.`], s: [[t`\lim\frac{f}{g} = \lim\frac{f'}{g'}`, why]] })));

// ------------------------------------------------------------ curve sketching

const rational = family('features', (r): [number, number, number] => { for (;;) { const a = nz(r, -5, 5), b = nz(r, -6, 6), c = nz(r, -5, 5); if (a * c + b !== 0) return [a, b, c]; } }, (a, b, c) => ({
  q: t`Where do the two asymptotes of $f(x) = \frac{${P([a, b])}}{x ${sg(-c)}}$ cross? Give the point.`, a: tup(c, a), h: ['Vertical: zero of the denominator. Horizontal: compare leading terms.', t`$x = ${c}$ and $y = ${a}$.`], s: [[t`x = ${c}, \quad y = ${a}`, 'The graph is symmetric about this point.']], check: () => Math.abs((a * 1e8 + b) / (1e8 - c) - a) < 1e-5 && a * c + b !== 0,
}));
const cubicF = family('parameters', (r) => [nz(r, -3, 3), r.int(1, 4), r.int(-6, 6)], (a, k, d) => {
  // y = a x³ + b x² + d has a level tangent at 0 and at 2k.
  const b = -3 * a * k, y = at([a, b, 0, d], 2 * k);
  return { q: t`$f(x) = ax^3 + bx^2 ${d ? sg(d) : ''}$ has a local extreme at $(${2 * k}, ${y})$. Find $(a, b)$.`, a: tup(a, b), h: ['Two conditions: the height and the slope.', t`$${8 * k ** 3}a + ${4 * k * k}b = ${y - d}$ and $${12 * k * k}a + ${4 * k}b = 0$.`], s: [[t`b = -${co(3 * k)}a`, 'From the slope condition.'], [t`${8 * k ** 3}a - ${12 * k ** 3}a = ${y - d} \Rightarrow a = ${a}, \; b = ${b}`, 'Put it into the height condition.']], check: () => 3 * a * 4 * k * k + 2 * b * 2 * k === 0 && at([a, b, 0, d], 2 * k) === y };
});
const slant = family('features', (r) => [nz(r, -4, 4), nz(r, -6, 6), nz(r, -4, 4), nz(r, -5, 5)], (m, b, c, rem) => {
  const N = [m, b - m * c, rem - b * c];
  return { q: t`Find the slant asymptote $y = \dots$ of $f(x) = \frac{${P(N)}}{x ${sg(-c)}}$. Give the right side.`, a: ex(poly([m, b])), h: ['Divide the polynomials.', t`The remainder is $${rem}$.`], s: [[t`f(x) = ${P([m, b])} ${rem < 0 ? '-' : '+'} \frac{${Math.abs(rem)}}{x ${sg(-c)}}`, 'The fraction goes to 0 far away.']], check: () => { const x = 1e7; return Math.abs(at(N, x) / (x - c) - m * x - b) < 1e-3; } };
});
const MATCH: [string, string, string[], string][] = [
  [t`$f$ is even, $f(0) = 0$ is its only critical point and a minimum, and $f(x) \to 1$ for $x \to \pm\infty$. Which function is it?`, t`$\frac{x^2}{x^2 + 1}$`, [t`$\frac{1}{x^2 + 1}$`, t`$\frac{x}{x^2 + 1}$`, t`$x^2$`], t`Check: $f'(x) = \frac{2x}{(x^2+1)^2}$.`], [t`$f' > 0$ for all $x \ne 2$, $f(x) \to 3$ at both ends, and there is a vertical asymptote at 2. Which function is it?`, t`$\frac{3x - 7}{x - 2}$`, [t`$\frac{3x - 5}{x - 2}$`, t`$\frac{3x^2}{x - 2}$`, t`$\frac{3}{x - 2}$`], t`$\frac{3x - 7}{x - 2} = 3 - \frac{1}{x - 2}$ has derivative $\frac{1}{(x-2)^2} > 0$.`],
  [t`How many inflection points does $y = \frac{1}{x^2 + 1}$ have?`, '2', ['0', '1', '3'], t`$y'' = \frac{2(3x^2 - 1)}{(x^2+1)^3}$ changes sign at $\pm\frac{1}{\sqrt{3}}$.`], [t`$f(x) = \frac{x^2 - 4}{x - 2}$. What does the graph look like?`, t`A line with a hole at $(2, 4)$`, [t`A curve with a vertical asymptote at 2`, 'A parabola', t`A line with a hole at $(2, 0)$`], t`$f(x) = x + 2$ for $x \ne 2$.`], [t`Can a function be positive, falling and bending down for all real $x$?`, 'No: it would lie below a falling tangent and so reach 0', ['Yes: $e^{-x}$', t`Yes: $\frac{1}{x}$`, 'Yes: every falling function'], t`$e^{-x}$ bends up. A curve that bends down stays below its tangents, and a falling line becomes negative.`],
];
const facts2 = bank('match', MATCH.map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Use one fact at a time to rule out options.', 'Check asymptotes first, then the sign of $f\'$.'], s: [[t`\text{zeros} \to \text{asymptotes} \to f' \to f''`, why]] })));

// --------------------------------------------------------------- optimization

const fence = family('geometry', (r) => [r.int(3, 20), r.int(0, 1)], (k, wall) => {
  const L = 4 * k, A = wall ? (L * L) / 8 : k * k;
  return { q: wall ? t`You have ${L} m of fence for a rectangular area. One side is a wall and needs no fence. What is the largest area, in m²?` : t`What is the largest area of a rectangle with perimeter ${L} m, in m²?`, a: num(A), h: ['Express one side by the other.', wall ? t`$A(x) = x(${L} - 2x)$, where $x$ is the side at right angles to the wall.` : t`$A(x) = x(${2 * k} - x)$.`], s: [[wall ? t`A'(x) = ${L} - 4x = 0 \Rightarrow x = ${k}` : t`A'(x) = ${2 * k} - 2x = 0 \Rightarrow x = ${k}`, 'Critical point.'], [wall ? t`${k} \cdot ${2 * k} = ${A}` : t`${k} \cdot ${k} = ${A}`, wall ? 'The side along the wall is twice as long.' : 'The best rectangle is a square. At the ends of the range the area is 0.']], check: () => { let m = 0; for (let i = 0; i <= 2000; i++) { const x = ((wall ? L / 2 : 2 * k) * i) / 2000; m = Math.max(m, wall ? x * (L - 2 * x) : x * (2 * k - x)); } return Math.abs(m - A) < 1e-2; } };
});
const box = family('geometry', (r) => [r.int(1, 9), r.int(0, 1)], (k, vol) => ({
  q: t`Squares of side $x$ are cut from the corners of a ${6 * k} cm by ${6 * k} cm sheet, and the sides are folded up. ${vol ? 'What is the largest volume of the box, in cm³?' : 'Which $x$ gives the largest volume?'}`, a: num(vol ? 16 * k ** 3 : k), h: [t`$V(x) = x(${6 * k} - 2x)^2$.`, t`$V'(x) = (${6 * k} - 2x)(${6 * k} - 6x)$.`], s: [[t`x = ${k} \text{ or } x = ${3 * k}`, t`At $x = ${3 * k}$ nothing is left of the base.`], [t`V(${k}) = ${k} \cdot ${4 * k}^2 = ${16 * k ** 3}`, 'The best cut is always one sixth of the side.']], check: () => { let m = 0, a = 0; for (let i = 0; i <= 3000; i++) { const x = (3 * k * i) / 3000, V = x * (6 * k - 2 * x) ** 2; if (V > m) { m = V; a = x; } } return Math.abs(m - 16 * k ** 3) < 1e-6 * k ** 3 && Math.abs(a - k) < 1e-6; },
}));
const openBox = family('cost', (r) => [r.int(1, 6), r.int(0, 1)], (k, closed) => {
  const V = closed ? k ** 3 : 4 * k ** 3, S = closed ? 6 * k * k : 12 * k * k;
  return { q: t`A box with a square base and ${closed ? 'a lid' : 'no lid'} must hold ${V} dm³. What is the least amount of material (surface area) in dm²?`, a: num(S), h: [t`$h = \frac{${V}}{x^2}$, where $x$ is the side of the base.`, t`$S(x) = ${closed ? '2x^2' : 'x^2'} + \frac{${4 * V}}{x}$.`], s: [[t`S'(x) = ${closed ? '4x' : '2x'} - \frac{${4 * V}}{x^2} = 0 \Rightarrow x^3 = ${closed ? V : 2 * V} \Rightarrow x = ${closed ? k : 2 * k}`, 'Critical point.'], [t`S = ${S}`, closed ? 'The best closed box is a cube.' : 'Without a lid, the best box is half as high as it is wide.']], check: () => { let m = Infinity; for (let i = 1; i <= 4000; i++) { const x = (6 * k * i) / 4000; m = Math.min(m, (closed ? 2 : 1) * x * x + (4 * V) / x); } return Math.abs(m - S) < 1e-2; } };
});
const cost = family('cost', (r) => [r.int(1, 9), r.int(1, 9), r.int(0, 50)], (a, k, c) => ({
  q: t`Making $x$ items costs $C(x) = ${co(a)}x^2 + ${c}x + ${a * k * k}$ dollars. For which $x$ is the cost per item smallest?`, a: num(k), h: [t`Cost per item: $\frac{C(x)}{x}$.`, t`$${co(a)}x + ${c} + \frac{${a * k * k}}{x}$.`], s: [[t`${a} - \frac{${a * k * k}}{x^2} = 0 \Rightarrow x^2 = ${k * k}`, 'Differentiate the average cost.'], [t`x = ${k}`, 'The second derivative is positive, so it is a minimum.']], check: ['zeros', `${a} - ${a * k * k}/x^2`, 0.1, 30],
}));
const distance = family('distance', (r) => [r.int(1, 20)], (a) => ({
  q: t`Which $x$ gives the point of the curve $y = \sqrt{x}$ closest to $(${tx(fr(2 * a + 1, 2))}, 0)$?`, a: num(a), h: ['Minimize the square of the distance. It is smallest at the same place.', t`$D(x) = \left(x - ${tx(fr(2 * a + 1, 2))}\right)^2 + x$.`], s: [[t`D'(x) = 2x - ${2 * a + 1} + 1 = 0`, 'No root is needed.'], [t`x = ${a}`, t`$D'' = 2 > 0$: a minimum. The connecting line is perpendicular to the curve.`]], check: ['zeros', `2x - ${2 * a}`, 0, 20],
}));
const product = family('distance', (r) => [r.int(1, 9), r.int(1, 4)], (k, m) => ({
  q: t`Two positive numbers $x$ and $y$ satisfy $xy = ${m * k * k}$. What is the smallest value of $${co(m)}x + y$?`, a: num(2 * m * k), h: [t`$y = \frac{${m * k * k}}{x}$.`, t`$S(x) = ${co(m)}x + \frac{${m * k * k}}{x}$.`], s: [[t`S'(x) = ${m} - \frac{${m * k * k}}{x^2} = 0 \Rightarrow x = ${k}`, 'Only the positive solution counts.'], [t`S(${k}) = ${m * k} + ${m * k} = ${2 * m * k}`, 'Both terms are equal at the minimum.']], check: () => { let best = Infinity; for (let x = 0.01; x < 40; x += 0.001) best = Math.min(best, m * x + (m * k * k) / x); return Math.abs(best - 2 * m * k) < 1e-4; },
}));
const cylinder = one('cost', { q: t`A closed can must hold a fixed volume with the least metal. What is the ratio $\frac{h}{r}$ of height to radius?`, a: num(2), h: [t`$h = \frac{V}{\pi r^2}$ and $S = 2\pi r^2 + \frac{2V}{r}$.`, t`$S'(r) = 4\pi r - \frac{2V}{r^2} = 0$.`], s: [[t`V = 2\pi r^3`, 'From the critical point.'], [t`h = \frac{2\pi r^3}{\pi r^2} = 2r`, 'The height equals the diameter.']], check: () => { let m = Infinity, b = 0; for (let i = 1; i < 6000; i++) { const r = i / 3000, S = 2 * Math.PI * r * r + 2 / r; if (S < m) { m = S; b = r; } } return Math.abs(1 / (Math.PI * b * b) / b - 2) < 0.01; } });
const reflect = one('distance', {
  q: t`Light travels from $A = (0, a)$ to a mirror (the $x$-axis) at $(x, 0)$ and on to $B = (d, b)$. For the shortest path, what does $L'(x) = \frac{x}{\sqrt{x^2 + a^2}} - \frac{d - x}{\sqrt{(d-x)^2 + b^2}} = 0$ say?`, a: pick('The angles of the two rays with the mirror are equal', 'The light hits the mirror exactly halfway', 'Both parts of the path have the same length', 'The light hits the mirror at a right angle'), h: ['Read each fraction as a side ratio in a right triangle.', 'Horizontal side over hypotenuse is a cosine.'], s: [[t`\cos\alpha = \cos\beta \Rightarrow \alpha = \beta`, 'The law of reflection follows from the principle of the shortest path.']],
});

// ------------------------------------------------------------ Newton's method

const rootStep = family('step', (r) => [r.int(2, 30), r.int(1, 6)], (a, x) => ({
  q: t`Use one Newton step for $f(x) = x^2 - ${a}$ from $x_0 = ${x}$. Give $x_1$ exactly.`, a: num(fr(x * x + a, 2 * x)), h: ['Height divided by slope is the size of the step.', t`$f(${x}) = ${x * x - a}$ and $f'(${x}) = ${2 * x}$.`], s: [[t`x_1 = ${x} - \frac{${x * x - a}}{${2 * x}} = ${tx(fr(x * x + a, 2 * x))}`, t`An estimate of $\sqrt{${a}} \approx ${Math.sqrt(a).toFixed(3)}$.`]], check: ['same', `${x} - (${x}^2 - ${a})/(2*${x})`],
}));
const cubicStep = family('step', (r): [number, number, number] => { for (;;) { const x = nz(r, -3, 3), p = r.int(-5, 5), q = nz(r, -8, 8); if (3 * x * x + p !== 0 && x ** 3 + p * x + q !== 0) return [x, p, q]; } }, (x, p, q) => {
  const f = [1, 0, p, q], y = x ** 3 + p * x + q, m = 3 * x * x + p;
  return { q: t`Use one Newton step for $f(x) = ${tx(poly(f))}$ from $x_0 = ${x}$. Give $x_1$ exactly.`, a: num(fr(x * m - y, m)), h: ['You need the height and the slope at the guess.', t`$f(${x}) = ${y}$ and $f'(${x}) = ${m}$.`], s: [[t`f'(x) = ${tx(poly([3, 0, p]))}`, 'Differentiate.'], [t`x_1 = ${x} - \left(\frac{${y}}{${m}}\right) = ${tx(fr(x * m - y, m))}`, 'Previous guess minus height over slope.']], check: ['same', `(${x}) - ((${x})^3 + (${p})*(${x}) + (${q}))/(3*(${x})^2 + (${p}))`] };
});
const twoSteps = family('step', (r): [number, number] => { for (;;) { const a = r.int(2, 12), x = r.int(1, 3); if (x * x !== a) return [a, x]; } }, (a, x) => {
  const g = x * x + a, h = 2 * x, first = fr(g, h), [p, q] = first.split('/').map(Number) as [number, number?], d = q ?? 1;
  return { q: t`Estimate $\sqrt{${a}}$ with two Newton steps for $x^2 - ${a}$ from $x_0 = ${x}$. Give $x_2$ exactly.`, a: num(fr(p * p + a * d * d, 2 * p * d)), h: [t`The step simplifies to $\frac{1}{2}\left(x + \frac{${a}}{x}\right)$.`, t`$x_1 = ${tx(first)}$.`], s: [[t`x_1 = \tfrac{1}{2}\left(${x} + ${tx(fr(a, x))}\right) = ${tx(first)}`, 'The mean of the guess and its partner.'], [t`x_2 = ${tx(fr(p * p + a * d * d, 2 * p * d))} \approx ${((p * p + a * d * d) / (2 * p * d)).toFixed(4)}`, t`The true value is about ${Math.sqrt(a).toFixed(4)}.`]], check: ['same', `(${first} + ${a}/(${first}))/2`] };
});
const iterations = bank('setup', ([
  ['x^2 - 7', '(x + 7/x)/2', t`\sqrt{7}`, t`$x - \frac{x^2 - 7}{2x}$.`], ['x^3 - 5', '(2x + 5/x^2)/3', t`\sqrt[3]{5}`, t`$x - \frac{x^3 - 5}{3x^2}$.`], ['1/x - 3', '2x - 3x^2', t`\tfrac{1}{3} \text{ without dividing}`, t`$x + x^2\left(\frac{1}{x} - 3\right)$.`], ['e^x - 2', 'x - 1 + 2e^(-x)', t`\ln 2`, t`$x - \frac{e^x - 2}{e^x}$.`],
] as const).map(([f, g, goal, h]) => ({ q: t`Newton’s method for $f(x) = ${tx(f)}$ finds $${goal}$. Write the next guess as a formula in the guess $x$.`, a: ex(g, { domain: { x: [0.2, 3] } }), h: ['Start from the general formula and put in this $f$.', h], s: [[t`x - \frac{f(x)}{f'(x)} = ${tx(g)}`, 'Simplify the fraction.']] as [string, string][], check: () => { const F0 = ev(f); return [0.4, 0.9, 1.7].every((x) => { const m = (F0(x + 1e-5) - F0(x - 1e-5)) / 2e-5; return Math.abs(x - F0(x) / m - ev(g)(x)) < 1e-5; }); } })));
const solveFor = bank('setup', ([
  ['x^3 + x - 1', 'x^3 + x = 1', 0.6823278038, 1, 3], ['x - cos(x)', 'cos(x) = x', 0.7390851332, 1, 3], ['e^x + x', 'e^x = -x', -0.5671432904, 0, 3], ['x^3 - x - 1', 'x^3 = x + 1', 1.3247179572, 1.5, 3], ['ln(x) + x - 3', 'ln(x) = 3 - x', 2.2079400316, 2, 3],
] as const).map(([f, e, x, start, d]) => ({ q: t`Solve $${tx(e)}$ to ${d} decimals with Newton’s method. A calculator is fine. Start at $x_0 = ${start}$.`, a: num(String(x), 0.0006), h: ['Bring everything to one side.', t`$f(x) = ${tx(f)}$.`], s: [[t`f(x) = ${tx(f)}, \quad x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`, 'Repeat until three decimals stop changing.'], [t`x \approx ${x.toFixed(4)}`, 'Put it back into the equation to check.']] as [string, string][], check: () => Math.abs(ev(f)(x)) < 1e-6 })));
const trouble = bank('limits', ([
  [t`$f(x) = x^2 - 4x + 1$ and $x_0 = 2$. What happens?`, t`There is no $x_1$, because $f'(2) = 0$`, [t`$x_1 = 2$`, 'The method finds the smaller root', 'The guesses go back and forth between two values'], 'The tangent at the vertex is level and never meets the axis.'],
  [t`$f(x) = x^3 - 2x + 2$ and $x_0 = 0$. What happens?`, t`The guesses go $0, 1, 0, 1, \dots$`, ['The method finds the root quickly', 'There is no first step', 'The guesses grow without bound'], t`$0 - \frac{2}{-2} = 1$ and $1 - \frac{1}{1} = 0$.`],
  [t`$f(x) = x^2 + 1$. What can Newton’s method do?`, 'It can never settle, because there is no real root', ['It finds the smallest value of the curve', t`It finds $x = 1$`, 'It needs a larger first guess'], 'If the guesses settled at a number, that number would be a root.'],
  [t`$f$ has several roots. Which one does the method find?`, 'It depends on the first guess, and need not be the closest root', ['Always the closest root', 'Always the largest root', 'All of them, one after the other'], 'A nearly level tangent can throw the guess far away.'],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Think of the tangent line at the guess.', 'Where does it meet the axis?'], s: [[t`x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`, why]] as [string, string][] })));
const newtonProof = one('setup', {
  q: t`Derive Newton’s formula. Put the steps in order.`, a: proof([t`Take the tangent line at $(x_n, f(x_n))$: $y = f(x_n) + f'(x_n)(x - x_n)$.`, t`Let $x_{n+1}$ be where it meets the axis: $0 = f(x_n) + f'(x_n)(x_{n+1} - x_n)$.`, t`Because $f'(x_n) \ne 0$, divide: $x_{n+1} - x_n = -\frac{f(x_n)}{f'(x_n)}$.`, t`Add $x_n$ to both sides.`], [t`Because $f(x_n) = 0$, the slope is 0.`, t`Differentiate both sides with respect to $x_n$.`]),
  h: ['Replace the curve by a line.', 'Start with the equation of the tangent.'], s: [[t`x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`, t`The condition $f'(x_n) \ne 0$ is used in exactly one place.`]],
});

export const exercises: Record<string, ExerciseSet> = {
  'extreme-values': { families: { critical, rootCrit, closedMax, closedTrans, facts }, tiers: [
    [critical(-1, 1, 0), facts(2), critical(0, 2, 5), facts(1)],
    [closedMax(-1, 1, 2, -2, 3, 0), closedMax(0, 2, 1, -1, 3, 1), rootCrit(1, 1), closedTrans(1), facts(0), closedTrans(0)],
    [closedTrans(3), rootCrit(2, -1), fermat]] },
  'mean-value': { families: { findC, findCubic, applies, bound, rolleCount }, tiers: [
    [findC(1, 0, 1, 3), applies(0), bound(3, 0, 5, 2, 0), applies(1)],
    [findCubic(1, 0), applies(2), findC(-2, 5, -1, 4), bound(-1, 2, 4, 3, 1), rolleCount(3, 5, 1), applies(4)],
    [findCubic(2, -4), rolleCount(2, 7, 2), constProof]] },
  'first-derivative': { families: { rising, which, trans, signs }, tiers: [
    [rising(-1, 1, 0, 0), which(-1, 1, 0, 0, 0), signs(0, 3, 1, 0), rising(0, 4, 1, 1)],
    [which(-2, 1, 3, 0, 1), trans(0), rising(-2, 3, 5, 0), trans(1), signs(1, -2, 2, 1), which(0, 2, 4, 1, 0)],
    [trans(2), trans(4), monotone]] },
  concavity: { families: { inflection, up, second, relate, inflExp }, tiers: [
    [inflection(1, 1, 0, 2), relate(0), second(-1, 1, 0, 1), relate(3)],
    [up(1, 2, 0), inflection(2, -1, 3, 0), relate(1), second(0, 4, 2, 0), inflExp(1), up(2, 0, 1)],
    [inflExp(0), inflExp(3), cubicMid]] },
  lhopital: { families: { zero, twice, growth, forms, power: powerE, fail }, tiers: [
    [zero(3, 2, 'sin', 'lin'), growth(0), zero(4, 1, 'exp', 'lin'), fail(0)],
    [twice(1, 1, 0), growth(1), forms(0), zero(5, 2, 'ln', 'sin'), powerE(3, 1, 0), twice(2, 3, 1)],
    [forms(2), forms(4), fail(1)]] },
  'curve-sketching': { families: { rational, cubic: cubicF, slant, facts: facts2 }, tiers: [
    [rational(2, 1, 3), facts2(3), rational(-1, 4, -2), facts2(0)],
    [cubicF(1, 1, 0), slant(1, 2, 1, 3), facts2(2), facts2(1), slant(2, -1, -3, 4), cubicF(-1, 2, 3)],
    [cubicF(2, 1, -5), slant(-1, 3, 2, -2), facts2(4)]] },
  optimization: { families: { fence, box, openBox, cost, distance, product }, tiers: [
    [fence(10, 0), product(5, 1), fence(6, 1), cost(2, 5, 10)],
    [box(2, 0), distance(3), openBox(2, 0), box(3, 1), product(3, 2), openBox(4, 1)],
    [cylinder, distance(6), reflect]] },
  newton: { families: { rootStep, cubicStep, twoSteps, iterations, solveFor, trouble }, tiers: [
    [rootStep(5, 2), rootStep(10, 3), trouble(0), cubicStep(1, 1, -1)],
    [iterations(0), cubicStep(2, -3, 1), twoSteps(3, 2), trouble(1), solveFor(0), trouble(3)],
    [iterations(2), solveFor(3), newtonProof]] },
};
