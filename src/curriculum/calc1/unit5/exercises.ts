import { bank, co, ex, F as ev, family, fr, num, nz, one, pick, poly, proof, sg, t, tx, type ExerciseSet } from '../../authoring';

const P = (c: number[], v = 'x') => tx(poly(c, v));
const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);
const at = (c: number[], x: number) => c.reduce((s, k) => s * x + k, 0);
const POS: [number, number] = [0.3, 4];
const anti = (src: string, dom?: [number, number]) => ex(src, { upToConstant: true, ...(dom ? { domain: { x: dom } } : {}) });
const CTIP = 'Add $+ C$.';
/** Simpson's rule, used only to check answers. */
const area = (f: (x: number) => number, a: number, b: number) => { const n = 2000, h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };

// ------------------------------------------------------------ antiderivatives

const power = family('basic', (r) => [nz(r, -4, 4), nz(r, -5, 5), r.int(-9, 9)], (a, b, c) => {
  const f = poly([3 * a, 2 * b, c]), G = poly([a, b, c, 0]);
  return { q: t`Find $\displaystyle\int (${tx(f)})\,dx$.`, a: anti(G), h: ['Raise each exponent by 1 and divide by the new exponent.', t`$\int ${3 * a}x^2\,dx = ${co(a)}x^3$.`], s: [[t`${tx(G)} + C`, 'Term by term. Check by differentiating.']], check: ['anti', f] };
});
const rewrite = bank('rewrite', ([
  ['sqrt(x)', '2/3x^(3/2)', 'x^{1/2}', t`\frac{x^{3/2}}{3/2}`], ['1/x^3', '-1/(2x^2)', 'x^{-3}', t`\frac{x^{-2}}{-2}`], ['(x^2+1)/x', 'x^2/2 + ln(x)', t`x + \frac{1}{x}`, t`\frac{x^2}{2} + \ln|x|`], ['(x+1)^2', 'x^3/3 + x^2 + x', 'x^2 + 2x + 1', t`\frac{x^3}{3} + x^2 + x`], ['(x-1)/sqrt(x)', '2/3x^(3/2) - 2sqrt(x)', 'x^{1/2} - x^{-1/2}', t`\frac{2}{3}x^{3/2} - 2x^{1/2}`], ['x(x^2-4)', 'x^4/4 - 2x^2', 'x^3 - 4x', t`\frac{x^4}{4} - 2x^2`], ['tan(x)^2', 'tan(x) - x', t`\sec^2 x - 1`, t`\tan x - x`], ['5/x - 2/x^2', '5ln(x) + 2/x', t`5x^{-1} - 2x^{-2}`, t`5\ln|x| + \frac{2}{x}`],
] as const).map(([f, G, r, st]) => ({ q: t`Find $\displaystyle\int ${tx(f)}\,dx$${f.startsWith('tan') ? '' : t` for $x > 0$`}.`, a: anti(G, f.startsWith('tan') ? [-1.2, 1.2] : POS), h: ['Rewrite it as a sum of terms you know.', `$${r}$.`], s: [[r, 'Rewrite first.'], [`${st} + C`, 'Integrate term by term.']] as [string, string][], check: ['anti', f] as const })));
const table = family('basic', (r) => [nz(r, -6, 6), nz(r, -6, 6), r.pick(['sin', 'cos', 'exp'] as const), r.pick(['x', '1/x', 'sec'] as const)], (a, b, f, g) => {
  const A = { sin: ['sin(x)', '-cos(x)', -1], cos: ['cos(x)', 'sin(x)', 1], exp: ['e^x', 'e^x', 1] }[f] as [string, string, number], B = { x: ['x', 'x^2/2'], '1/x': ['1/x', 'ln(x)'], sec: ['sec(x)^2', 'tan(x)'] }[g] as [string, string], base = A[1].replace('-', ''), s = a * A[2];
  const src = `${co(a)}${A[0]} ${b < 0 ? '-' : '+'} ${g === '1/x' ? `${Math.abs(b)}/x` : `${co(Math.abs(b))}${B[0]}`}`, G = `${co(s)}${base} ${b < 0 ? '-' : '+'} ${g === 'x' ? `${tx1(Math.abs(b))}x^2` : `${co(Math.abs(b))}${B[1]}`}`;
  return { q: t`Find $\displaystyle\int \left(${tx(src)}\right)dx$${g === '1/x' ? t` for $x > 0$` : ''}.`, a: anti(G, g === 'sec' ? [-1.2, 1.2] : g === '1/x' ? POS : undefined), h: ['Which functions have these derivatives?', f === 'sin' ? t`$(\cos x)' = -\sin x$, so the sign changes.` : CTIP], s: [[t`${tx(G)} + C`, 'Two entries from the table.']], check: ['anti', src] };
});
function tx1(b: number): string { return b % 2 === 0 ? co(b / 2) : `${b}/2`; }
const initial = family('initial', (r) => [nz(r, -3, 3), nz(r, -5, 5), r.int(-3, 3), r.int(-9, 9)], (a, b, k, y) => {
  const C = y - a * k ** 3 - b * k * k, G = poly([a, b, 0, C]);
  return { q: t`Find $f$ if $f'(x) = ${P([3 * a, 2 * b, 0])}$ and $f(${k}) = ${y}$.`, a: ex(G), h: [t`$f(x) = ${P([a, b, 0, 0])} + C$.`, 'Use the given point to find $C$.'], s: [[t`f(${k}) = ${a * k ** 3 + b * k * k} + C = ${y}`, 'Put in the point.'], [t`C = ${C} \Rightarrow f(x) = ${tx(G)}`, 'Exactly one member of the family passes through the point.']], check: () => at([a, b, 0, C], k) === y };
});
const fall = family('initial', (r): [number, number, number] => { for (;;) { const k = r.int(1, 6), h0 = r.int(0, 3), T = r.int(1, 4); if (h0 + 2 * k * T - T * T >= 0) return [k, h0, T]; } }, (k, h0, T) => ({
  q: t`A ball is thrown up at ${10 * k} m/s from a height of ${5 * h0} m. Its acceleration is $-10$ m/s². What is its height after ${T} s?`, a: num(5 * h0 + 10 * k * T - 5 * T * T), h: ['Integrate twice.', t`$v(t) = ${10 * k} - 10t$ and $s(t) = ${h0 ? `${5 * h0} + ` : ''}${10 * k}t - 5t^2$.`], s: [[t`v(t) = -10t + ${10 * k}, \quad s(t) = -5t^2 + ${10 * k}t ${h0 ? `+ ${5 * h0}` : ''}`, 'Each integration has its own constant: initial speed and initial height.'], [t`s(${T}) = ${5 * h0 + 10 * k * T - 5 * T * T}`, 'Put in the time.']], check: () => { let v = 10 * k, s = 5 * h0; const dt = T / 20000; for (let i = 0; i < 20000; i++) { s += v * dt - 5 * dt * dt; v -= 10 * dt; } return Math.abs(s - (5 * h0 + 10 * k * T - 5 * T * T)) < 1e-6; },
}));
const unique = one('basic', {
  q: t`$F$ and $G$ are antiderivatives of the same $f$ on an interval. Why is $F - G$ constant?`, a: pick(t`$(F - G)' = f - f = 0$, and by the mean value theorem a function with derivative 0 on an interval is constant`, t`Because every antiderivative is written with $+ C$`, t`Because $F = G$`, t`Because $f$ is continuous`), h: ['Differentiate the difference.', 'Which theorem turns information about a derivative into information about the function?'], s: [[t`(F - G)' = 0 \Rightarrow F - G = C`, 'On two separate intervals the constants may differ. That is why $\\ln|x| + C$ can have one $C$ on each side of 0.']],
});

// --------------------------------------------------------------- Riemann sums

const compute = family('compute', (r) => [r.int(1, 3), r.int(0, 5), r.pick([2, 3, 4]), r.int(0, 2), r.int(1, 2)], (a, c, n, rule, d) => {
  const f = [a, 0, c], xs = Array.from({ length: n }, (_, i) => (i + [0, 0.5, 1][rule]!) * d), v = xs.reduce((s, x) => s + at(f, x) * d, 0);
  return { q: t`Compute the ${['left', 'midpoint', 'right'][rule]!} Riemann sum of $f(x) = ${P(f)}$ on $[0, ${n * d}]$ with $n = ${n}$.`, a: num(v), h: [t`$\Delta x = ${d}$.`, t`Sample points: ${xs.join(', ')}.`], s: [[t`(${xs.map((x) => at(f, x)).join(' + ')}) \cdot ${d} = ${v}`, t`The exact area is $${tx(fr(a * (n * d) ** 3 + 3 * c * n * d, 3))}$.`]], check: () => Math.abs(v - xs.reduce((s, x) => s + (a * x * x + c) * d, 0)) < 1e-9 && Math.abs(xs[0]! - [0, d / 2, d][rule]!) < 1e-9 };
});
const fromTable = family('compute', (r) => [r.int(1, 9), r.int(1, 9), r.int(1, 9), r.int(1, 9), r.int(1, 9), r.pick([2, 5, 10]), r.int(0, 1)], (a, b, c, d, e, h, right) => {
  const v = (right ? b + c + d + e : a + b + c + d) * h;
  return { q: t`A pump is read every ${h} minutes. Rates in L/min: ${a}, ${b}, ${c}, ${d}, ${e}. Estimate the total volume with the ${right ? 'right' : 'left'} sum, in liters.`, a: num(v), h: ['Five readings make four time pieces.', `Leave out the ${right ? 'first' : 'last'} reading.`], s: [[t`(${(right ? [b, c, d, e] : [a, b, c, d]).join(' + ')}) \cdot ${h} = ${v}`, 'Rate times time, added up.']], check: ['same', `(${(right ? [b, c, d, e] : [a, b, c, d]).join('+')})*${h}`] };
});
const JUDGE: [string, string, string[], string][] = [
  [t`$f$ is falling on $[a, b]$. How does the left sum compare with the integral?`, 'It is too large', ['It is too small', 'It is exact', 'It depends on the bend'], 'In each piece the left end is the highest point.'], [t`$f$ is rising on $[a, b]$. How does the left sum compare with the integral?`, 'It is too small', ['It is too large', 'It is exact', 'It depends on the bend'], 'In each piece the left end is the lowest point.'], [t`$f$ bends up. How does the average of left and right sum (the trapezoid rule) compare with the integral?`, 'It is too large', ['It is too small', 'It is exact', 'It depends on whether $f$ rises'], 'Chords of a bowl lie above the curve.'],
  [t`$f$ is linear and $n = 5$. Which sum is exact?`, 'The midpoint sum', ['The left sum', 'The right sum', 'None of them'], 'In each piece the part cut off on one side equals the part added on the other.'],
];
const judge = bank('estimate', JUDGE.map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Draw one single rectangle.', 'Does it stick out above the curve or not?'], s: [[t`L_n = \sum f(x_{i-1})\Delta x, \quad R_n = \sum f(x_i)\Delta x`, why]] })));
const gap = family('estimate', (r) => [r.int(1, 9), r.int(2, 8), r.pick([1, 10, 100])], (d, L, p) => ({
  q: t`$f$ rises from ${d} to ${2 * d} on an interval of length ${L}. How large must $n$ be so that $R_n - L_n = \frac{1}{${p}}$?`, a: num(d * L * p), h: [t`$R_n - L_n = (f(b) - f(a))\,\Delta x$, because all other terms cancel.`, t`$${d} \cdot \frac{${L}}{n} = \frac{1}{${p}}$.`], s: [[t`n = ${d} \cdot ${L} \cdot ${p} = ${d * L * p}`, 'All the difference rectangles, stacked, fill one column.']], check: ['same', `${d}*${L}*${p}`],
}));
const limitSum = family('limit', (r) => [r.int(1, 6), r.int(0, 6), r.int(0, 1)], (a, b, sq) => ({
  q: t`Find $\displaystyle\lim_{n \to \infty}\sum_{i=1}^{n}\left(${sq ? t`${co(3 * a)}\left(\frac{i}{n}\right)^2` : t`${co(2 * a)} \cdot \frac{i}{n}`.replace(' \\cdot', '')}${b ? ` + ${b}` : ''}\right)\frac{1}{n}$.`, a: num(a + b), h: ['Read it as a Riemann sum on $[0, 1]$.', t`$x_i = \frac{i}{n}$ and $\Delta x = \frac{1}{n}$.`], s: [[t`\int_0^1 \left(${sq ? `${co(3 * a)}x^2` : `${co(2 * a)}x`}${b ? ` + ${b}` : ''}\right)dx`, 'The limit is an integral.'], [t`${a} ${b ? `+ ${b} = ${a + b}` : ''}`, sq ? t`Or use $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$.` : t`Or use $\sum i = \frac{n(n+1)}{2}$.`]], check: () => { const n = 200000; let s = 0; for (let i = 1; i <= n; i++) s += ((sq ? 3 * a * (i / n) ** 2 : 2 * a * (i / n)) + b) / n; return Math.abs(s - a - b) < 1e-3; },
}));
const squares = one('limit', {
  q: t`Prove $\int_0^1 x^2\,dx = \frac{1}{3}$ with right sums. Put the steps in order.`, a: proof([t`Take $\Delta x = \frac{1}{n}$ and $x_i = \frac{i}{n}$.`, t`$R_n = \sum_{i=1}^{n}\frac{i^2}{n^2} \cdot \frac{1}{n} = \frac{1}{n^3}\sum_{i=1}^{n} i^2$.`, t`Use the formula: $R_n = \frac{n(n+1)(2n+1)}{6n^3}$.`, t`Divide: $R_n = \frac{1}{6}\left(1 + \frac{1}{n}\right)\left(2 + \frac{1}{n}\right)$.`, t`Let $n \to \infty$: $\frac{1}{6} \cdot 1 \cdot 2 = \frac{1}{3}$.`], [t`$R_n = \left(\sum_{i=1}^{n}\frac{i}{n}\right)^2$.`, t`$\sum i^2 = \left(\frac{n(n+1)}{2}\right)^2$.`]),
  h: ['Write the sum, then take out everything without $i$.', 'Which formula do you know for a sum of squares?'], s: [[t`\frac{n(n+1)(2n+1)}{6n^3} \to \frac{2}{6} = \frac{1}{3}`, 'The formula for sums of squares does the work. The fundamental theorem will make this a one-line calculation.']],
});

// ---------------------------------------------------------- definite integral

const line = family('geometry', (r): [number, number, number, number] => { for (;;) { const m = nz(r, -3, 3), z = r.int(-3, 5), a = r.int(-5, 2), b = r.int(a + 2, 7); if (z > a && z < b) return [m, z, a, b]; } }, (m, z, a, b) => ({
  q: t`Find $\displaystyle\int_{${a}}^{${b}} (${P([m, -m * z])})\,dx$ with areas of triangles.`, a: num(fr(m * ((b - z) ** 2 - (a - z) ** 2), 2)), h: [t`The line crosses the axis at $x = ${z}$.`, 'Two triangles, one above and one below the axis.'], s: [[t`${m < 0 ? '' : '-'}\frac{${z - a} \cdot ${Math.abs(m) * (z - a)}}{2} ${m < 0 ? '-' : '+'} \frac{${b - z} \cdot ${Math.abs(m) * (b - z)}}{2}`, 'The part below counts as negative.'], [t`= ${tx(fr(m * ((b - z) ** 2 - (a - z) ** 2), 2))}`, 'Add.']], check: ['integral', poly([m, -m * z]), String(a), String(b)],
}));
const circle = family('geometry', (r) => [r.int(1, 8), r.int(0, 2)], (R, k) => {
  const v = k === 0 ? fr(R * R, 2) : fr(R * R, 4), [n, d] = v.split('/') as [string, string?], lo = k === 0 ? -R : k === 1 ? 0 : -R, hi = k === 2 ? 0 : R;
  return { q: t`Find $\displaystyle\int_{${lo}}^{${hi}} \sqrt{${R * R} - x^2}\,dx$ exactly.`, a: num(`${n}pi${d ? `/${d}` : ''}`), h: ['What does the graph look like?', t`It is the upper half of a circle with radius ${R}.`], s: [[t`\frac{1}{${k === 0 ? 2 : 4}}\pi \cdot ${R}^2 = ${tx(`${n}pi${d ? `/${d}` : ''}`)}`, k === 0 ? 'Half a disk.' : 'A quarter of a disk.']], check: () => Math.abs(area((x) => Math.sqrt(Math.max(0, R * R - x * x)), lo, hi) - Number(n) * Math.PI / Number(d ?? 1)) < 1e-2 };
});
const split = family('properties', (r) => [r.int(-9, 9), r.int(-9, 9), r.int(2, 5), nz(r, -4, 4), r.int(1, 6)], (p, q, k, m, w) => ({
  q: t`$\displaystyle\int_0^{${w}} f\,dx = ${p}$ and $\displaystyle\int_{${w}}^{${w + 4}} f\,dx = ${q}$. Find $\displaystyle\int_0^{${w + 4}} (${k}f(x) ${sg(m)})\,dx$.`, a: num(k * (p + q) + m * (w + 4)), h: [t`Join the intervals: $\int_0^{${w + 4}} f\,dx = ${p + q}$.`, t`The constant contributes $${m} \cdot ${w + 4}$.`], s: [[t`${k} \cdot ${paren(p + q)} ${sg(m)} \cdot ${w + 4} = ${k * (p + q) + m * (w + 4)}`, 'Sums and constant factors may be split.']], check: () => { const f = (x: number) => (x < w ? p / w : q / 4); let s = 0; const n = 4000, h = (w + 4) / n; for (let i = 0; i < n; i++) s += (k * f((i + 0.5) * h) + m) * h; return Math.abs(s - k * (p + q) - m * (w + 4)) < 0.2; },
}));
const back = family('properties', (r) => [nz(r, -9, 9), nz(r, -9, 9), r.int(1, 4)], (p, q, a) => ({
  q: t`$\displaystyle\int_{${a}}^{${a + 5}} f\,dx = ${p}$ and $\displaystyle\int_{${a + 2}}^{${a + 5}} f\,dx = ${q}$. Find $\displaystyle\int_{${a + 2}}^{${a}} f\,dx$.`, a: num(q - p), h: ['The limits are in reverse order.', t`$\int_{${a}}^{${a + 2}} f\,dx = ${p} - ${paren(q)}$.`], s: [[t`\int_{${a + 2}}^{${a}} = -\int_{${a}}^{${a + 2}} = -(${p - q}) = ${q - p}`, 'Subtract the part you do not need, then turn the sign.']], check: ['same', `-(${p} - ${paren(q)})`],
}));
const symmetry = bank('properties', ([
  [t`\int_{-3}^{3}(x^5 - 4x^3 + \sin x)\,dx`, '0', (x: number) => x ** 5 - 4 * x ** 3 + Math.sin(x), -3, 3, 'Every term is odd.'], [t`\int_{-2}^{2}(x^3 + 5)\,dx`, '20', (x: number) => x ** 3 + 5, -2, 2, t`$x^3$ is odd and gives 0. The constant gives $5 \cdot 4$.`], [t`\int_{-1}^{1}\left(x\cos x + 3\right)dx`, '6', (x: number) => x * Math.cos(x) + 3, -1, 1, t`$x\cos x$ is odd times even, so odd. The constant gives $3 \cdot 2$.`], [t`\int_{-4}^{4}|x|\,dx`, '16', Math.abs, -4, 4, t`Even: twice a triangle with area 8.`], [t`\int_{-\pi}^{\pi}\left(x^2\sin x + 1\right)dx`, '2pi', (x: number) => x * x * Math.sin(x) + 1, -Math.PI, Math.PI, t`$x^2\sin x$ is odd. The constant gives the length of the interval.`],
] as const).map(([q, v, f, a, b, why]) => ({ q: `Find $\\displaystyle ${q}$ using symmetry.`, a: num(v), h: ['Which terms are odd, which are even?', 'Odd terms give 0 on a symmetric interval.'], s: [[t`\int_{-a}^{a}\text{odd} = 0`, why]] as [string, string][], check: () => Math.abs(area(f, a, b) - ev(v)(0)) < 1e-3 })));
const compareB = bank('compare', ([
  [t`Which estimate follows directly from $1 \le \sqrt{1 + x^4} \le \sqrt{17}$ on $[0, 2]$?`, t`$2 \le \int_0^2\sqrt{1+x^4}\,dx \le 2\sqrt{17}$`, [t`$1 \le \int_0^2\sqrt{1+x^4}\,dx \le \sqrt{17}$`, t`$0 \le \int_0^2\sqrt{1+x^4}\,dx \le 2$`, t`$\int_0^2\sqrt{1+x^4}\,dx = \sqrt{17}$`], 'Multiply the bounds by the length of the interval, 2.'],
  [t`Which integral is largest: $A = \int_0^1 x\,dx$, $B = \int_0^1 x^2\,dx$, $C = \int_0^1\sqrt{x}\,dx$?`, t`$C$`, [t`$A$`, t`$B$`, 'All are equal'], t`On $[0, 1]$: $x^2 \le x \le \sqrt{x}$.`], [t`$\int_0^4 f\,dx = 0$ and $f$ is continuous. What must be true?`, t`$f$ has a zero in $[0, 4]$`, [t`$f(x) = 0$ for all $x$`, t`$f(0) = f(4)$`, t`$f$ is an odd function`], 'If $f$ were always positive or always negative, the integral would not be 0.'],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Think of areas.', 'Compare the heights of the functions first.'], s: [[t`f \le g \Rightarrow \int_a^b f\,dx \le \int_a^b g\,dx`, why]] as [string, string][] })));

// ------------------------------------------------------------------------ ftc

const polyI = family('evaluate', (r): [number, number, number, number, number] => { const a = r.int(-3, 2); return [nz(r, -3, 3), r.int(-4, 4), r.int(-6, 6), a, r.int(a + 1, 4)]; }, (p, q, c, a, b) => {
  const G = [p, q, c, 0], f = poly([3 * p, 2 * q, c]);
  return { q: t`Evaluate $\displaystyle\int_{${a}}^{${b}} (${tx(f)})\,dx$.`, a: num(at(G, b) - at(G, a)), h: [t`An antiderivative is $F(x) = ${P(G)}$.`, t`Compute $F(${b}) - F(${a})$.`], s: [[t`F(${b}) = ${at(G, b)}, \quad F(${a}) = ${at(G, a)}`, 'Upper end first.'], [t`${at(G, b)} - ${paren(at(G, a))} = ${at(G, b) - at(G, a)}`, 'Mind the signs.']], check: ['integral', f, String(a), String(b)] };
});
const functions = bank('evaluate', ([
  ['sin(x)', '0', 'pi', '2', t`[-\cos x]_0^{\pi} = 1 + 1`, 'One arch of the sine has area 2.'], ['1/x', '1', 'e^3', '3', t`[\ln x]_1^{e^3} = 3 - 0`, 'The logarithm is an area.'], ['e^x', '0', 'ln(5)', '4', t`[e^x]_0^{\ln 5} = 5 - 1`, t`$e^{\ln 5} = 5$.`], ['sqrt(x)', '0', '9', '18', t`\left[\tfrac{2}{3}x^{3/2}\right]_0^9 = \tfrac{2}{3} \cdot 27`, t`$9^{3/2} = 27$.`], ['sec(x)^2', '0', 'pi/4', '1', t`[\tan x]_0^{\pi/4} = 1 - 0`, 'Standard derivative of the tangent.'], ['1/(1+x^2)', '0', '1', 'pi/4', t`[\arctan x]_0^1 = \tfrac{\pi}{4}`, 'A fraction whose area contains π.'], ['1/x^2', '1', '4', '3/4', t`\left[-\tfrac{1}{x}\right]_1^4 = -\tfrac{1}{4} + 1`, 'Two minus signs.'], ['cos(x)', '0', 'pi/6', '1/2', t`[\sin x]_0^{\pi/6} = \tfrac{1}{2}`, 'Exact value from the unit circle.'],
] as const).map(([f, a, b, v, st, why]) => ({ q: t`Evaluate $\displaystyle\int_{${tx(a)}}^{${tx(b)}} ${tx(f)}\,dx$.`, a: num(v), h: ['Find an antiderivative in the table.', 'Upper value minus lower value.'], s: [[st, why]] as [string, string][], check: ['integral', f, a, b] as const })));
const part1 = family('part1', (r) => [r.int(2, 4), r.pick(['sin', 'exp', 'sqrt', 'frac'] as const), r.int(0, 5), r.int(0, 2)], (n, f, a, k) => {
  const f1 = { sin: (u: string) => `sin(${u})`, exp: (u: string) => `e^(-${u}^2)`, sqrt: (u: string) => `sqrt(1+${u}^4)`, frac: (u: string) => `1/(1+${u}^3)` }[f], up = k === 0 ? 'x' : `x^${n}`, chain = k === 0 ? '' : `${n}x${n === 2 ? '' : `^${n - 1}`}*`, fx = k === 0 ? f1('x') : f1(`(x^${n})`), low = k === 2, ans = `${low ? '-' : ''}${chain}${f === 'frac' ? `(${fx})` : fx}`;
  return { q: t`Find $\displaystyle\frac{d}{dx}\int_{${low ? up : a}}^{${low ? a : up}} ${tx(f1('t'))}\,dt$.`, a: ex(ans, { domain: { x: [0.2, 1.6] } }), h: ['Do not try to compute the integral.', k === 0 ? 'Part 1: the derivative is the integrand at the upper end.' : t`Put in the end $x^${n}$, then multiply by its derivative.${low ? ' The variable end is the lower one, so there is a minus sign.' : ''}`], s: [[tx(ans), k === 0 ? 'The lower end does not matter.' : 'Chain rule.']],
    check: () => { const g = ev(f1('x')), F = (x: number) => { const e = k === 0 ? x : x ** n; return low ? area(g, e, a) : area(g, a, e); }, x = 1.1, h = 1e-3, m = (F(x + h) - F(x - h)) / (2 * h); return Math.abs(m - ev(ans)(x)) < 1e-3 * Math.max(1, Math.abs(m)); } };
});
const accum = bank('accumulate', ([
  [t`$A(x) = \int_0^x (t^2 - 4)\,dt$ for $x \ge 0$. At which $x$ is $A$ smallest?`, num(2), t`$A'(x) = x^2 - 4$.`, t`A'(x) = 0 \Rightarrow x = 2`, 'The area is negative before 2 and grows after it.'], [t`$A(x) = \int_1^x \frac{e^t}{t}\,dt$. Find $A(1)$.`, num(0), 'Both ends are equal.', t`\int_1^1 = 0`, 'No width, no area.'], [t`$A(x) = \int_0^x f(t)\,dt$ and $f$ is positive and falling. What does $A$ do?`, pick('It rises and bends down', 'It falls and bends down', 'It rises and bends up', 'It falls and bends up'), t`$A' = f$ and $A'' = f'$.`, t`A' = f > 0, \; A'' = f' < 0`, 'Every new strip adds area, but less and less.'], [t`$\int_0^x f(t)\,dt = x^2 + \sin x$. Find $f(0)$.`, num(1), 'Differentiate both sides.', t`f(x) = 2x + \cos x \Rightarrow f(0) = 1`, 'Part 1 on the left side.'], [t`At which $x$ in $(0, 4)$ does $A(x) = \int_0^x \sin t\,dt$ have a maximum?`, num('pi'), t`$A'(x) = \sin x$.`, t`\sin x = 0, \; + \to - \text{ at } \pi`, 'After π, the area below the axis is subtracted.'],
] as const).map(([q, a, h, st, why]) => ({ q, a, h: [t`Use $A'(x) = f(x)$.`, h], s: [[st, why]] as [string, string][] })));
const ftcProof = one('part1', {
  q: t`Show that $A(x) = \int_a^x f(t)\,dt$ has the derivative $f(x)$, for continuous $f$ (take $h > 0$). Put the steps in order.`, a: proof([t`$A(x+h) - A(x) = \int_x^{x+h} f(t)\,dt$.`, t`Let $m_h$ and $M_h$ be the smallest and largest value of $f$ on $[x, x+h]$.`, t`Then $m_h \cdot h \le \int_x^{x+h} f(t)\,dt \le M_h \cdot h$.`, t`Divide by $h$: $m_h \le \frac{A(x+h) - A(x)}{h} \le M_h$.`, t`For $h \to 0$, $m_h$ and $M_h$ go to $f(x)$, because $f$ is continuous. Squeeze.`], [t`$A(x+h) - A(x) = A(h)$.`, t`Since $F(b) - F(a)$ is the integral, $A' = f$.`]),
  h: ['Look at the extra strip.', 'Trap the strip between two rectangles.'], s: [[t`f(x) \leftarrow m_h \le \frac{A(x+h) - A(x)}{h} \le M_h \to f(x)`, 'Using part 2 here would be circular, because part 2 is proved from part 1.']],
});

// ----------------------------------------------------------------- net change

const displacement = family('motion', (r) => [r.int(1, 5), r.int(1, 6), r.int(2, 6)], (a, z, T) => ({
  q: t`A particle has velocity $v(t) = ${P([2 * a, -2 * a * z], 't')}$ (m/s). Find its displacement from $t = 0$ to $t = ${T}$ in meters.`, a: num(a * T * T - 2 * a * z * T), h: ['Displacement is the integral of the velocity.', t`$\int v\,dt = ${P([a, -2 * a * z, 0], 't')}$.`], s: [[t`[${P([a, -2 * a * z, 0], 't')}]_0^{${T}} = ${a * T * T - 2 * a * z * T}`, 'A negative result means the particle ends up behind its start.']], check: ['integral', poly([2 * a, -2 * a * z]), '0', String(T)],
}));
const distanceF = family('motion', (r): [number, number, number] => { const z = r.int(1, 5); return [r.int(1, 4), z, r.int(z + 1, 8)]; }, (a, z, T) => ({
  q: t`A particle has velocity $v(t) = ${P([2 * a, -2 * a * z], 't')}$ (m/s). Find the total distance it travels from $t = 0$ to $t = ${T}$ in meters.`, a: num(a * z * z + a * (T - z) ** 2), h: [t`Where does it turn? $v(t) = 0$ at $t = ${z}$.`, 'Integrate each part separately and make both positive.'], s: [[t`\left|\int_0^{${z}} v\,dt\right| = ${a * z * z}, \quad \int_{${z}}^{${T}} v\,dt = ${a * (T - z) ** 2}`, 'Split at the turning point.'], [t`${a * z * z} + ${a * (T - z) ** 2} = ${a * z * z + a * (T - z) ** 2}`, t`The displacement is only ${a * (T - z) ** 2 - a * z * z}.`]], check: () => { let s = 0; const n = 20000; for (let i = 0; i < n; i++) s += (Math.abs(2 * a * (((i + 0.5) * T) / n) - 2 * a * z) * T) / n; return Math.abs(s - a * z * z - a * (T - z) ** 2) < 1e-2; },
}));
const tank = family('rates', (r) => [r.int(2, 20), r.int(1, 5), r.int(1, 9), r.int(2, 6)], (V, a, b, T) => ({
  q: t`A tank contains ${10 * V} L. Water flows in at $${co(2 * a)}t + ${b}$ L/min. How many liters does it contain after ${T} min?`, a: num(10 * V + a * T * T + b * T), h: ['Final amount = initial amount + change.', t`$\int_0^{${T}} (${co(2 * a)}t + ${b})\,dt = ${a * T * T + b * T}$.`], s: [[t`${10 * V} + [${co(a)}t^2 + ${co(b)}t]_0^{${T}} = ${10 * V} + ${a * T * T + b * T} = ${10 * V + a * T * T + b * T}`, 'Do not forget the start.']], check: () => Math.abs(area((x) => 2 * a * x + b, 0, T) - a * T * T - b * T) < 1e-6,
}));
const growthI = family('rates', (r) => [r.int(2, 9), r.int(2, 9)], (k, m) => ({
  q: t`A culture grows at the rate $${100 * k}e^{t}$ cells per hour. How many cells are added between $t = 0$ and $t = \ln ${m}$?`, a: num(100 * k * (m - 1)), h: ['Integrate the rate.', t`$[${100 * k}e^t]_0^{\ln ${m}}$.`], s: [[t`${100 * k}(${m} - 1) = ${100 * k * (m - 1)}`, t`$e^{\ln ${m}} = ${m}$ and $e^0 = 1$.`]], check: ['integral', `${100 * k}*e^x`, '0', `ln(${m})`],
}));
const meaning = bank('meaning', ([
  [t`$w'(t)$ is the growth rate of a child in kg per year. What does $\int_5^{10} w'(t)\,dt$ mean?`, 'The weight gained between ages 5 and 10, in kg', ['The weight at age 10, in kg', 'The average growth rate, in kg per year', 'The weight gained, in kg per year'], 'Integral of a rate = total change.'], [t`$r(t)$ is in liters per minute and $t$ in minutes. What are the units of $\int r\,dt$ and of $r'(t)$?`, t`Liters, and liters per minute²`, ['Liters per minute², and liters', 'Liters per minute, and liters', 'Minutes, and liters'], 'Integrating multiplies by the unit of time, differentiating divides by it.'], [t`$\int_0^{10} v\,dt = 0$, but the car was moving. What happened?`, 'It ended where it started', ['It stood still', 'The speed was constant', 'The calculation must be wrong'], 'Forward and backward parts cancel.'], [t`$\int_0^{10} v\,dt = 40$ and $\int_0^{10}|v|\,dt = 100$ (meters). How far did the car drive backward?`, '30 m', ['60 m', '40 m', '100 m'], t`Forward $p$, backward $q$: $p - q = 40$ and $p + q = 100$, so $q = 30$.`],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Think of a sum of products: rate times time.', 'Which units result?'], s: [[t`\int_a^b F'(t)\,dt = F(b) - F(a)`, why]] as [string, string][] })));

// --------------------------------------------------------------- substitution

const linear = family('linear', (r) => [r.int(2, 7), nz(r, -9, 9), r.pick(['pow', 'exp', 'cos', 'sin', 'inv'] as const), r.int(2, 6)], (a, b, f, n) => {
  const u = poly([a, b]), z = -b / a, S = { pow: `(${u})^${n}`, exp: `e^(${u})`, cos: `cos(${u})`, sin: `sin(${u})`, inv: `1/(${u})` }[f], G = { pow: `(${u})^${n + 1}/${a * (n + 1)}`, exp: `e^(${u})/${a}`, cos: `sin(${u})/${a}`, sin: `-cos(${u})/${a}`, inv: `ln(${u})/${a}` }[f];
  return { q: t`Find $\displaystyle\int ${tx(S)}\,dx$${f === 'inv' ? t` for $${tx(u)} > 0$` : ''}.`, a: anti(G, f === 'inv' ? [z + 0.3, z + 4] : f === 'pow' || f === 'exp' ? [z - 0.35, z + 0.35] : undefined), h: [t`$u = ${tx(u)}$, so $du = ${a}\,dx$.`, t`A factor $\frac{1}{${a}}$ appears.`], s: [[t`\frac{1}{${a}}\int ${{ pow: `u^${n}`, exp: 'e^u', cos: t`\cos u`, sin: t`\sin u`, inv: t`\frac{1}{u}` }[f]}\,du`, 'Replace everything.'], [t`${tx(G)} + C`, 'Go back to $x$.']], check: ['anti', S] };
});
const general = bank('general', ([
  ['2x*cos(x^2)', 'sin(x^2)', 'x^2', t`\int\cos u\,du`, [-2, 2]], ['x*e^(x^2)', 'e^(x^2)/2', 'x^2', t`\tfrac{1}{2}\int e^u\,du`, [-1.5, 1.5]], ['x/(x^2+1)', 'ln(x^2+1)/2', 'x^2+1', t`\tfrac{1}{2}\int\frac{1}{u}\,du`, [-3, 3]], ['x^2*sqrt(x^3+1)', '2/9(x^3+1)^(3/2)', 'x^3+1', t`\tfrac{1}{3}\int\sqrt{u}\,du`, [-0.8, 2]], ['sin(x)^3*cos(x)', 'sin(x)^4/4', 'sin(x)', t`\int u^3\,du`, [-3, 3]], ['ln(x)/x', 'ln(x)^2/2', 'ln(x)', t`\int u\,du`, [0.3, 5]], ['tan(x)', '-ln(cos(x))', 'cos(x)', t`-\int\frac{1}{u}\,du`, [-1.2, 1.2]], ['e^x/(e^x+3)', 'ln(e^x+3)', 'e^x+3', t`\int\frac{1}{u}\,du`, [-3, 3]], ['x*sqrt(x+1)', '2/5(x+1)^(5/2) - 2/3(x+1)^(3/2)', 'x+1', t`\int (u - 1)\sqrt{u}\,du`, [-0.8, 4]],
] as [string, string, string, string, [number, number]][]).map(([f, G, u, st, d]) => ({ q: t`Find $\displaystyle\int ${tx(f)}\,dx$${f === 'tan(x)' ? t` for $|x| < \frac{\pi}{2}$` : f.startsWith('ln') ? t` for $x > 0$` : ''}.`, a: anti(G, d), h: ['Look for a function whose derivative is also there, up to a constant.', `$u = ${tx(u)}$.`], s: [[st, f === 'x*sqrt(x+1)' ? t`Here $x = u - 1$. Multiply out.` : t`$du$ replaces the remaining factor.`], [t`${tx(G)} + C`, 'Integrate and go back to $x$.']] as [string, string][], check: ['anti', f] as const })));
const definite = bank('definite', ([
  ['2x*(x^2+1)^3', '0', '1', '15/4', 'x^2+1', '1', '2', t`\left[\tfrac{u^4}{4}\right]_1^2`], ['x*e^(x^2)', '0', '1', '(e-1)/2', 'x^2', '0', '1', t`\tfrac{1}{2}[e^u]_0^1`], ['cos(x)*sin(x)^2', '0', 'pi/2', '1/3', 'sin(x)', '0', '1', t`\left[\tfrac{u^3}{3}\right]_0^1`], ['ln(x)/x', '1', 'e', '1/2', 'ln(x)', '0', '1', t`\left[\tfrac{u^2}{2}\right]_0^1`], ['x/sqrt(x^2+9)', '0', '4', '2', 'x^2+9', '9', '25', t`\tfrac{1}{2}[2\sqrt{u}]_9^{25}`], ['x/(x^2+1)', '0', '3', 'ln(10)/2', 'x^2+1', '1', '10', t`\tfrac{1}{2}[\ln u]_1^{10}`], ['sqrt(2x+1)', '0', '4', '26/3', '2x+1', '1', '9', t`\tfrac{1}{2}\left[\tfrac{2}{3}u^{3/2}\right]_1^9`],
] as const).map(([f, a, b, v, u, ua, ub, st]) => ({ q: t`Evaluate $\displaystyle\int_{${tx(a)}}^{${tx(b)}} ${tx(f)}\,dx$.`, a: num(v), h: [`$u = ${tx(u)}$.`, t`New limits: ${ua} and ${ub}.`], s: [[t`u(${tx(a)}) = ${ua}, \quad u\left(${tx(b)}\right) = ${ub}`, 'Change the limits together with the variable.'], [`${st} = ${tx(v)}`, 'No need to go back to $x$.']] as [string, string][], check: ['integral', f, a, b] as const })));
const halfF = family('definite', (r) => [r.int(2, 5), r.int(1, 6), r.int(2, 24)], (k, b, A) => ({
  q: t`$\displaystyle\int_0^{${k * b}} f(u)\,du = ${A}$. Find $\displaystyle\int_0^{${b}} f(${k}x)\,dx$.`, a: num(fr(A, k)), h: [t`$u = ${k}x$, so $dx = \frac{1}{${k}}\,du$.`, t`When $x = ${b}$, $u = ${k * b}$.`], s: [[t`\frac{1}{${k}}\int_0^{${k * b}} f(u)\,du = ${tx(fr(A, k))}`, 'The graph is squeezed horizontally, so the area shrinks by the same factor.']], check: () => { const c = (2 * A) / (k * b) ** 2; return Math.abs(area((x) => c * k * x, 0, b) - A / k) < 1e-9; },
}));
const twoWays = one('general', {
  q: t`One student finds $\int\sin x\cos x\,dx = \frac{\sin^2 x}{2} + C$, another $-\frac{\cos^2 x}{2} + C$. Who is right?`, a: pick(t`Both, because $\frac{\sin^2 x}{2}$ and $-\frac{\cos^2 x}{2}$ differ by the constant $\frac{1}{2}$`, 'Only the first', 'Only the second', t`Neither, because the answer is $-\frac{\cos 2x}{2} + C$`), h: ['Differentiate both answers.', t`Use $\sin^2 x + \cos^2 x = 1$.`], s: [[t`\frac{\sin^2 x}{2} - \left(-\frac{\cos^2 x}{2}\right) = \frac{1}{2}`, t`Different choices of $u$ can lead to answers that look different. (The third form would be right with $\frac{1}{4}$ in place of $\frac{1}{2}$.)`]],
});

export const exercises: Record<string, ExerciseSet> = {
  antiderivatives: { families: { power, rewrite, table, initial, fall }, tiers: [
    [power(1, 1, 0), table(3, 2, 'cos', 'x'), power(2, -3, 5), table(1, 4, 'exp', '1/x')],
    [rewrite(0), initial(1, -1, 1, 4), rewrite(1), table(-2, 3, 'sin', 'sec'), rewrite(4), fall(2, 1, 3)],
    [rewrite(6), initial(-1, 2, -2, 5), unique]] },
  'riemann-sums': { families: { compute, table: fromTable, judge, gap, limitSum }, tiers: [
    [compute(1, 0, 3, 2, 1), judge(1), compute(1, 1, 4, 0, 1), judge(0)],
    [compute(1, 0, 2, 1, 2), fromTable(3, 5, 8, 6, 2, 5, 0), limitSum(1, 0, 0), judge(2), gap(3, 4, 10), limitSum(2, 3, 1)],
    [limitSum(4, 1, 0), gap(5, 2, 100), squares]] },
  'definite-integral': { families: { line, circle, split, back, symmetry, compare: compareB }, tiers: [
    [line(1, 1, 0, 4), split(3, 5, 2, 1, 2), circle(2, 0), symmetry(0)],
    [line(-2, 1, -1, 4), back(7, 4, 1), symmetry(1), circle(3, 1), compareB(1), split(-4, 6, 3, -2, 5)],
    [symmetry(4), compareB(0), compareB(2)]] },
  ftc: { families: { poly: polyI, functions, part1, accum }, tiers: [
    [polyI(1, 0, 0, 0, 2), functions(0), part1(2, 'sin', 0, 0), polyI(1, 1, -1, -1, 1)],
    [functions(1), part1(2, 'sqrt', 1, 1), polyI(-1, 3, 2, 0, 3), functions(5), accum(0), part1(2, 'exp', 0, 0)],
    [part1(3, 'frac', 2, 2), accum(3), ftcProof]] },
  'net-change': { families: { displacement, distance: distanceF, tank, growth: growthI, meaning }, tiers: [
    [displacement(1, 1, 4), meaning(0), tank(5, 1, 3, 4), displacement(2, 3, 5)],
    [distanceF(1, 2, 5), tank(12, 2, 5, 3), growthI(3, 4), meaning(1), distanceF(3, 1, 4), growthI(5, 2)],
    [distanceF(2, 4, 7), growthI(8, 5), meaning(3)]] },
  substitution: { families: { linear, general, definite, scale: halfF }, tiers: [
    [linear(3, 1, 'pow', 4), general(0), linear(2, 5, 'exp', 2), linear(4, -1, 'cos', 2)],
    [general(1), definite(0), general(2), linear(5, 2, 'inv', 2), definite(2), general(5)],
    [general(8), definite(6), twoWays]] },
};
