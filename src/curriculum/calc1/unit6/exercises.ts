import { bank, co, ex, F as ev, family, fr, num, nz, one, pick, poly, proof, set, sg, t, tup, tx, type ExerciseSet } from '../../authoring';

const P = (c: number[], v = 'x') => tx(poly(c, v));
const at = (c: number[], x: number) => c.reduce((s, k) => s * x + k, 0);
/** Simpson's rule, used only to check answers. */
const area = (f: (x: number) => number, a: number, b: number) => { const n = 2000, h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
const near = (a: number, b: number, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
/** n/d · π as math input. */
const pi = (n: number, d = 1) => { const [p, q] = fr(n, d).split('/') as [string, string?]; return `${p === '1' ? '' : p}pi${q ? `/${q}` : ''}`; };
const two = (r: { int: (a: number, b: number) => number }, lo: number, hi: number): [number, number] => { for (;;) { const p = r.int(lo, hi), q = r.int(lo, hi); if (p < q) return [p, q]; } };

// --------------------------------------------------------------- area between

const lineParabola = family('basic', (r): [number, number, number, number] => [...two(r, -4, 5), r.int(-3, 3), r.int(-5, 5)], (p, q, m, k) => {
  // line − parabola = −(x − p)(x − q)
  const L = [m, k], S = [1, m - p - q, k + p * q];
  return { q: t`Find the area between $y = ${P(S)}$ and $y = ${P(L)}$.`, a: num(fr((q - p) ** 3, 6)), h: ['Find where the curves meet.', t`They meet at $x = ${p}$ and $x = ${q}$. ${L.every((c) => c === 0) ? 'The axis' : 'The line'} is on top.`], s: [[t`\int_{${p}}^{${q}} (${P([-1, p + q, -p * q])})\,dx`, 'Top minus bottom.'], [t`= ${tx(fr((q - p) ** 3, 6))}`, t`Shortcut: $\frac{(q-p)^3}{6}$ for a parabola with leading coefficient 1.`]], check: () => near(area((x) => at(L, x) - at(S, x), p, q), (q - p) ** 3 / 6) };
});
const parabolas = family('basic', (r) => [r.int(1, 4), r.int(-4, 6)], (a, c) => ({
  q: t`Find the area between $y = x^2 ${c ? sg(c) : ''}$ and $y = ${2 * a * a + c} - x^2$.`, a: num(fr(8 * a ** 3, 3)), h: ['Set the two equal.', t`$2x^2 = ${2 * a * a}$, so $x = \pm ${a}$.`], s: [[t`\int_{-${a}}^{${a}} (${2 * a * a} - 2x^2)\,dx = 2\left[${2 * a * a}x - \tfrac{2}{3}x^3\right]_0^{${a}}`, 'Top minus bottom, with symmetry.'], [t`= ${tx(fr(8 * a ** 3, 3))}`, 'Compute.']], check: () => near(area((x) => 2 * a * a - 2 * x * x, -a, a), (8 * a ** 3) / 3),
}));
const crossing = family('split', (r) => [r.int(1, 4), r.int(1, 3)], (a, k) => ({
  q: t`Find the total area between $y = ${co(k)}x^3$ and $y = ${co(k * a * a)}x$.`, a: num(fr(k * a ** 4, 2)), h: ['They meet three times.', t`At $x = -${a}, 0, ${a}$. Top and bottom trade places at 0.`], s: [[t`2\int_0^{${a}} (${co(k * a * a)}x - ${co(k)}x^3)\,dx`, 'Both halves have the same area.'], [t`2\left(\frac{${k * a ** 4}}{2} - \frac{${k * a ** 4}}{4}\right) = ${tx(fr(k * a ** 4, 2))}`, 'Without splitting, the integral would be 0.']], check: () => near(2 * area((x) => k * a * a * x - k * x ** 3, 0, a), (k * a ** 4) / 2),
}));
const sideways = family('horizontal', (r): [number, number] => [...two(r, -4, 5)], (p, q) => ({
  q: t`Find the area between $x = y^2$ and $x = ${P([p + q, -p * q], 'y')}$.`, a: num(fr((q - p) ** 3, 6)), h: ['Use horizontal strips: right minus left.', t`$y^2 = ${P([p + q, -p * q], 'y')}$ at $y = ${p}$ and $y = ${q}$.`], s: [[t`\int_{${p}}^{${q}} (${P([p + q, -p * q], 'y')} - y^2)\,dy`, 'The line is on the right.'], [t`= ${tx(fr((q - p) ** 3, 6))}`, 'With vertical strips you would have to split the region.']], check: () => near(area((y) => (p + q) * y - p * q - y * y, p, q), (q - p) ** 3 / 6),
}));
const curves = bank('basic', ([
  ['sqrt(x)', 'x^2', '0', '1', '1/3', t`\left[\tfrac{2}{3}x^{3/2} - \tfrac{x^3}{3}\right]_0^1`, 'They meet at 0 and 1.'], ['e^x', 'x', '0', '1', 'e - 3/2', t`\left[e^x - \tfrac{x^2}{2}\right]_0^1`, t`$e^x$ is always above $x$.`], ['cos(x)', 'sin(x)', '0', 'pi/4', 'sqrt(2) - 1', t`[\sin x + \cos x]_0^{\pi/4}`, t`They meet at $\frac{\pi}{4}$.`], ['1/x', '1/x^2', '1', '2', 'ln(2) - 1/2', t`\left[\ln x + \tfrac{1}{x}\right]_1^2`, 'They meet at 1.'],
] as const).map(([f, g, a, b, v, st, h]) => ({ q: t`Find the area between $y = ${tx(f)}$ and $y = ${tx(g)}$ for $${tx(a)} \le x \le ${tx(b)}$.`, a: num(v), h: ['Which curve is on top?', h], s: [[t`\int_{${tx(a)}}^{${tx(b)}}\left(${tx(f)} - ${tx(g)}\right)dx`, 'Top minus bottom.'], [`${st} = ${tx(v)}`, 'Evaluate.']] as [string, string][], check: () => near(area((x) => ev(f)(x) - ev(g)(x), ev(a)(0), ev(b)(0)), ev(v)(0)) })));
const setup = bank('split', ([
  [t`Which integral gives the area between $y = x^3$ and $y = x$?`, t`$2\int_0^1 (x - x^3)\,dx$`, [t`$\int_{-1}^1 (x - x^3)\,dx$`, t`$\int_0^1 (x^3 - x)\,dx$`, t`$2\int_0^1 (x^3 - x)\,dx$`], t`On $[0, 1]$ the line is on top. The left half has the same area by symmetry.`], [t`Which integral gives the area between $x = y^2$ and $x = 4$?`, t`$\int_{-2}^{2}(4 - y^2)\,dy$`, [t`$\int_0^4 \sqrt{x}\,dx$`, t`$\int_0^4 (4 - y^2)\,dy$`, t`$\int_{-2}^{2}(y^2 - 4)\,dy$`], t`Right minus left. With vertical strips it would be $2\int_0^4\sqrt{x}\,dx$.`], [t`Both curves are moved up by 5. What happens to the area between them?`, 'It stays the same', ['It grows by 5', 'It grows by 5 times the width', 'It depends on the curves'], t`$(f + 5) - (g + 5) = f - g$.`],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Sketch the region first.', 'Top minus bottom, or right minus left.'], s: [[t`A = \int |f - g|`, why]] as [string, string][] })));
const archimedes = one('basic', {
  q: t`A line cuts off a piece of $y = x^2$ between $x = p$ and $x = q$. Compare its area with the triangle that has the same two corners and its third corner on the parabola at $x = \frac{p + q}{2}$. The triangle has area $\frac{(q-p)^3}{8}$. What is the ratio?`, a: pick(t`$\frac{4}{3}$, always`, t`$\frac{3}{2}$, always`, t`$2$, always`, t`It depends on $p$ and $q$`), h: [t`The area of the piece is $\int_p^q -(x-p)(x-q)\,dx$.`, t`That integral is $\frac{(q-p)^3}{6}$.`], s: [[t`\frac{(q-p)^3}{6} : \frac{(q-p)^3}{8} = \frac{8}{6} = \frac{4}{3}`, 'Archimedes found this ratio about 2000 years before calculus.']],
});

// -------------------------------------------------------------- average value

const average = family('compute', (r): [number, number, number, number, number] => { const a = r.int(-2, 2); return [nz(r, -3, 3), r.int(-4, 4), r.int(-6, 6), a, a + r.int(1, 4)]; }, (p, q, c, a, b) => {
  const G = [p, q, c, 0], I = at(G, b) - at(G, a), f = poly([3 * p, 2 * q, c]);
  return { q: t`Find the average value of $f(x) = ${tx(f)}$ on $[${a}, ${b}]$.`, a: num(fr(I, b - a)), h: ['Integral divided by the length of the interval.', t`$F(x) = ${P(G)}$, length ${b - a}.`], s: [[t`\int_{${a}}^{${b}} f\,dx = ${at(G, b)} - ${at(G, a) < 0 ? `(${at(G, a)})` : at(G, a)} = ${I}`, 'Integrate.'], [t`\frac{${I}}{${b - a}}${b - a === 1 || fr(I, b - a) !== `${I}/${b - a}` ? t` = ${tx(fr(I, b - a))}` : ''}`, 'Divide by the length.']], check: () => near(area(ev(f), a, b) / (b - a), I / (b - a)) };
});
const functions = bank('compute', ([
  ['sin(x)', '0', 'pi', '2/pi', t`\tfrac{1}{\pi} \cdot 2`, 'About 0.64, more than half of the peak.'], ['1/x', '1', 'e', '1/(e-1)', t`\tfrac{1}{e-1}[\ln x]_1^e`, t`$\ln e - \ln 1 = 1$.`], ['e^x', '0', '2', '(e^2-1)/2', t`\tfrac{1}{2}[e^x]_0^2`, 'Much less than the mean of the two ends, because the curve bends up.'], ['sqrt(x)', '0', '9', '2', t`\tfrac{1}{9} \cdot 18`, t`$\left[\frac{2}{3}x^{3/2}\right]_0^9 = 18$.`], ['cos(x)', '0', '2pi', '0', t`\tfrac{1}{2\pi}[\sin x]_0^{2\pi}`, 'Hills and valleys cancel.'],
] as const).map(([f, a, b, v, st, why]) => ({ q: t`Find the average value of $f(x) = ${tx(f)}$ on $\left[${tx(a)}, ${tx(b)}\right]$.`, a: num(v), h: ['Integrate first.', 'Then divide by the length of the interval.'], s: [[`${st} = ${tx(v)}`, why]] as [string, string][], check: () => { const [A, B] = [ev(a)(0), ev(b)(0)], d = a === '0' && f === 'sqrt(x)' ? 1e-3 : 1e-5; return Math.abs(area(ev(f), A, B) / (B - A) - ev(v)(0)) < d; } })));
const reach = family('find', (r) => [r.int(1, 6), r.int(-5, 5), r.int(1, 3)], (k, c, a) => ({
  q: t`At which $x$ in $[0, ${3 * k}]$ does $f(x) = ${P([a, 0, c])}$ take on its average value?`, a: num(`${k}*sqrt(3)`), h: [t`The average is $${3 * a * k * k + c}$.`, t`Solve $${P([a, 0, c])} = ${3 * a * k * k + c}$.`], s: [[t`\frac{1}{${3 * k}}\int_0^{${3 * k}} f\,dx = ${3 * a * k * k + c}`, 'Average value.'], [t`x^2 = ${3 * k * k} \Rightarrow x = ${k === 1 ? '' : k}\sqrt{3}`, 'Right of the middle, because the curve bends up.']], check: () => near(area((x) => a * x * x + c, 0, 3 * k) / (3 * k), 3 * a * k * k + c),
}));
const reach2 = family('find', (r) => [r.int(1, 5), r.int(1, 6)], (k, b) => ({
  q: t`For which $b > 0$ is the average value of $f(x) = ${2 * k}x$ on $[0, b]$ equal to ${k * b}?`, a: num(b), h: [t`$\frac{1}{b}\int_0^b ${2 * k}x\,dx = \frac{${co(k)}b^2}{b}$.`, t`$${co(k)}b = ${k * b}$.`], s: [[t`${co(k)}b = ${k * b} \Rightarrow b = ${b}`, 'For a line through 0, the average is the height in the middle.']], check: ['zeros', `${k}x - ${k * b}`, 0.1, 50],
}));
const temp = family('apply', (r) => [r.int(5, 25), r.int(1, 9)], (m, a) => ({
  q: t`The temperature during the day is $T(t) = ${m} + ${a}\sin\frac{\pi t}{12}$ (°C, $t$ in hours). Find the average temperature between $t = 0$ and $t = 12$ exactly.`, a: num(`${m} + ${2 * a}/pi`), h: [t`$\int_0^{12}\sin\frac{\pi t}{12}\,dt = \frac{24}{\pi}$.`, 'Divide by 12.'], s: [[t`${m} + \frac{${a}}{12} \cdot \frac{24}{\pi} = ${m} + \frac{${2 * a}}{\pi} \approx ${(m + (2 * a) / Math.PI).toFixed(1)}`, 'The constant part is its own average.']], check: () => near(area((x) => m + a * Math.sin((Math.PI * x) / 12), 0, 12) / 12, m + (2 * a) / Math.PI),
}));
const join = family('apply', (r) => [r.int(1, 9), r.int(1, 9), r.int(1, 5), r.int(1, 5)], (p, q, a, b) => ({
  q: t`$f$ has the average value ${p} on $[0, ${a}]$ and ${q} on $[${a}, ${a + b}]$. Find its average value on $[0, ${a + b}]$.`, a: num(fr(p * a + q * b, a + b)), h: ['Turn averages back into integrals.', t`$\int_0^{${a}} f\,dx = ${p * a}$ and $\int_{${a}}^{${a + b}} f\,dx = ${q * b}$.`], s: [[t`\frac{${p * a} + ${q * b}}{${a + b}} = ${tx(fr(p * a + q * b, a + b))}`, a === b ? 'Equal lengths: the plain mean is right here.' : 'A weighted mean. The longer interval counts more.']], check: ['same', `(${p}*${a} + ${q}*${b})/(${a} + ${b})`],
}));
const meaning = bank('apply', ([
  [t`$v(t)$ is a velocity. What is its average value on $[a, b]$?`, t`$\frac{s(b) - s(a)}{b - a}$, the average velocity`, [t`$\frac{v(a) + v(b)}{2}$`, t`$s(b) - s(a)$`, t`$\frac{v(b) - v(a)}{b - a}$`], 'Both ideas of “average velocity” agree, by the fundamental theorem.'], [t`$f$ is continuous on $[0, 5]$ with average value 7. What must be true?`, t`$f(c) = 7$ for some $c$`, [t`$f(2.5) = 7$`, t`$\int_0^5 f\,dx = 7$`, t`$f$ is never larger than 7`], 'Mean value theorem for integrals.'], [t`$f$ is odd and continuous. What is its average value on $[-3, 3]$?`, '0', [t`$f(3)$`, '3', 'It cannot be known'], 'The integral over a symmetric interval is 0.'],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Write down the definition.', t`$\bar{f} = \frac{1}{b-a}\int_a^b f\,dx$.`], s: [[t`\bar{f} \cdot (b - a) = \int_a^b f\,dx`, why]] as [string, string][] })));
const mvtProof = one('find', {
  q: t`Prove: a continuous $f$ on $[a, b]$ takes on its average value $\bar{f}$. Put the steps in order.`, a: proof([t`$f$ has a smallest value $m$ and a largest value $M$ on $[a, b]$.`, t`So $m(b - a) \le \int_a^b f\,dx \le M(b - a)$.`, t`Divide by $b - a$: $m \le \bar{f} \le M$.`, t`By the intermediate value theorem, $f(c) = \bar{f}$ for some $c$ in $[a, b]$.`], [t`Choose $c = \frac{a + b}{2}$.`, t`By Rolle’s theorem, $f'(c) = 0$.`]),
  h: ['Trap the integral between two rectangles.', 'A continuous function takes on every value between its smallest and its largest.'], s: [[t`m \le \bar{f} \le M`, t`Another way: apply the ordinary mean value theorem to $F(x) = \int_a^x f\,dt$.`]],
});

// ------------------------------------------------------------- cross-sections

const FORM = [['squares', 1, 1, t`s^2`, 'square'], ['half disks (diameter in the base)', 1, 8, t`\frac{\pi}{8}s^2`, 'half disk'], ['right triangles with two equal legs, one of them in the base', 1, 2, t`\frac{1}{2}s^2`, 'triangle']] as const;
const squares = family('squares', (r) => [r.int(1, 6), r.int(0, 1)], (R, k) => ({
  q: k ? t`The base of a solid is the region between $y = \sqrt{x}$, the $x$-axis and $x = ${2 * R}$. Slices at right angles to the $x$-axis are squares. Find the volume.` : t`The base of a solid is the disk $x^2 + y^2 \le ${R * R}$. Slices at right angles to the $x$-axis are squares. Find the volume.`, a: num(k ? 2 * R * R : fr(16 * R ** 3, 3)), h: ['Find the side of a slice first.', k ? t`$s = \sqrt{x}$, so $A(x) = x$.` : t`$s = 2\sqrt{${R * R} - x^2}$, so $A(x) = 4(${R * R} - x^2)$.`], s: [[k ? t`\int_0^{${2 * R}} x\,dx = \frac{${4 * R * R}}{2}` : t`\int_{-${R}}^{${R}} 4(${R * R} - x^2)\,dx = 8\left[${R * R}x - \tfrac{x^3}{3}\right]_0^{${R}}`, 'Integrate the area of the slices.'], [`= ${k ? 2 * R * R : tx(fr(16 * R ** 3, 3))}`, 'Compute.']], check: () => (k ? near(area((x) => x, 0, 2 * R), 2 * R * R) : near(area((x) => 4 * (R * R - x * x), -R, R), (16 * R ** 3) / 3)),
}));
const shapes = family('shapes', (r) => [r.int(1, 6), r.int(1, 2)], (R, k) => {
  const [name, n, d, A] = FORM[k as 1 | 2], v = k === 1 ? pi(16 * R ** 3 * n, 3 * d) : fr(16 * R ** 3 * n, 3 * d);
  return { q: t`The base of a solid is the disk $x^2 + y^2 \le ${R * R}$. Slices at right angles to the $x$-axis are ${name}. Find the volume.`, a: num(v), h: [t`The side in the base is $s = 2\sqrt{${R * R} - x^2}$.`, t`$A = ${A}$.`], s: [[t`s^2 = 4(${R * R} - x^2), \quad \int_{-${R}}^{${R}} s^2\,dx = ${tx(fr(16 * R ** 3, 3))}`, 'The same integral as for squares.'], [t`V = ${tx(v)}`, `Multiply by the factor of the shape.${k === 1 ? ' The solid is half a ball.' : ''}`]], check: () => near(area((x) => (k === 1 ? Math.PI / 8 : 0.5) * 4 * (R * R - x * x), -R, R), ev(v)(0)) };
});
const pyramid = family('classic', (r) => [r.int(1, 6), r.int(1, 5), r.int(0, 1)], (a, h, cone) => {
  const v = cone ? pi(a * a * 3 * h, 3) : `${a * a * h}`;
  return { q: cone ? t`Find the volume of a cone with base radius ${a} and height ${3 * h} by slicing. Give the exact value.` : t`Find the volume of a pyramid with a square base of side ${a} and height ${3 * h} by slicing.`, a: num(v), h: ['Let $x$ be the distance from the tip.', cone ? t`The radius is $\frac{${a}}{${3 * h}}x$.` : t`The side is $\frac{${a}}{${3 * h}}x$.`], s: [[t`\int_0^{${3 * h}} ${cone ? t`\pi` : ''}\left(\frac{${a}x}{${3 * h}}\right)^2dx = ${cone ? t`\pi \cdot ` : ''}\frac{${a * a}}{${9 * h * h}} \cdot \frac{${(3 * h) ** 3}}{3}`, 'Similar triangles give the slice.'], [t`= ${tx(v)}`, 'One third of base times height.']], check: () => near(area((x) => (cone ? Math.PI : 1) * ((a * x) / (3 * h)) ** 2, 0, 3 * h), ev(v)(0)) };
});
const base = bank('shapes', ([
  [t`the region between $y = 4 - x^2$ and the $x$-axis`, 'squares', '512/15', (x: number) => (4 - x * x) ** 2, -2, 2, t`\int_{-2}^{2}(4 - x^2)^2\,dx = 2\left[16x - \tfrac{8x^3}{3} + \tfrac{x^5}{5}\right]_0^2`, t`$s = 4 - x^2$.`], [t`the region between $y = x$ and $y = x^2$`, 'squares', '1/30', (x: number) => (x - x * x) ** 2, 0, 1, t`\int_0^1 (x - x^2)^2\,dx = \tfrac{1}{3} - \tfrac{2}{4} + \tfrac{1}{5}`, t`$s = x - x^2$.`], [t`the region under $y = e^x$ for $0 \le x \le 1$`, 'squares', '(e^2-1)/2', (x: number) => Math.exp(2 * x), 0, 1, t`\int_0^1 e^{2x}\,dx = \left[\tfrac{1}{2}e^{2x}\right]_0^1`, t`$s^2 = e^{2x}$.`], [t`the region under $y = \sqrt{\sin x}$ for $0 \le x \le \pi$`, 'squares', '2', (x: number) => Math.sin(x), 0, Math.PI, t`\int_0^{\pi}\sin x\,dx`, t`$s^2 = \sin x$.`],
  [t`the region between $y = \sqrt{x}$ and the $x$-axis for $0 \le x \le 4$`, t`half disks`, 'pi', (x: number) => (Math.PI / 8) * x, 0, 4, t`\tfrac{\pi}{8}\int_0^4 x\,dx = \tfrac{\pi}{8} \cdot 8`, t`$s^2 = x$ and $A = \frac{\pi}{8}s^2$.`],
] as const).map(([b, sh, v, A, lo, hi, st, h]) => ({ q: `The base of a solid is ${b}. Slices at right angles to the $x$-axis are ${sh}. Find the volume.`, a: num(v), h: ['The side of a slice is top minus bottom of the base.', h], s: [[`${st}`, 'Integrate the area of the slices.'], [`= ${tx(v)}`, 'Evaluate.']] as [string, string][], check: () => near(area(A, lo, hi), ev(v)(0)) })));
const cavalieri = one('classic', {
  q: t`A straight stack of coins is pushed over so that it leans. How does its volume change, and why?`, a: pick(t`Not at all: every slice keeps its area $A(x)$, and the volume is $\int A(x)\,dx$`, 'It gets larger, because the stack becomes longer', 'It gets smaller, because the stack becomes thinner', 'It depends on the angle'), h: ['What is a horizontal slice of the leaning stack?', 'The integral uses only the areas, not the positions, of the slices.'], s: [[t`V = \int_0^h A(x)\,dx`, 'This is Cavalieri’s principle: equal slices at every height mean equal volumes.']],
});

// ------------------------------------------------------------ disks, washers

const disk = family('disks', (r) => [r.int(1, 5), r.int(1, 6), r.int(0, 1)], (a, b, k) => {
  const v = k ? pi(a * a * b ** 3, 3) : pi(a * a * b * b, 2);
  return { q: t`The region under $y = ${k ? `${co(a)}x` : t`${co(a)}\sqrt{x}`}$ for $0 \le x \le ${b}$ turns around the $x$-axis. Find the volume.`, a: num(v), h: [t`The radius is $R = ${k ? `${co(a)}x` : t`${co(a)}\sqrt{x}`}$.`, t`$V = \pi\int_0^{${b}} ${a * a === 1 ? '' : a * a}${k ? 'x^2' : 'x'}\,dx$.`], s: [[t`${a * a === 1 ? '' : a * a}\pi\left[${k ? t`\tfrac{x^3}{3}` : t`\tfrac{x^2}{2}`}\right]_0^{${b}} = ${tx(v)}`, k ? 'A cone. Compare with one third of base times height.' : 'The root and the square cancel.']], check: () => near(area((x) => Math.PI * (k ? (a * x) ** 2 : a * a * x), 0, b), ev(v)(0)) };
});
const diskF = bank('disks', ([
  ['1/x', '1', '4', '3pi/4', t`\pi\left[-\tfrac{1}{x}\right]_1^4`], ['e^x', '0', '1', 'pi(e^2-1)/2', t`\pi\left[\tfrac{1}{2}e^{2x}\right]_0^1`], ['x^2', '0', '2', '32pi/5', t`\pi\left[\tfrac{x^5}{5}\right]_0^2`], ['sec(x)', '0', 'pi/4', 'pi', t`\pi[\tan x]_0^{\pi/4}`], ['sqrt(9-x^2)', '-3', '3', '36pi', t`\pi\left[9x - \tfrac{x^3}{3}\right]_{-3}^{3}`],
] as const).map(([f, a, b, v, st]) => ({ q: t`The region under $y = ${tx(f)}$ for $${tx(a)} \le x \le ${tx(b)}$ turns around the $x$-axis. Find the volume.`, a: num(v), h: ['Square the radius before you integrate.', t`$V = \pi\int \left(${tx(f)}\right)^2dx$.`], s: [[`${st} = ${tx(v)}`, f.startsWith('sqrt') ? t`A ball with radius 3: $\frac{4}{3}\pi \cdot 27$.` : 'Disks with a simple square.']] as [string, string][], check: () => near(area((x) => Math.PI * ev(f)(x) ** 2, ev(a)(0), ev(b)(0)), ev(v)(0)) })));
const washer = family('washers', (r) => [r.int(1, 5), r.int(1, 3)], (k, m) => {
  // between y = m k x and y = m x², meeting at 0 and k
  const v = pi(2 * m * m * k ** 5, 15);
  return { q: t`The region between $y = ${co(m)}x^2$ and $y = ${co(m * k)}x$ turns around the $x$-axis. Find the volume.`, a: num(v), h: [t`They meet at $x = 0$ and $x = ${k}$. The line is on the outside.`, t`$\pi\int_0^{${k}} (${m * m * k * k === 1 ? '' : m * m * k * k}x^2 - ${m * m === 1 ? '' : m * m}x^4)\,dx$.`], s: [[t`\pi\left(\frac{${m * m * k ** 5}}{3} - \frac{${m * m * k ** 5}}{5}\right) = ${tx(v)}`, 'Square each radius, then subtract.']], check: () => near(area((x) => Math.PI * ((m * k * x) ** 2 - (m * x * x) ** 2), 0, k), ev(v)(0)) };
});
const axis = family('axis', (r) => [r.int(1, 4), r.int(1, 3)], (a, c) => {
  // region under y = c·x on [0, a], around y = -1  → R = cx + 1, r = 1
  const v = pi(c * c * a ** 3 + 3 * c * a * a, 3);
  return { q: t`The region under $y = ${co(c)}x$ for $0 \le x \le ${a}$ turns around the line $y = -1$. Find the volume.`, a: num(v), h: ['Measure both radii from the new axis.', t`$R = ${co(c)}x + 1$ and $r = 1$.`], s: [[t`\pi\int_0^{${a}} \left((${co(c)}x + 1)^2 - 1\right)dx = \pi\int_0^{${a}} (${c * c === 1 ? '' : c * c}x^2 + ${2 * c}x)\,dx`, 'A washer with inner radius 1.'], [t`= ${tx(v)}`, 'Integrate.']], check: () => near(area((x) => Math.PI * ((c * x + 1) ** 2 - 1), 0, a), ev(v)(0)) };
});
const yAxis = family('axis', (r) => [r.int(1, 6), r.int(1, 3)], (h, a) => {
  const v = pi(h * h, 2 * a);
  return { q: t`The region between $y = ${co(a)}x^2$, the $y$-axis and $y = ${h}$ (with $x \ge 0$) turns around the $y$-axis. Find the volume.`, a: num(v), h: ['Use horizontal slices and integrate over $y$.', t`$R^2 = x^2 = \frac{y}{${a}}$.`.replace(t`\frac{y}{1}`, 'y')], s: [[t`\pi\int_0^{${h}} ${a === 1 ? 'y' : t`\frac{y}{${a}}`}\,dy = ${tx(v)}`, 'A paraboloid: half of the cylinder around it.']], check: () => near(area((y) => (Math.PI * y) / a, 0, h), ev(v)(0)) };
});
const setupV = bank('washers', ([
  [t`The region between $y = 2$ and $y = \sqrt{x}$ for $0 \le x \le 4$ turns around the $x$-axis. Which integral is right?`, t`$\pi\int_0^4 (4 - x)\,dx$`, [t`$\pi\int_0^4 (2 - \sqrt{x})^2\,dx$`, t`$\pi\int_0^4 (2 - \sqrt{x})\,dx$`, t`$\pi\int_0^4 (x - 4)\,dx$`], t`$R = 2$ and $r = \sqrt{x}$, squared separately.`], [t`The same region turns around the line $y = 2$. Which integral is right?`, t`$\pi\int_0^4 (2 - \sqrt{x})^2\,dx$`, [t`$\pi\int_0^4 (4 - x)\,dx$`, t`$\pi\int_0^4 (\sqrt{x})^2\,dx$`, t`$\pi\int_0^4 (2 + \sqrt{x})^2\,dx$`], t`Now the region touches the axis. The slice is a disk with radius $2 - \sqrt{x}$.`], [t`All heights of a region are doubled. How does the volume of its solid around the $x$-axis change?`, 'It becomes 4 times as large', ['It doubles', 'It becomes 8 times as large', 'It depends on the curve'], 'The radius enters as a square, and the length stays the same.'],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Draw one slice.', 'Does the strip touch the axis?'], s: [[t`V = \pi\int (R^2 - r^2)`, why]] as [string, string][] })));
const width = family('axis', (r) => [r.int(1, 8), r.int(1, 4)], (V, a) => ({
  q: t`The region under $y = ${a === 1 ? '' : a}\sqrt{x}$ for $0 \le x \le b$ turns around the $x$-axis. The volume is $${tx(pi(a * a * V * V, 2))}$. Find $b$.`, a: set([V]), h: [t`Compute the volume with the letter $b$.`, t`$V = \frac{${a * a === 1 ? '' : a * a}\pi b^2}{2}$.`], s: [[t`b^2 = ${V * V} \Rightarrow b = ${V}`, 'Only the positive solution fits.']], check: () => near(area((x) => Math.PI * a * a * x, 0, V), (Math.PI * a * a * V * V) / 2),
}));
const ball = one('disks', {
  q: t`Derive the volume of a ball with radius $r$. Put the steps in order.`, a: proof([t`The ball is formed by turning the half disk under $y = \sqrt{r^2 - x^2}$ around the $x$-axis.`, t`A slice at $x$ is a disk with area $\pi(r^2 - x^2)$.`, t`$V = \pi\int_{-r}^{r}(r^2 - x^2)\,dx = 2\pi\left[r^2x - \frac{x^3}{3}\right]_0^r$.`, t`$V = 2\pi\left(r^3 - \frac{r^3}{3}\right) = \frac{4}{3}\pi r^3$.`], [t`A slice at $x$ has area $\pi\sqrt{r^2 - x^2}$.`, t`$V = 2\pi r \cdot \pi r^2$, circumference times area.`]),
  h: ['Which curve do you turn?', 'The square removes the root.'], s: [[t`\pi\int_{-r}^{r}(r^2 - x^2)\,dx = \tfrac{4}{3}\pi r^3`, t`Differentiate with respect to $r$, and you get the surface $4\pi r^2$. That is no accident.`]],
});

// ---------------------------------------------------------- cylindrical shells

const shellPower = family('shells', (r) => [r.int(1, 5), r.int(1, 3), r.int(1, 3)], (k, n, b) => {
  const v = pi(2 * k * b ** (n + 2), n + 2), f = `${co(k)}x${n === 1 ? '' : `^${n}`}`;
  return { q: t`The region under $y = ${tx(f)}$ for $0 \le x \le ${b}$ turns around the $y$-axis. Find the volume.`, a: num(v), h: ['Upright strips are parallel to this axis, so use shells.', t`Radius $x$, height $${tx(f)}$.`], s: [[t`2\pi\int_0^{${b}} x \cdot ${tx(f)}\,dx = 2\pi\int_0^{${b}} ${co(k)}x^{${n + 1}}\,dx`, 'Radius times height.'], [t`= ${tx(v)}`, 'Integrate.']], check: () => near(area((x) => 2 * Math.PI * k * x ** (n + 1), 0, b), ev(v)(0)) };
});
const shellHill = family('shells', (r) => [r.int(1, 5), r.int(1, 6)], (b, k) => {
  const v = pi(k * b ** 4, 6);
  return { q: t`The region between $y = ${P([-k, k * b, 0])}$ and the $x$-axis turns around the $y$-axis. Find the volume.`, a: num(v), h: [t`The curve meets the axis at 0 and ${b}.`, t`$V = 2\pi\int_0^{${b}} x(${P([-k, k * b, 0])})\,dx$.`], s: [[t`2\pi\left[${tx(poly([-k, 0, 0, 0, 0]).replace(/^(-?\d*)x\^4$/, (_, c: string) => `${c}x^4/4`))} + ${tx(`${co(k * b)}x^3/3`)}\right]_0^{${b}}`, 'Integrate term by term.'], [t`= ${tx(v)}`, 'Washers would need two solutions for $x$.']], check: () => near(area((x) => 2 * Math.PI * x * (k * b * x - k * x * x), 0, b), ev(v)(0)) };
});
const shellF = bank('shells', ([
  ['1/x', '1', '3', '4pi', t`2\pi\int_1^3 1\,dx`, t`The factor $x$ cancels.`], ['e^(-x^2)', '0', '1', 'pi(1 - 1/e)', t`\pi\left[-e^{-x^2}\right]_0^1`, t`$u = x^2$. Without the shell factor $x$, this integral has no simple antiderivative.`], ['1/(1+x^2)', '0', '1', 'pi*ln(2)', t`\pi\left[\ln(1 + x^2)\right]_0^1`, t`$u = 1 + x^2$.`], ['cos(x^2)', '0', 'sqrt(pi/2)', 'pi', t`\pi\left[\sin x^2\right]_0^{\sqrt{\pi/2}}`, t`$u = x^2$.`],
] as const).map(([f, a, b, v, st, h]) => ({ q: t`The region under $y = ${tx(f)}$ for $${tx(a)} \le x \le ${tx(b)}$ turns around the $y$-axis. Find the volume exactly.`, a: num(v), h: [t`Write $2\pi\int x f(x)\,dx$.`, h], s: [[`${st} = ${tx(v)}`, h]] as [string, string][], check: () => near(area((x) => 2 * Math.PI * x * ev(f)(x), ev(a)(0), ev(b)(0)), ev(v)(0)) })));
const shellAxis = family('axis', (r) => [r.int(1, 4), r.int(1, 4), r.int(0, 1)], (a, c, right) => {
  const v = right ? pi(c * a ** 3, 3) : pi(2 * c * a ** 3 + 3 * c * a * a, 3);
  return { q: t`The region under $y = ${co(c)}x$ for $0 \le x \le ${a}$ turns around the line $x = ${right ? a : -1}$. Find the volume.`, a: num(v), h: ['Only the radius changes: measure from the new axis.', t`The radius is $${right ? t`${a} - x` : 'x + 1'}$.`], s: [[t`2\pi\int_0^{${a}} (${right ? t`${a} - x` : 'x + 1'}) \cdot ${co(c)}x\,dx`, 'Radius times height.'], [t`= ${tx(v)}`, 'Expand, then integrate.']], check: () => near(area((x) => 2 * Math.PI * (right ? a - x : x + 1) * c * x, 0, a), ev(v)(0)) };
});
const shellBetween = family('shells', (r) => [r.int(1, 5), r.int(1, 4)], (k, m) => {
  const v = pi(m * k ** 4, 6);
  return { q: t`The region between $y = ${co(m * k)}x$ and $y = ${co(m)}x^2$ turns around the $y$-axis. Find the volume.`, a: num(v), h: ['The height of a shell is top minus bottom.', t`They meet at 0 and ${k}. The line is on top.`], s: [[t`2\pi\int_0^{${k}} x(${P([-m, m * k, 0])})\,dx = 2\pi \cdot ${tx(fr(m * k ** 4, 12))}`, 'Integrate.'], [t`= ${tx(v)}`, 'Multiply.']], check: () => near(area((x) => 2 * Math.PI * x * (m * k * x - m * x * x), 0, k), ev(v)(0)) };
});
const shellChoice = bank('choose', ([
  [t`The region under $y = x - x^4$ on $[0, 1]$ turns around the $y$-axis. Which method avoids solving for $x$?`, t`Shells: $2\pi\int_0^1 x(x - x^4)\,dx$`, [t`Washers: $\pi\int_0^1 (x - x^4)^2\,dx$`, t`Shells: $2\pi\int_0^1 (x - x^4)\,dx$`, t`Disks: $\pi\int_0^1 (x - x^4)\,dx$`], t`Solving $y = x - x^4$ for $x$ is hopeless. Upright strips next to an upright axis give shells.`],
  [t`The region under $y = \sqrt{x}$ on $[0, 4]$ turns around the $x$-axis. Which integral uses shells?`, t`$2\pi\int_0^2 y(4 - y^2)\,dy$`, [t`$2\pi\int_0^4 x\sqrt{x}\,dx$`, t`$2\pi\int_0^2 y \cdot y^2\,dy$`, t`$\pi\int_0^2 (4 - y^2)^2\,dy$`], t`Level strips are parallel to the $x$-axis. They run from $x = y^2$ to $x = 4$. Disks are easier here: $8\pi$ both ways.`],
  [t`The region under $y = f(x)$ on $[1, 3]$ turns around the line $x = 5$. What is the radius of a shell?`, t`$5 - x$`, [t`$x$`, t`$x - 5$`, t`$5 - f(x)$`], 'The distance from the strip to the axis. The axis is on the right.'],
  [t`A ball with radius $R$ gets a hole with radius $r$ drilled through its center. Which integral gives the rest?`, t`$4\pi\int_r^R x\sqrt{R^2 - x^2}\,dx$`, [t`$4\pi\int_0^r x\sqrt{R^2 - x^2}\,dx$`, t`$2\pi\int_r^R \sqrt{R^2 - x^2}\,dx$`, t`$\pi\int_r^R (R^2 - x^2)\,dx$`], t`Shells from $r$ to $R$ with height $2\sqrt{R^2 - x^2}$.`],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Draw a strip and the axis. Are they parallel?', 'Parallel: shells. At right angles: disks or washers.'], s: [[t`V = \int 2\pi\,(\text{radius})(\text{height})`, why]] as [string, string][] })));
const shellProof = one('shells', {
  q: t`Show that a tube with inner radius $r_1$, outer radius $r_2$ and height $h$ has volume $2\pi\bar{r}h\,\Delta r$, where $\bar{r}$ is the mean radius and $\Delta r = r_2 - r_1$. Put the steps in order.`, a: proof([t`The tube is a cylinder without its core: $V = \pi r_2^2h - \pi r_1^2h$.`, t`Factor: $V = \pi h(r_2 + r_1)(r_2 - r_1)$.`, t`Write $r_2 + r_1 = 2 \cdot \frac{r_1 + r_2}{2} = 2\bar{r}$.`, t`So $V = 2\pi\bar{r}h\,\Delta r$.`], [t`Because the tube is thin, $r_1 = r_2$.`, t`$V = \pi(r_2 - r_1)^2h$.`]),
  h: ['Subtract two cylinders.', 'A difference of squares factors.'], s: [[t`\pi h(r_2^2 - r_1^2) = 2\pi\bar{r}h\,\Delta r`, 'This is exact, even for thick tubes. That is why the shell sum is a true Riemann sum.']],
});

// ------------------------------------------------------------------ arc length

const TRI = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]] as const;
const lineLength = family('compute', (r) => [r.int(0, TRI.length - 1), r.int(1, 3), r.int(-3, 5)], (i, k, c) => {
  const [x, y, z] = TRI[i]!;
  return { q: t`Find the length of $y = ${tx(`${fr(y, x)}*x`)} ${c === 0 ? '' : sg(c)}$ from $x = 0$ to $x = ${k * x}$.`, a: num(k * z), h: ['The slope is constant.', t`$1 + \left(${tx(fr(y, x))}\right)^2 = ${tx(fr(z * z, x * x))}$.`], s: [[t`\int_0^{${k * x}} ${tx(fr(z, x))}\,dx = ${k * z}`, t`Check: a right triangle with sides ${k * x} and ${k * y}.`]], check: ['same', `sqrt(${k * x}^2 + ${k * y}^2)`] };
});
const rootLength = family('compute', (r) => [r.int(2, 5), r.int(0, 6)], (n, c) => {
  const b = n * n - 1, v = fr(2 * (n ** 3 - 1), 3), base = c ? `(x - ${c})` : 'x';
  return { q: t`Find the length of $y = \frac{2}{3}${base}^{3/2}$ from $x = ${c}$ to $x = ${c + b}$.`, a: num(v), h: [t`$f'(x) = \sqrt{${c ? `x - ${c}` : 'x'}}$.`, t`The integrand is $\sqrt{${c === 1 ? 'x' : c ? `x - ${c - 1}` : '1 + x'}}$.`], s: [[t`\left[\tfrac{2}{3}(${c === 1 ? 'x' : c ? `x - ${c - 1}` : '1 + x'})^{3/2}\right]_{${c}}^{${c + b}} = \tfrac{2}{3}(${n ** 3} - 1) = ${tx(v)}`, 'A simple substitution.']], check: () => near(area((x) => Math.sqrt(1 + x), 0, b), (2 * (n ** 3 - 1)) / 3) };
});
const squareLength = bank('square', ([
  ['x^3/6 + 1/(2x)', '1', '3', '14/3', 'x^2/2 + 1/(2x^2)', 'x^3/6 - 1/(2x)'], ['x^4/4 + 1/(8x^2)', '1', '2', '123/32', 'x^3 + 1/(4x^3)', 'x^4/4 - 1/(8x^2)'], ['x^2/2 - ln(x)/4', '1', 'e', '(2e^2 - 1)/4', 'x + 1/(4x)', 'x^2/2 + ln(x)/4'], ['x^3/3 + 1/(4x)', '1', '3', '53/6', 'x^2 + 1/(4x^2)', 'x^3/3 - 1/(4x)'], ['(e^x + e^(-x))/2', '0', 'ln(3)', '4/3', '(e^x + e^(-x))/2', '(e^x - e^(-x))/2'],
] as const).map(([f, a, b, v, r, G]) => ({ q: t`Find the length of $y = ${tx(f)}$ from $x = ${tx(a)}$ to $x = ${tx(b)}$ exactly.`, a: num(v), h: [t`Compute $1 + f'(x)^2$ and look for a perfect square.`, t`$\sqrt{1 + f'(x)^2} = ${tx(r)}$.`], s: [[t`\sqrt{1 + f'(x)^2} = ${tx(r)}`, 'The added 1 only flips the sign of the middle term.'], [t`\left[${tx(G)}\right]_{${tx(a)}}^{${tx(b)}} = ${tx(v)}`, 'Integrate.']] as [string, string][], check: () => { const g = ev(f), h = 1e-5; return near(area((x) => Math.hypot(1, (g(x + h) - g(x - h)) / (2 * h)), ev(a)(0), ev(b)(0)), ev(v)(0), 1e-5); } })));
const lengthIntegrand = family('setup', (r) => [r.int(1, 5), r.int(2, 5)], (k, n) => ({
  q: t`The length of $y = ${co(k)}x^{${n}}$ is $\int_a^b \sqrt{g(x)}\,dx$. Find $g(x)$.`, a: ex(`1 + ${(k * n) ** 2}x^${2 * n - 2}`), h: ['Square the derivative, then add 1.', t`$f'(x) = ${k * n}x${n === 2 ? '' : `^{${n - 1}}`}$.`], s: [[t`g(x) = 1 + \left(${k * n}x${n === 2 ? '' : `^{${n - 1}}`}\right)^2 = 1 + ${(k * n) ** 2}x^{${2 * n - 2}}`, 'This integral has no simple antiderivative. A computer estimates it.']], check: ['same', `1 + (${k * n}*x^${n - 1})^2`],
}));
const lengthFacts = bank('setup', ([
  [t`Which integral gives the length of $y = \sin x$ on $[0, \pi]$?`, t`$\int_0^{\pi}\sqrt{1 + \cos^2 x}\,dx$`, [t`$\int_0^{\pi}\sqrt{1 + \sin^2 x}\,dx$`, t`$\int_0^{\pi}(1 + \cos x)\,dx$`, t`$\int_0^{\pi}\sin x\,dx = 2$`], t`$f'(x) = \cos x$. The value is about 3.82.`],
  [t`$f$ goes from $(0, 0)$ to $(3, 4)$. What is certain about the length of its graph?`, 'It is at least 5', ['It is exactly 5', 'It is at most 7', 'It is at least 7'], 'The straight line is the shortest way. A curve with many waves can be as long as you like.'],
  [t`The graph of $f$ is moved up by 10. What happens to its length?`, 'It stays the same', ['It grows by 10', 'It doubles', 'It depends on the interval'], t`Only $f'$ appears in the formula, and $(f + 10)' = f'$.`],
  [t`Both axes of a picture are stretched by the factor 3. What happens to the length of a curve in it?`, 'It becomes 3 times as long', ['It becomes 9 times as long', 'It stays the same', 'It depends on the slope'], 'Every chord becomes 3 times as long.'],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Think of the chords.', t`$L = \int \sqrt{1 + f'(x)^2}\,dx$.`], s: [[t`ds = \sqrt{1 + f'(x)^2}\,dx`, why]] as [string, string][] })));
const lengthProof = one('setup', {
  q: t`Derive the formula for arc length for a function with a continuous derivative. Put the steps in order.`, a: proof([t`Divide $[a, b]$ into short pieces and join the points on the curve by chords.`, t`A chord has length $\sqrt{\Delta x^2 + \Delta y^2}$.`, t`By the mean value theorem, $\Delta y = f'(c)\,\Delta x$ for some $c$ in the piece.`, t`So the chords add up to $\sum\sqrt{1 + f'(c)^2}\,\Delta x$, a Riemann sum.`, t`As $\Delta x \to 0$, the sum approaches $\int_a^b\sqrt{1 + f'(x)^2}\,dx$.`], [t`Because $\Delta y$ is small, leave it out.`, t`By Rolle’s theorem, $f'(c) = 0$.`]),
  h: ['Start with the chords.', 'Which theorem turns a chord slope into a derivative?'], s: [[t`\sum\sqrt{1 + f'(c)^2}\,\Delta x \to \int_a^b\sqrt{1 + f'(x)^2}\,dx`, t`A continuous $f'$ makes sure that the limit exists.`]],
});

// --------------------------------------------------------------- surface area

const cone = family('compute', (r) => [r.int(0, TRI.length - 1), r.int(1, 3)], (i, k) => {
  const [x, y, z] = TRI[i]!, v = `${k * k * y * z}pi`;
  return { q: t`The line $y = ${tx(`${fr(y, x)}*x`)}$ for $0 \le x \le ${k * x}$ turns around the $x$-axis. Find the area of the surface.`, a: num(v), h: ['The slant factor is constant.', t`$\sqrt{1 + f'(x)^2} = ${tx(fr(z, x))}$.`], s: [[t`\int_0^{${k * x}} 2\pi \cdot ${tx(`${fr(y, x)}*x`)} \cdot ${tx(fr(z, x))}\,dx = ${tx(v)}`, t`Check: $\pi \cdot \text{radius} \cdot \text{slant} = \pi \cdot ${k * y} \cdot ${k * z}$.`]], check: () => near(area((u) => 2 * Math.PI * (y / x) * u * (z / x), 0, k * x), ev(v)(0)) };
});
const zone = family('compute', (r): [number, number, number] => { const R = r.int(2, 7), a = r.int(-R + 1, R - 2); return [R, a, r.int(a + 1, R - 1)]; }, (R, a, b) => ({
  q: t`The curve $y = \sqrt{${R * R} - x^2}$ for $${a} \le x \le ${b}$ turns around the $x$-axis. Find the area of the surface.`, a: num(`${2 * R * (b - a)}pi`), h: [t`$1 + f'(x)^2 = \frac{${R * R}}{${R * R} - x^2}$.`, 'The roots cancel.'], s: [[t`\int_{${a}}^{${b}} 2\pi \cdot ${R}\,dx = ${2 * R * (b - a)}\pi`, 'The area depends only on the width of the slice.']], check: () => near(area((x) => { const y = Math.sqrt(R * R - x * x); return 2 * Math.PI * y * Math.hypot(1, x / y); }, a, b), 2 * R * (b - a) * Math.PI),
}));
const rootSurface = family('compute', (r) => [r.int(2, 5), r.int(1, 4)], (n, k) => {
  // y = 2k√(x) with x scaled so that 1 + f'² = 1 + k²/x
  const lo = 0, hi = (n * n - 1) * k * k, v = pi(8 * k ** 4 * (n ** 3 - 1), 3);
  return { q: t`The curve $y = ${2 * k}\sqrt{x}$ for $0 \le x \le ${hi}$ turns around the $x$-axis. Find the area of the surface.`, a: num(v), h: [t`$f'(x) = \frac{${k}}{\sqrt{x}}$.`, t`$f(x)\sqrt{1 + f'(x)^2} = ${2 * k}\sqrt{x + ${k * k}}$.`], s: [[t`${4 * k}\pi\int_0^{${hi}}\sqrt{x + ${k * k}}\,dx = ${4 * k}\pi\left[\tfrac{2}{3}(x + ${k * k})^{3/2}\right]_0^{${hi}}`, 'Pull the slant factor under the first root.'], [t`= ${tx(v)}`, 'Evaluate.']], check: () => near(area((x) => 4 * Math.PI * k * Math.sqrt(x + k * k), lo, hi), ev(v)(0)) };
});
const bowl = family('yaxis', (r) => [r.int(2, 6)], (n) => {
  const v = pi(2 * (n ** 3 - 1), 3), b = n * n - 1;
  return { q: t`The curve $y = \frac{x^2}{2}$ for $0 \le x \le ${tx(`sqrt(${b})`)}$ turns around the $y$-axis. Find the area of the surface.`, a: num(v), h: [t`The radius is $x$, not $f(x)$.`, t`Substitute $u = 1 + x^2$.`], s: [[t`2\pi\int_0^{${tx(`sqrt(${b})`)}} x\sqrt{1 + x^2}\,dx = \pi\int_1^{${n * n}}\sqrt{u}\,du`, t`$du = 2x\,dx$.`], [t`= \tfrac{2\pi}{3}(${n ** 3} - 1) = ${tx(v)}`, 'Evaluate.']], check: () => near(area((x) => 2 * Math.PI * x * Math.sqrt(1 + x * x), 0, Math.sqrt(b)), ev(v)(0)) };
});
const ring = family('yaxis', (r) => [r.int(0, TRI.length - 1), r.int(1, 3)], (i, k) => {
  const [x, y, z] = TRI[i]!, v = `${k * k * x * z}pi`;
  return { q: t`The line $y = ${tx(`${fr(y, x)}*x`)}$ for $0 \le x \le ${k * x}$ turns around the $y$-axis. Find the area of the surface.`, a: num(v), h: ['The distance from the $y$-axis is $x$.', t`$ds = ${tx(fr(z, x))}\,dx$.`], s: [[t`\int_0^{${k * x}} 2\pi x \cdot ${tx(fr(z, x))}\,dx = ${tx(v)}`, 'Compare with turning around the $x$-axis: another radius, the same slant.']], check: () => near(area((u) => 2 * Math.PI * u * (z / x), 0, k * x), ev(v)(0)) };
});
const surfaceSetup = bank('setup', ([
  [t`Which integral gives the surface when $y = x^3$, $0 \le x \le 1$, turns around the $x$-axis?`, t`$2\pi\int_0^1 x^3\sqrt{1 + 9x^4}\,dx$`, [t`$2\pi\int_0^1 x\sqrt{1 + 9x^4}\,dx$`, t`$2\pi\int_0^1 x^3\sqrt{1 + x^6}\,dx$`, t`$\pi\int_0^1 x^6\,dx$`], t`Radius $x^3$, slope $3x^2$. The value is $\frac{\pi}{27}(10\sqrt{10} - 1)$.`],
  [t`The same curve $y = x^3$, $0 \le x \le 1$, turns around the $y$-axis. Which integral is right?`, t`$2\pi\int_0^1 x\sqrt{1 + 9x^4}\,dx$`, [t`$2\pi\int_0^1 x^3\sqrt{1 + 9x^4}\,dx$`, t`$2\pi\int_0^1 x \cdot x^3\,dx$`, t`$2\pi\int_0^1 x\sqrt{1 + 3x^2}\,dx$`], 'Only the radius changes.'],
  [t`Two parallel planes cut a sphere, 1 cm apart. Where is the surface between them largest?`, 'It is the same everywhere', ['At the equator', 'Near the poles', 'Halfway between equator and pole'], t`Near the poles the way around is shorter, but the band is more slanted. Both effects cancel: $2\pi R\,dx$.`],
  [t`Why is $\int 2\pi f(x)\,dx$ wrong for a surface?`, 'It uses the width along the axis instead of along the curve', [t`The factor should be $\pi$`, t`$f(x)$ must be squared`, 'It counts the inside twice'], t`The error does not shrink with narrow bands: the slant stays.`],
] as [string, string, string[], string][]).map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Way around times slanted width.', 'What is the distance from the axis?'], s: [[t`dS = 2\pi\,(\text{radius})\,ds`, why]] as [string, string][] })));
const horn = one('setup', {
  q: t`The curve $y = \frac{1}{x}$ for $x \ge 1$ turns around the $x$-axis and forms an endless horn. Its volume up to $x = b$ is $\pi\left(1 - \frac{1}{b}\right)$, and its surface is more than $2\pi\ln b$. What follows as $b \to \infty$?`, a: pick(t`The volume approaches $\pi$, but the surface grows without bound`, 'Both approach a fixed number', 'Both grow without bound', t`The surface approaches $2\pi$, but the volume grows without bound`), h: ['Look at each expression for large $b$.', t`$\frac{1}{b} \to 0$, but $\ln b \to \infty$.`], s: [[t`2\pi\int_1^b \frac{1}{x}\sqrt{1 + \frac{1}{x^4}}\,dx > 2\pi\int_1^b \frac{dx}{x} = 2\pi\ln b`, 'You could fill the horn with paint, but never paint its wall with a layer of fixed thickness.']],
});

// ------------------------------------------------- work, fluid force, balance

const G = 9800;
const spring = family('work', (r): [number, number, number] => { const a = r.int(0, 3); return [2 * r.int(1, 20), a, a + r.int(1, 4)]; }, (k, a, b) => ({
  q: t`A spring has $F = ${k}x$ (N, with $x$ in meters). How much work, in joules, stretches it from $x = ${a}$ to $x = ${b}$?`, a: num((k * (b * b - a * a)) / 2), h: ['Work is the area under the force.', t`$W = \int_{${a}}^{${b}} ${k}x\,dx$.`], s: [[t`${k / 2}\left[x^2\right]_{${a}}^{${b}} = ${k / 2} \cdot ${b * b - a * a} = ${(k * (b * b - a * a)) / 2}`, a ? 'Stretching by the same distance costs more when the spring is already stretched.' : 'Half of the final force times the distance.']], check: ['integral', `${k}x`, `${a}`, `${b}`],
}));
const chain = family('pumping', (r) => [2 * r.int(2, 15), r.int(1, 9)], (L, w) => ({
  q: t`A chain ${L} m long hangs from a roof and weighs ${w} N per meter. How much work, in joules, pulls all of it up?`, a: num((w * L * L) / 2), h: ['A piece at depth $y$ goes up by $y$.', t`$W = \int_0^{${L}} ${w === 1 ? '' : w}y\,dy$.`], s: [[t`\int_0^{${L}} ${w === 1 ? '' : w}y\,dy = ${(w * L * L) / 2}`, 'As if the whole weight went up by half the length.']], check: ['integral', `${w}x`, '0', `${L}`],
}));
const tank = family('pumping', (r) => [r.int(1, 5), r.int(2, 6)], (A, h) => ({
  q: t`A tank with upright walls and a base of ${A} m² is full to the rim, ${h} m deep. Water weighs 9800 N per cubic meter. How much work, in joules, pumps it all over the rim?`, a: num((G * A * h * h) / 2), h: ['Slice the water into level layers.', t`A layer at depth $y$ weighs $9800 \cdot ${A}\,dy$ and goes up by $y$.`], s: [[t`\int_0^{${h}} ${G * A}\,y\,dy = ${(G * A * h * h) / 2}`, 'The shape of the base does not matter, only its area.']], check: ['integral', `${G * A}x`, '0', `${h}`],
}));
const dam = family('force', (r) => [r.int(2, 9), r.int(1, 5), r.int(0, 3)], (w, h, d) => ({
  q: t`An upright rectangular gate is ${w} m wide and ${h} m high. Its upper edge is ${d === 0 ? 'at the surface of the water' : `${d} m below the surface`}. Find the force of the water on it in newtons (9800 N per cubic meter).`, a: num((G * w * ((d + h) ** 2 - d * d)) / 2), h: ['The pressure at depth $y$ is $9800y$.', t`Integrate over the depth from ${d} to ${d + h}.`], s: [[t`\int_{${d}}^{${d + h}} 9800y \cdot ${w}\,dy = ${(G * w) / 2}\,(${(d + h) ** 2} - ${d * d})`, 'Pressure times width, strip by strip.'], [`= ${(G * w * ((d + h) ** 2 - d * d)) / 2}`, 'Equal to the pressure in the middle times the area.']], check: ['integral', `${G * w}x`, `${d}`, `${d + h}`],
}));
const seesaw = family('balance', (r): [number, number, number, number] => { const a = r.int(-5, 2); return [r.int(1, 9), a, r.int(1, 9), a + r.int(1, 8)]; }, (m, a, n, b) => ({
  q: t`Masses of ${m} kg at $x = ${a}$ and ${n} kg at $x = ${b}$ sit on a light beam. Where does it balance?`, a: num(fr(m * a + n * b, m + n)), h: ['The balance point is a weighted average.', t`Total moment: $${m} \cdot ${a < 0 ? `(${a})` : a} + ${n} \cdot ${b < 0 ? `(${b})` : b} = ${m * a + n * b}$.`], s: [[t`\bar{x} = \frac{${m * a + n * b}}{${m + n}}${fr(m * a + n * b, m + n) === `${m * a + n * b}/${m + n}` ? '' : t` = ${tx(fr(m * a + n * b, m + n))}`}`, 'Closer to the heavier mass.']], check: ['same', `(${m}*(${a}) + ${n}*(${b}))/(${m} + ${n})`],
}));
const plate = family('balance', (r) => [r.int(1, 4), r.int(1, 6), r.int(1, 2)], (a, k, n) => {
  // under y = k xⁿ on [0, a]
  const X = fr((n + 1) * a, n + 2), Y = fr((n + 1) * k * a ** n, 2 * (2 * n + 1)), f = `${co(k)}x${n === 1 ? '' : '^2'}`;
  return { q: t`Find the center of mass $(\bar{x}, \bar{y})$ of a thin plate in the shape of the region under $y = ${tx(f)}$ for $0 \le x \le ${a}$.`, a: tup(X, Y), h: [t`$\bar{x} = \frac{1}{A}\int x f(x)\,dx$ and $\bar{y} = \frac{1}{A}\int \frac{1}{2}f(x)^2\,dx$.`, t`The area is $${tx(fr(k * a ** (n + 1), n + 1))}$.`], s: [[t`\bar{x} = ${tx(X)}`, 'Right of the middle, because the plate is wider there.'], [t`\bar{y} = ${tx(Y)}`, 'Each upright strip has its center at half its height.']], check: () => { const A = area((x) => k * x ** n, 0, a); return near(area((x) => k * x ** (n + 1), 0, a) / A, ev(X)(0)) && near(area((x) => (k * x ** n) ** 2 / 2, 0, a) / A, ev(Y)(0)); } };
});
const pappus = one('balance', {
  q: t`A plane region has area $A$, and its center of mass is at distance $d$ from an axis that does not cut it. The region turns once around the axis. What is the volume of the solid, and why?`, a: pick(t`$2\pi d \cdot A$, because $2\pi\int x f(x)\,dx = 2\pi\bar{x}A$`, t`$\pi d^2 \cdot A$, because the center sweeps out a disk`, t`$2\pi d + A$, the way plus the area`, 'It depends on the shape of the region, not only on $d$ and $A$'), h: ['Write the volume with shells.', t`$\int x f(x)\,dx = \bar{x}A$ by the definition of $\bar{x}$.`], s: [[t`V = 2\pi\int x f(x)\,dx = 2\pi\bar{x}A`, 'This is a theorem of Pappus. For a ring with a round cross-section, it gives the volume at once.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'area-between': { families: { lineParabola, parabolas, crossing, sideways, curves, setup }, tiers: [
    [parabolas(1, 0), lineParabola(0, 2, 2, 0), setup(2), curves(0)],
    [lineParabola(-1, 2, 1, 2), crossing(1, 1), sideways(-1, 2), curves(1), parabolas(2, 1), curves(3)],
    [curves(2), crossing(2, 3), archimedes]] },
  'average-value': { families: { average, functions, reach, slope: reach2, temp, join, meaning }, tiers: [
    [average(1, 0, 0, 0, 2), meaning(1), average(1, 1, 2, 0, 3), meaning(2)],
    [functions(0), reach(1, 0, 1), join(4, 7, 3, 1), functions(2), temp(15, 6), reach2(3, 4)],
    [functions(1), reach(2, -1, 3), mvtProof]] },
  'cross-sections': { families: { squares, shapes, pyramid, base }, tiers: [
    [squares(1, 0), pyramid(2, 1, 0), squares(2, 1), pyramid(2, 1, 1)],
    [shapes(1, 1), base(3), squares(3, 0), shapes(3, 2), base(1), base(4)],
    [base(0), base(2), cavalieri]] },
  'disks-washers': { families: { disk, diskF, washer, axis, yAxis, setup: setupV, width }, tiers: [
    [disk(1, 4, 0), disk(1, 3, 1), setupV(2), diskF(2)],
    [diskF(0), washer(1, 1), setupV(0), yAxis(4, 1), axis(2, 1), diskF(1)],
    [setupV(1), washer(2, 3), ball]] },
  'cylindrical-shells': { families: { shellPower, shellHill, shellF, shellAxis, shellBetween, shellChoice }, tiers: [
    [shellPower(1, 1, 2), shellPower(1, 2, 1), shellChoice(2), shellHill(2, 1)],
    [shellF(0), shellBetween(1, 1), shellAxis(2, 1, 1), shellChoice(0), shellF(2), shellAxis(1, 3, 0)],
    [shellF(1), shellChoice(3), shellProof]] },
  'arc-length': { families: { lineLength, rootLength, squareLength, lengthIntegrand, lengthFacts }, tiers: [
    [lineLength(1, 1, 2), lengthIntegrand(1, 2), lengthFacts(1), lineLength(2, 1, 0)],
    [rootLength(2, 0), lengthFacts(0), lengthIntegrand(2, 3), rootLength(3, 1), squareLength(0), lengthFacts(3)],
    [squareLength(1), squareLength(2), lengthProof]] },
  'surface-area': { families: { cone, zone, rootSurface, bowl, ring, surfaceSetup }, tiers: [
    [cone(1, 1), surfaceSetup(3), ring(0, 1), zone(2, 0, 1)],
    [surfaceSetup(0), zone(5, -3, 2), rootSurface(2, 1), surfaceSetup(1), bowl(2), cone(3, 2)],
    [bowl(4), surfaceSetup(2), horn]] },
  'work-moments': { families: { spring, chain, tank, dam, seesaw, plate }, tiers: [
    [spring(10, 0, 2), seesaw(1, 0, 3, 4), chain(10, 2), spring(4, 1, 3)],
    [tank(3, 2), dam(4, 2, 0), plate(3, 1, 1), chain(20, 5), seesaw(2, -3, 5, 4), dam(2, 1, 3)],
    [plate(2, 1, 2), tank(5, 6), pappus]] },
};
