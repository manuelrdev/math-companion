import { bank, co, ex, family, fr, iv, num, nz, one, pick, poly, proof, set, sg, t, tup, tx, type ExerciseSet } from '../../authoring';

const P = (c: readonly number[], v = 'x') => tx(poly(c, v));
const log = (b: number) => (b === 10 ? t`\log` : t`\log_{${b}}`);

// ---------------------------------------------------------------- exponential

const evaluate = family('evaluate', (r) => [r.int(2, 5), r.int(2, 4), r.int(-2, 3)], (a, b, x) => ({
  q: t`Let $f(x) = ${a} \cdot ${b}^x$. Find $f(${x})$.`, a: num(x >= 0 ? a * b ** x : fr(a, b ** -x)), h: ['The power comes before the multiplication.', t`$${b}^{${x}} = ${x >= 0 ? b ** x : tx(fr(1, b ** -x))}$.`], s: [[t`${a} \cdot ${b}^{${x}}`, 'Substitute.'], [t`= ${x >= 0 ? a * b ** x : tx(fr(a, b ** -x))}`, x < 0 ? 'A negative exponent means dividing.' : 'Multiply last.']], check: ['same', `${a}*${b}^(${x})`],
}));
const build = family('build', (r) => [r.int(1, 6), r.int(2, 5), r.int(1, 3)], (a, b, k) => ({
  q: t`Find $f(x) = a b^x$ with $f(0) = ${a}$ and $f(${k}) = ${a * b ** k}$, where $b > 0$.`, a: ex(`${a}*${b}^x`), h: [t`What does $f(0)$ tell you?`, t`$a = ${a}$. Now $${co(a)}b^{${k}} = ${a * b ** k}$.`], s: [[t`f(0) = a = ${a}`, t`Because $b^0 = 1$.`], [t`b^{${k}} = ${b ** k} \Rightarrow b = ${b}`, 'Divide by $a$ and take the positive root.'], [t`f(x) = ${a === 1 ? '' : t`${a} \cdot `}${b}^x`, 'Write the result.']], check: ['same', `${a}*e^(x*ln(${b}))`],
}));
const build2 = family('build', (r) => [r.int(1, 5), r.int(2, 4), r.int(1, 2), r.int(1, 2)], (a, b, p, d) => ({
  q: t`An exponential function $f(x) = a b^x$ with $b > 0$ passes through $(${p}, ${a * b ** p})$ and $(${p + d}, ${a * b ** (p + d)})$. Find $f(x)$.`, a: ex(`${a}*${b}^x`), h: ['Divide the two equations, so that $a$ cancels.', t`$b^{${d}} = \frac{${a * b ** (p + d)}}{${a * b ** p}}$.`], s: [[t`b^{${d}} = ${b ** d} \Rightarrow b = ${b}`, 'The ratio of the outputs.'], [t`a = \frac{${a * b ** p}}{${b ** p}} = ${a}`, 'Use either point.']], check: () => a * b ** p * b ** d === a * b ** (p + d),
}));
const interest = family('interest', (r) => [r.int(1, 9) * 1000, r.pick([4, 6, 8, 12]), r.pick([1, 2, 4]), r.int(2, 8)], (P0, rate, n, T) => {
  const A = P0 * (1 + rate / 100 / n) ** (n * T);
  return { q: t`You invest ${P0} dollars at ${rate} % per year, compounded ${n === 1 ? 'once' : n === 2 ? 'twice' : 'four times'} a year. How much do you have after ${T} years, in dollars? Round to cents.`, a: num(A.toFixed(2), 0.02), h: ['Find the factor for one interest period first.', t`Each period multiplies by $1 + \frac{${rate / 100}}{${n}} = ${Number((1 + rate / 100 / n).toFixed(4))}$.`], s: [[t`A = ${P0}\left(1 + \tfrac{${rate / 100}}{${n}}\right)^{${n} \cdot ${T}}`, t`There are ${n * T} periods.`], [t`\approx ${A.toFixed(2)}`, 'Round only at the end.']], check: () => { let v = P0; for (let i = 0; i < n * T; i++) v += (v * rate) / 100 / n; return Math.abs(v - A) < 1e-6; } };
});
const percent = family('interest', (r) => [r.int(1, 8) * 5, r.int(1, 8) * 5], (u, d) => ({
  q: t`A price rises by ${u} % and then falls by ${d} %. By how many percent has it changed in total? Use a minus sign for a decrease.`, a: num(Number(((1 + u / 100) * (1 - d / 100) * 100 - 100).toFixed(4))), h: ['Percent changes multiply.', t`The factors are ${Number((1 + u / 100).toFixed(2))} and ${Number((1 - d / 100).toFixed(2))}.`], s: [[t`${Number((1 + u / 100).toFixed(2))} \cdot ${Number((1 - d / 100).toFixed(2))} = ${Number(((1 + u / 100) * (1 - d / 100)).toFixed(4))}`, 'The total factor.'], [t`${Number(((1 + u / 100) * (1 - d / 100) * 100 - 100).toFixed(4))}\,\%`, 'Compare it with 1.']], check: ['same', `${u} - ${d} - ${u}*${d}/100`],
}));
const graph = family('graph', (r) => [r.int(2, 5), nz(r, -5, 5), r.int(0, 1)], (b, k, up) => ({
  q: t`Find the range of $f(x) = ${up ? '' : '-'}${b}^x ${sg(k)}$.`, a: iv(up ? `(${k}, inf)` : `(-inf, ${k})`), h: ['Which values can the power take?', t`$${b}^x$ takes every positive value, but never 0.`], s: [[t`${b}^x > 0`, 'Always, and as close to 0 as you like.'], [t`f(x) ${up ? '>' : '<'} ${k}`, t`The line $y = ${k}$ is a horizontal asymptote that the graph never reaches.`]], check: ['where', (y) => (up ? y - k > 1e-9 : k - y > 1e-9)],
}));
const growthIdea = one('graph', {
  q: t`Which is larger for all $x \ge 5$: $2^x$ or $x^2$? Choose the best reason.`, a: pick(t`$2^x$: at 5 it is ahead, and each step doubles it while $x^2$ grows by a factor below 2`, t`$x^2$: a power of $x$ grows faster than a power of 2`, t`$2^x$: because $2 < x$`, t`Neither: they are equal at $x = 4$ and stay equal`), h: ['Compare the factors by which both grow in one step.', t`From $x$ to $x + 1$, $x^2$ grows by $\left(1 + \frac{1}{x}\right)^2$.`], s: [[t`2^5 = 32 > 25 = 5^2`, 'The start.'], [t`\left(1 + \tfrac{1}{x}\right)^2 \le \left(\tfrac{6}{5}\right)^2 = 1.44 < 2`, 'From then on the exponential always grows by the larger factor.']],
});

// ----------------------------------------------------------------- logarithms

const POW = [[2, 1, 6], [3, 1, 4], [4, 1, 3], [5, 1, 3], [10, 1, 4]] as const;
const logEval = family('evaluate', (r) => { const [b, lo, hi] = r.pick(POW as unknown as [number, number, number][]); return [b, r.int(lo, hi), r.pick([1, 1, -1])] as [number, number, number]; }, (b, k, s) => ({
  q: t`Evaluate $${log(b)} ${s > 0 ? b ** k : t`\frac{1}{${b ** k}}`}$.`, a: num(s * k), h: ['A logarithm is an exponent.', t`${b} to which power gives $${s > 0 ? b ** k : t`\frac{1}{${b ** k}}`}$?`], s: [[t`${b}^{${s * k}} = ${s > 0 ? b ** k : t`\frac{1}{${b ** k}}`}`, 'So this exponent is the logarithm.']], check: ['same', `ln(${b ** k})/ln(${b})*(${s})`],
}));
const logFrac = family('evaluate', (r) => [r.pick([2, 3, 5]), r.int(2, 4), r.int(1, 5)], (b, m, n) => ({
  q: t`Evaluate $\log_{${b ** m}} ${b ** n}$.`, a: num(fr(n, m)), h: [t`Write both numbers as powers of ${b}.`, t`$(${b}^{${m}})^x = ${b}^{${n}}$.`], s: [[t`${b}^{${m}x} = ${b}^{${n}}`, 'Same base on both sides.'], [t`x = ${tx(fr(n, m))}`, 'Compare exponents.']], check: ['same', `ln(${b ** n})/ln(${b ** m})`],
}));
const unknown = family('convert', (r) => [r.int(2, 5), r.int(-2, 3), nz(r, -9, 9)], (b, k, c) => {
  const v = k >= 0 ? `${b ** k}` : fr(1, b ** -k), x = k >= 0 ? fr(b ** k - c) : fr(1 - c * b ** -k, b ** -k);
  return { q: t`Solve $\log_{${b}}(x ${sg(c)}) = ${k}$.`, a: num(x), h: ['Switch to exponent form.', t`$x ${sg(c)} = ${b}^{${k}}$.`], s: [[t`x ${sg(c)} = ${b}^{${k}} = ${tx(v)}`, 'The definition of the logarithm.'], [t`x = ${tx(x)}`, 'The input is positive, so the solution counts.']], check: ['zeros', `x + (${c}) - ${b}^(${k})`] };
});
const base = family('convert', (r) => [r.int(2, 6), r.int(2, 3)], (b, k) => ({
  q: t`Solve $\log_x ${b ** k} = ${k}$ for the base $x$.`, a: num(b), h: ['Switch to exponent form. A base must be positive and not 1.', t`$x^{${k}} = ${b ** k}$.`], s: [[t`x^{${k}} = ${b ** k}`, 'Definition.'], [t`x = ${b}`, 'Only the positive root can be a base.']], check: ['same', `${b ** k}^(1/${k})`],
}));
const domain = family('domain', (r) => [nz(r, -5, 5), nz(r, -6, 6)], (a, k) => ({
  q: t`Find the domain of $f(x) = \ln(${P([a, -a * k])})$.`, a: iv(a > 0 ? `(${k}, inf)` : `(-inf, ${k})`), h: ['What may go into a logarithm?', t`Solve $${P([a, -a * k])} > 0$.`], s: [[t`${P([a, -a * k])} > 0`, 'Strictly positive. Zero is not allowed.'], [t`x ${a > 0 ? '>' : '@s{<}'} ${k}`, a > 0 ? 'Divide.' : 'Dividing by a negative number turns the sign around.']], check: ['where', (x) => a * (x - k) > 1e-9],
}));
const domain2 = family('domain', (r) => { const p = r.int(-6, 4); return [p, p + r.int(1, 6)] as [number, number]; }, (p, q) => ({
  q: t`Find the domain of $f(x) = \log(${P([1, -p - q, p * q])})$.`, a: iv(`(-inf, ${p}) U (${q}, inf)`), h: ['The inside must be positive.', t`It is zero at $${p}$ and $${q}$. Where is it above the axis?`], s: [[t`(x ${sg(-p)})(x ${sg(-q)}) > 0`, 'Factor.'], [t`x < ${p} \text{ or } x > ${q}`, 'The parabola opens upward, so it is positive outside its zeros.']], check: ['where', (x) => (x - p) * (x - q) > 1e-9],
}));
const logIdea = one('evaluate', {
  q: t`Without a calculator: between which whole numbers does $\log_2 100$ lie?`, a: pick('Between 6 and 7', 'Between 9 and 10', 'Between 2 and 3', 'It equals 50'), h: ['Look for powers of 2 near 100.', t`$2^6 = 64$ and $2^7 = 128$.`], s: [[t`2^6 = 64 < 100 < 128 = 2^7`, 'The logarithm is increasing, so it keeps this order.'], [t`6 < \log_2 100 < 7`, 'Read off the exponents.']],
});

// ------------------------------------------------------------------- log laws

const V = { variables: ['x', 'y'] };
const expand = family('expand', (r) => [r.int(2, 6), r.int(2, 6), r.int(2, 9)], (m, n, c) => ({
  q: t`Expand $\ln\frac{${c}x^{${m}}}{y^{${n}}}$ into the form $\ln a + p\ln x + q\ln y$, for positive $x$ and $y$. Answer with $(a, p, q)$.`, a: tup(c, m, -n), h: ['Quotient first, then product, then powers.', t`$\ln(${c}x^{${m}}) - \ln y^{${n}}$.`], s: [[t`\ln ${c} + \ln x^{${m}} - \ln y^{${n}}`, 'Products become sums, quotients become differences.'], [t`\ln ${c} + ${m}\ln x - ${n}\ln y`, 'Exponents come down in front.']], check: () => Math.abs(Math.log((c * 1.7 ** m) / 2.3 ** n) - Math.log(c) - m * Math.log(1.7) + n * Math.log(2.3)) < 1e-9,
}));
const condense = family('condense', (r) => [r.int(2, 5), r.int(2, 5), r.int(0, 1)], (m, n, s) => ({
  q: t`Write $${m}\ln x ${s ? '-' : '+'} ${n}\ln y$ as $\ln(\ldots)$, for positive $x$ and $y$. Enter only the inside.`, a: ex(s ? `x^${m}/y^${n}` : `x^${m}*y^${n}`, V), h: ['Move the numbers in front back into the exponents.', t`$\ln x^{${m}} ${s ? '-' : '+'} \ln y^{${n}}$.`], s: [[t`\ln x^{${m}} ${s ? '-' : '+'} \ln y^{${n}}`, 'Power law.'], [s ? t`\ln\frac{x^{${m}}}{y^{${n}}}` : t`\ln(x^{${m}}y^{${n}})`, s ? 'A difference becomes a quotient.' : 'A sum becomes a product.']], check: ['same', `e^(${m}ln(x) ${s ? '-' : '+'} ${n}ln(y))`],
}));
const value = family('value', (r) => [r.pick([2, 3, 5, 6, 10]), r.int(2, 4), r.pick([2, 3, 5, 7])], (b, k, c) => ({
  q: t`Evaluate $${log(b)} ${b ** k * c} - ${log(b)} ${c}$.`, a: num(k), h: ['Neither term is nice alone. Combine them.', t`$${log(b)}\frac{${b ** k * c}}{${c}}$.`], s: [[t`${log(b)}\frac{${b ** k * c}}{${c}} = ${log(b)} ${b ** k}`, 'Quotient law.'], [t`= ${k}`, t`Because $${b}^{${k}} = ${b ** k}$.`]], check: ['same', `ln(${b ** k * c})/ln(${b}) - ln(${c})/ln(${b})`],
}));
const given = family('value', (r) => [r.int(1, 5), r.int(-4, 5), r.int(2, 4), r.int(1, 3)], (p, q, m, n) => ({
  q: t`Suppose $\log_b x = ${p}$ and $\log_b y = ${q}$. Find $\log_b\frac{x^{${m}}}{y${n > 1 ? `^{${n}}` : ''}}$.`, a: num(m * p - n * q), h: ['Expand first, then put in the numbers.', t`$${m}\log_b x - ${co(n)}\log_b y$.`], s: [[t`${m}\log_b x - ${co(n)}\log_b y`, 'Use the laws.'], [t`${m} \cdot ${p} - ${n} \cdot ${q < 0 ? `(${q})` : q} = ${m * p - n * q}`, 'Substitute.']], check: ['same', `ln((3^${p})^${m}/(3^(${q}))^${n})/ln(3)`],
}));
const change = family('value', (r) => [r.int(2, 9), r.int(11, 99)], (b, n) => ({
  q: t`Compute $\log_{${b}} ${n}$ to three decimal places.`, a: num((Math.log(n) / Math.log(b)).toFixed(3), 0.001), h: ['Change to a base that your calculator has.', t`$\frac{\ln ${n}}{\ln ${b}}$.`], s: [[t`\frac{\ln ${n}}{\ln ${b}} \approx ${(Math.log(n) / Math.log(b)).toFixed(3)}`, t`Check: $${b}^{${(Math.log(n) / Math.log(b)).toFixed(3)}} \approx ${n}$.`]], check: () => Math.abs(b ** Number((Math.log(n) / Math.log(b)).toFixed(3)) / n - 1) < 0.002,
}));
const LAWS: [string, string, string[], string][] = [
  [t`\ln(x^3)`, t`3\ln x`, [t`(\ln x)^3`, t`\ln 3x`], 'Exponents inside come down in front.'], [t`\ln x - \ln y`, t`\ln\frac{x}{y}`, [t`\frac{\ln x}{\ln y}`, t`\ln(x - y)`], 'A difference of logarithms is the logarithm of a quotient.'],
  [t`\ln x + \ln y`, t`\ln(xy)`, [t`\ln(x + y)`, t`\ln x \cdot \ln y`], 'A sum of logarithms is the logarithm of a product.'], [t`\frac{\ln x}{\ln 2}`, t`\log_2 x`, [t`\ln\frac{x}{2}`, t`\ln(x - 2)`], 'This is change of base.'],
  [t`e^{2\ln x}`, 'x^2', ['2x', t`e^2x`], t`$2\ln x = \ln x^2$, and $e$ undoes the logarithm.`], [t`\ln\sqrt{x}`, t`\tfrac{1}{2}\ln x`, [t`\sqrt{\ln x}`, t`2\ln x`], t`A square root is the power $\frac{1}{2}$.`], [t`\ln\frac{1}{x}`, t`-\ln x`, [t`\frac{1}{\ln x}`, t`1 - \ln x`], t`$\frac{1}{x} = x^{-1}$.`],
];
const law = bank('law', LAWS.map(([q, right, wrong, why]) => ({ q: t`For positive $x$ and $y$, which expression equals $${q}$?`, a: pick(`$${right}$`, ...wrong.map((w) => `$${w}$`)), h: ['Name the law before you use it.', 'Test your choice with simple numbers.'], s: [[t`${q} = ${right}`, why]] })));
const productProof = one('law', {
  q: t`Prove that $\log_b(xy) = \log_b x + \log_b y$ for positive $x$ and $y$. Put the steps in order.`, a: proof([t`Let $m = \log_b x$ and $n = \log_b y$.`, t`Then $x = b^m$ and $y = b^n$.`, t`Multiply: $xy = b^m b^n = b^{m + n}$.`, t`Back to logarithms: $\log_b(xy) = m + n = \log_b x + \log_b y$.`], [t`Multiply: $xy = b^{mn}$.`, t`Add: $x + y = b^{m + n}$.`]),
  h: ['Give the two logarithms names and write them as powers.', t`Let $m = \log_b x$, so $x = b^m$.`], s: [[t`xy = b^m b^n = b^{m + n}`, 'The product law for exponents does all the work.']],
});

// ------------------------------------------------------------------ equations

const match = family('samebase', (r): [number, number, number, number] => [r.pick([2, 3, 5]), r.int(1, 3), nz(r, -5, 5), r.int(1, 4)], (b, a, c, k) => ({
  q: t`Solve $${b}^{${P([a, c])}} = ${b ** k}$.`, a: num(fr(k - c, a)), h: [t`Write the right side as a power of ${b}.`, t`$${b ** k} = ${b}^{${k}}$.`], s: [[t`${P([a, c])} = ${k}`, 'Equal powers of the same base have equal exponents.'], [t`x = ${tx(fr(k - c, a))}`, 'Solve.']], check: ['zeros', `${poly([a, c])} - ln(${b ** k})/ln(${b})`],
}));
const match2 = family('samebase', (r): [number, number, number, number] => { for (;;) { const m = r.int(2, 3), n = r.int(1, 3); if (m !== n) return [r.pick([2, 3]), m, n, nz(r, -4, 4)]; } }, (b, m, n, c) => ({
  q: t`Solve $${b ** m}^{x} = ${b ** n}^{x ${sg(c)}}$.`, a: num(fr(n * c, m - n)), h: [t`Both bases are powers of ${b}.`, t`$${b}^{${m}x} = ${b}^{${co(n)}(x ${sg(c)})}$.`], s: [[t`${m}x = ${co(n)}(x ${sg(c)})`, 'Compare exponents.'], [t`x = ${tx(fr(n * c, m - n))}`, 'Solve the linear equation.']], check: ['zeros', `x*ln(${b ** m}) - (x + (${c}))*ln(${b ** n})`],
}));
const takelog = family('takelog', (r) => [r.int(2, 6), r.int(2, 9), r.int(1, 5)], (a, b, k) => {
  const c = b + 3 + k;
  return { q: t`Solve $${a} \cdot ${b}^x = ${a * c}$. Give the exact answer.`, a: ex(`ln(${c})/ln(${b})`, { variables: [] }), h: ['Isolate the power first.', t`$${b}^x = ${c}$. Now take logarithms.`], s: [[t`${b}^x = ${c}`, t`Divide by ${a}.`], [t`x\ln ${b} = \ln ${c}`, 'Take logarithms and use the power law.'], [t`x = \frac{\ln ${c}}{\ln ${b}} \approx ${(Math.log(c) / Math.log(b)).toFixed(3)}`, 'Divide.']], check: ['zeros', `x*ln(${b}) - ln(${c})`] };
});
const takeE = family('takelog', (r) => [r.int(2, 5), r.int(2, 19), nz(r, -5, 5)], (k, c, m) => ({
  q: t`Solve $e^{${k}x} ${sg(m)} = ${c + m}$. Give the exact answer.`, a: ex(`ln(${c})/${k}`, { variables: [] }), h: ['Isolate the power, then take the natural logarithm.', t`$e^{${k}x} = ${c}$.`], s: [[t`e^{${k}x} = ${c}`, 'Isolate.'], [t`${k}x = \ln ${c}`, 'The logarithm undoes $e$.'], [t`x = \frac{\ln ${c}}{${k}}`, 'Divide.']], check: ['zeros', `${k}x - ln(${c})`],
}));
const logOne = family('logeq', (r) => [r.int(2, 4), r.int(2, 5), nz(r, -9, 9), r.int(1, 3)], (b, a, c, k) => ({
  q: t`Solve $\log_{${b}}(${P([a, c])}) = ${k}$.`, a: num(fr(b ** k - c, a)), h: ['Switch to exponent form.', t`$${P([a, c])} = ${b}^{${k}}$.`], s: [[t`${P([a, c])} = ${b ** k}`, 'Definition of the logarithm.'], [t`x = ${tx(fr(b ** k - c, a))}`, t`The inside equals ${b ** k}, which is positive, so this counts.`]], check: ['zeros', `${poly([a, c])} - ${b ** k}`],
}));
// x(x - d) = b^k with roots r1 > 0 > r2
const COMBINE = [[2, 3, 2], [2, 3, 7], [3, 2, 8], [2, 4, 6], [2, 2, 3], [10, 1, 3], [6, 2, 5], [6, 1, 1], [3, 1, 2], [2, 5, 4], [2, 5, 14], [10, 2, 15]] as const; // [base, k, d]
const combine = family('logeq', (r) => [r.int(0, COMBINE.length - 1)], (i) => {
  const [b, k, d] = COMBINE[i]!, c = b ** k, s = Math.sqrt(d * d + 4 * c), x1 = (d + s) / 2, x2 = (d - s) / 2;
  return { q: t`Solve $${log(b)} x + ${log(b)}(x - ${d}) = ${k}$.`, a: num(x1), h: ['Combine the two logarithms into one.', t`$x(x - ${d}) = ${b === 10 ? 10 : b}^{${k}}$.`], s: [[t`x^2 - ${co(d)}x - ${c} = 0`, 'Product law, then exponent form.'], [t`x = ${x1} \text{ or } @e{x = ${x2}}`, 'Solve the quadratic.'], [t`x = ${x1}`, t`Logarithms need $x > ${d}$, so the negative solution is false.`]], check: () => Number.isInteger(x1) && Math.abs(Math.log(x1 * (x1 - d)) / Math.log(b) - k) < 1e-9 };
});
const hidden = family('hidden', (r): [number, number] => { const a = r.int(2, 6), d = r.int(1, 5); return [a, a + d]; }, (p, q) => ({
  q: t`Solve $e^{2x} - ${p + q}e^x + ${p * q} = 0$. Give exact answers.`, a: set([`ln(${p})`, `ln(${q})`]), h: [t`Notice that $e^{2x} = (e^x)^2$.`, t`Let $u = e^x$: $u^2 - ${p + q}u + ${p * q} = 0$.`], s: [[t`(u - ${p})(u - ${q}) = 0`, 'Factor the quadratic in $u$.'], [t`e^x = ${p} \text{ or } e^x = ${q}`, 'Go back to $x$. Both are positive.'], [t`x = \ln ${p} \text{ or } x = \ln ${q}`, 'Take logarithms.']], check: () => p * p - (p + q) * p + p * q === 0 && q * q - (p + q) * q + p * q === 0,
}));
const hidden2 = family('hidden', (r) => [r.int(2, 9), r.int(1, 9)], (p, q) => ({
  q: t`Solve $e^{2x} ${sg(q - p) === '+ 0' ? '' : `${q > p ? '+' : '-'} ${co(Math.abs(q - p))}e^x`} - ${p * q} = 0$. Give the exact answer.`, a: ex(`ln(${p})`, { variables: [] }), h: [t`Let $u = e^x$. Remember that $u > 0$.`, t`$(u - ${p})(u + ${q}) = 0$.`], s: [[t`(u - ${p})(u + ${q}) = 0`, 'Factor.'], [t`e^x = ${p} \text{ or } @e{e^x = -${q}}`, 'A power of $e$ is never negative.'], [t`x = \ln ${p}`, 'Only one solution is left.']], check: () => p * p + (q - p) * p - p * q === 0,
}));
const eqIdea = one('logeq', {
  q: t`A student solves $\ln(x^2) = \ln 9$ as $2\ln x = 2\ln 3$, so $x = 3$. What happened?`, a: pick(t`The solution $x = -3$ was lost, because $\ln x^2 = 2\ln x$ needs $x > 0$`, 'Nothing, the answer is complete', t`$x = 3$ is wrong, because $\ln 9 \ne 2\ln 3$`, t`The equation has no solutions, because $\ln x$ is undefined for $x = -3$`),
  h: ['Compare the domains of the two sides of the power law.', t`Test $x = -3$ in the original.`], s: [[t`x^2 = 9 \Rightarrow x = \pm 3`, 'Remove the logarithms directly.'], [t`\ln((-3)^2) = \ln 9`, 'The original accepts $-3$. Pulling the 2 out shrank the domain.']],
});

// --------------------------------------------------------------------- models

const amount = family('amount', (r) => [r.int(2, 9) * 40, r.int(2, 12), r.int(2, 5)], (y0, h, n) => ({
  q: t`A sample of ${y0} mg has a half-life of ${h} hours. How many mg are left after ${h * n} hours?`, a: num(fr(y0, 2 ** n)), h: ['How many half-lives pass?', t`${h * n} hours are ${n} half-lives.`], s: [[t`${y0} \cdot \left(\tfrac{1}{2}\right)^{${n}}`, 'Halve once for every half-life.'], [t`= ${tx(fr(y0, 2 ** n))}`, 'Compute.']], check: ['same', `${y0}*2^(-${h * n}/${h})`],
}));
const doubling = family('amount', (r) => [r.int(1, 9) * 100, r.int(2, 6), r.int(2, 6)], (y0, d, n) => ({
  q: t`A colony of ${y0} bacteria doubles every ${d} hours. How many are there after ${d * n} hours?`, a: num(y0 * 2 ** n), h: ['Count the doublings.', t`${d * n} hours are ${n} doublings.`], s: [[t`${y0} \cdot 2^{${n}} = ${y0 * 2 ** n}`, 'Multiply by 2 for each.']], check: ['same', `${y0}*2^(${d * n}/${d})`],
}));
const halflife = family('rate', (r) => [r.int(1, 9), r.pick([10, 100])], (k, d) => ({
  q: t`A substance decays as $y = y_0 e^{-${k / d}t}$ with $t$ in days. Find its half-life in days, exactly.`, a: ex(`${d}*ln(2)/${k}`, { variables: [] }), h: ['When is half of the start value left?', t`$\frac{1}{2} = e^{-${k / d}t}$.`], s: [[t`-\ln 2 = -${k / d}t`, 'Take the natural logarithm of both sides.'], [t`t = \frac{\ln 2}{${k / d}} \approx ${((d * Math.LN2) / k).toFixed(2)}`, 'The start value does not matter.']], check: ['zeros', `ln(1/2) + ${k}/${d}*x`, 0, 100],
}));
const rate = family('rate', (r) => [r.int(1, 9) * 100, r.int(2, 5), r.int(2, 10)], (y0, m, T) => ({
  q: t`A population grows as $y = y_0 e^{kt}$. It goes from ${y0} to ${y0 * m} in ${T} years. Find $k$ exactly.`, a: ex(`ln(${m})/${T}`, { variables: [] }), h: ['Put both values into the formula.', t`$${m} = e^{${T}k}$.`], s: [[t`e^{${T}k} = \frac{${y0 * m}}{${y0}} = ${m}`, 'Divide by the start value.'], [t`k = \frac{\ln ${m}}{${T}}`, 'Take the logarithm.']], check: ['zeros', `${T}x - ln(${m})`],
}));
const time = family('time', (r) => [r.int(3, 9), r.int(3, 12)], (m, h) => ({
  q: t`A substance has a half-life of ${h} years. After how many years is only $\frac{1}{${m}}$ of it left? Give the exact answer.`, a: ex(`${h}*ln(${m})/ln(2)`, { variables: [] }), h: ['Set up the half-life formula.', t`$\left(\frac{1}{2}\right)^{t/${h}} = \frac{1}{${m}}$.`], s: [[t`2^{t/${h}} = ${m}`, 'Take reciprocals on both sides.'], [t`\frac{t}{${h}} = \frac{\ln ${m}}{\ln 2}`, 'Take logarithms.'], [t`t = \frac{${h}\ln ${m}}{\ln 2} \approx ${((h * Math.log(m)) / Math.LN2).toFixed(2)}`, t`That is about ${(Math.log(m) / Math.LN2).toFixed(2)} half-lives, which fits.`]], check: ['zeros', `x*ln(2)/${h} - ln(${m})`, 0, 100],
}));
const cooling = family('cooling', (r) => [r.int(18, 24), r.int(3, 6) * 10, r.int(5, 15)], (Ts, D, T) => ({
  q: t`A drink at ${Ts + D} °C stands in a room at ${Ts} °C. After ${T} minutes it has ${Ts + D / 2} °C. What is its temperature after ${2 * T} minutes, in °C?`, a: num(Ts + D / 4), h: ['Not the temperature but its distance to the room decays.', t`The distance falls from ${D} to ${D / 2} in ${T} minutes.`], s: [[t`${D} \to ${D / 2} \to ${D / 4}`, 'In equal times the distance is halved.'], [t`${Ts} + ${D / 4} = ${Ts + D / 4}`, 'Add the room temperature.']], check: ['same', `${Ts} + ${D}*e^(2*ln(1/2))`],
}));
const coolK = family('cooling', (r) => [r.int(18, 24), r.int(5, 9) * 10, r.int(1, 4) * 10, r.int(5, 20)], (Ts, D, D2, T) => {
  const d2 = D2 >= D ? 10 : D2;
  return { q: t`A cake at ${Ts + D} °C cools in a room at ${Ts} °C and has ${Ts + d2} °C after ${T} minutes. In $T(t) = ${Ts} + ${D}e^{kt}$, find $k$ exactly.`, a: ex(`ln(${d2}/${D})/${T}`, { variables: [] }), h: ['Put in the second measurement and isolate the power.', t`$${d2} = ${D}e^{${T}k}$.`], s: [[t`e^{${T}k} = ${tx(fr(d2, D))}`, 'Subtract the room temperature, then divide.'], [t`k = \frac{1}{${T}}\ln ${tx(fr(d2, D))}`, 'It is negative, because the cake cools.']], check: ['zeros', `${T}x - ln(${d2}/${D})`] };
});
const modelIdea = one('rate', {
  q: t`A quantity follows $y = y_0 e^{kt}$ with $k > 0$. Prove that its doubling time does not depend on when you start. Put the steps in order.`, a: proof([t`Start at any time $s$ and look for $d$ with $y(s + d) = 2y(s)$.`, t`This says $y_0 e^{k(s + d)} = 2y_0 e^{ks}$.`, t`Divide by $y_0 e^{ks}$: $e^{kd} = 2$.`, t`So $d = \frac{\ln 2}{k}$, which does not contain $s$.`], [t`Divide by $y_0$: $e^{kd} = 2e^{s}$.`, t`Start at $s = 0$, since every other start is the same.`]),
  h: ['Let the starting time be a letter, not 0.', t`Write $y(s + d) = 2y(s)$.`], s: [[t`e^{ks}e^{kd} = 2e^{ks} \Rightarrow e^{kd} = 2`, 'The starting time cancels. Assuming $s = 0$ would assume what you want to prove.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'exponential-functions': { families: { evaluate, build, build2, interest, percent, graph }, tiers: [
    [evaluate(3, 2, 3), evaluate(4, 2, -1), build(2, 3, 1), percent(10, 10)],
    [build(5, 2, 3), interest(1000, 6, 2, 5), graph(2, 3, 1), build2(3, 2, 1, 2), percent(25, 20), interest(5000, 4, 4, 3)],
    [build2(2, 3, 2, 1), graph(3, -2, 0), growthIdea]] },
  logarithms: { families: { evaluate: logEval, fraction: logFrac, unknown, base, domain, domain2 }, tiers: [
    [logEval(2, 5, 1), logEval(3, 2, -1), logEval(10, 3, 1), unknown(2, 3, -1)],
    [logFrac(2, 2, 3), domain(2, 3), base(5, 2), unknown(3, -1, 2), domain(-3, 1), logFrac(3, 3, 2)],
    [domain2(-1, 4), logFrac(5, 2, 3), logIdea]] },
  'log-laws': { families: { expand, condense, value, given, change, law }, tiers: [
    [law(0), law(2), value(2, 3, 5), change(2, 30)],
    [expand(3, 2, 5), condense(2, 3, 1), given(2, 3, 3, 2), law(3), value(10, 2, 7), condense(4, 2, 0)],
    [given(4, -1, 2, 3), expand(5, 4, 7), productProof]] },
  'exp-log-equations': { families: { match, match2, takelog, takeE, logOne, combine, hidden, hidden2 }, tiers: [
    [match(2, 1, 3, 4), logOne(2, 3, 2, 3), match(3, 2, -1, 3), takeE(2, 7, 1)],
    [takelog(3, 2, 2), match2(2, 3, 2, 1), combine(0), logOne(3, 2, -5, 2), hidden(2, 5), takeE(4, 11, -3)],
    [combine(5), hidden2(3, 4), eqIdea]] },
  modeling: { families: { amount, doubling, halflife, rate, time, cooling, coolk: coolK }, tiers: [
    [amount(200, 6, 3), doubling(300, 4, 3), amount(80, 5, 2), cooling(20, 60, 10)],
    [halflife(5, 100), rate(400, 3, 8), time(5, 6), doubling(100, 3, 6), coolK(20, 70, 20, 15), halflife(3, 10)],
    [time(7, 11), coolK(22, 90, 30, 12), modelIdea]] },
};
