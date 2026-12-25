import { bank, co, ex, family, fr, gcd, iv, lin, num, nz, one, pick, poly, proof, root, set, sg, surd, t, two, tx, val, type ExerciseSet } from '../../authoring';

// ---------------------------------------------------------------- real-numbers

const SETS = ['Natural numbers', 'Integers', 'Rational numbers', 'Irrational numbers'];
const sets = family('sets', (r) => [r.int(0, 7), r.int(2, 9)], (k, n) => {
  const [x, s, why] = ([[t`\sqrt{${n * n}}`, 0, t`\sqrt{${n * n}} = ${n}`], [t`-\frac{${6 * n}}{${n}}`, 1, t`-\frac{${6 * n}}{${n}} = -6`], [t`0.${n}${n}${n}\ldots`, 2, t`0.${n}${n}${n}\ldots = \frac{${n}}{9}`], [t`\sqrt{${n * n + 1}}`, 3, t`${n}^2 < ${n * n + 1} < ${n + 1}^2`],
    [t`-\sqrt{${n * n}}`, 1, t`-\sqrt{${n * n}} = -${n}`], [t`${n}\pi`, 3, t`\pi \text{ is not a fraction}`], [t`-${n}.25`, 2, t`-${n}.25 = -\frac{${4 * n + 1}}{4}`], [t`\frac{\sqrt{${4 * n * n}}}{${n}}`, 0, t`\frac{${2 * n}}{${n}} = 2`]] as const)[k]!;
  return { q: t`What is the smallest of these sets that contains $${x}$?`, a: pick(SETS[s]!, ...SETS.filter((_, i) => i !== s)), h: ['Simplify the number before you classify it.', 'Ask in order: is it a counting number, an integer, a fraction?'], s: [[why, `So it belongs to: ${SETS[s]!.toLowerCase()}.`]] };
});
const interval = family('interval', (r) => { const a = r.int(-9, 4); return [a, a + r.int(1, 9), r.int(0, 3)]; }, (a, b, k) => {
  const [l, h] = [k & 1, k & 2];
  return { q: t`Write $${a} ${l ? t`\le` : '<'} x ${h ? t`\le` : '<'} ${b}$ in interval notation.`, a: iv(`${l ? '[' : '('}${a}, ${b}${h ? ']' : ')'}`), h: ['The bracket shape records whether an end is included.', t`$\le$ includes the end and needs a square bracket. $<$ needs a round one.`],
    s: [[t`x \text{ from } ${a} \text{ to } ${b}`, 'Write the smaller end first.'], [t`${l ? '[' : '('}${a}, ${b}${h ? ']' : ')'}`, 'Choose each bracket from its own symbol.']], check: ['where', (x) => (l ? x >= a : x > a) && (h ? x <= b : x < b)] };
});
const outside = family('interval', (r) => { const a = r.int(-8, 3); return [a, a + r.int(1, 8), r.int(0, 1)]; }, (a, b, k) => ({
  q: t`Write in interval notation: $x ${k ? t`\le` : '<'} ${a}$ or $x > ${b}$.`, a: iv(`(-inf, ${a}${k ? ']' : ')'} U (${b}, inf)`), h: ['The word “or” joins two separate pieces.', t`Write each condition as its own interval, then join them with $\cup$ (type U).`],
  s: [[t`x ${k ? t`\le` : '<'} ${a} \to (-\infty, ${a}${k ? ']' : ')'}`, 'Everything to the left.'], [t`x > ${b} \to (${b}, \infty)`, 'Everything to the right.'], [t`(-\infty, ${a}${k ? ']' : ')'} \cup (${b}, \infty)`, 'Join them.']], check: ['where', (x) => (k ? x <= a : x < a) || x > b],
}));
const combine = family('combine', (r) => { const a = r.int(-8, 0), c = a + r.int(1, 4), b = c + r.int(1, 4); return [a, b, c, b + r.int(1, 4), r.int(0, 1)]; }, (a, b, c, d, u) => ({
  q: t`Let $A = [${a}, ${b})$ and $B = (${c}, ${d}]$. Find $A ${u ? t`\cup` : t`\cap`} B$.`, a: iv(u ? `[${a}, ${d}]` : `(${c}, ${b})`), h: [u ? 'The union keeps every point that is in at least one set.' : 'The intersection keeps only points in both sets.', 'Draw both intervals above one number line and mark the ends.'],
  s: [[t`${a} < ${c} < ${b} < ${d}`, 'Order the four ends.'], [u ? t`[${a}, ${d}]` : t`(${c}, ${b})`, u ? 'The intervals overlap, so together they form one stretch.' : 'Both ends are left out, because each is missing from one of the sets.']],
  check: ['where', (x) => (u ? (x >= a && x < b) || (x > c && x <= d) : x >= a && x < b && x > c && x <= d)],
}));
const distance = family('distance', (r) => [r.int(-12, -1), r.int(1, 12), r.pick([1, 2, 3])], (a, b, d) => {
  const [p, q] = [fr(a, d), fr(b, d)];
  return { q: t`Find the distance between $${tx(p)}$ and $${tx(q)}$ on the number line.`, a: num(fr(b - a, d)), h: ['Distance is the absolute value of the difference.', t`Compute $\left|${tx(q)} - \left(${tx(p)}\right)\right|$.`], s: [[t`\left|${tx(q)} - \left(${tx(p)}\right)\right|`, 'Subtract in either order.'], [t`= ${tx(fr(b - a, d))}`, 'A distance is never negative.']], check: ['same', `abs(${q} - (${p}))`] };
});
const ball = family('distance', (r) => [nz(r, -6, 6), r.int(1, 7)], (c, d) => ({
  q: t`Which numbers are at most ${d} units from $${c}$? Answer in interval notation.`, a: iv(`[${c - d}, ${c + d}]`), h: ['Picture standing at the center and walking the same distance both ways.', t`The condition is $|${poly([1, -c])}| \le ${d}$.`],
  s: [[t`${c} - ${d} \le x \le ${c} + ${d}`, 'Walk left and right.'], [t`[${c - d}, ${c + d}]`, '“At most” includes the ends.']], check: ['where', (x) => Math.abs(x - c) <= d + 1e-12],
}));
const irrational = one('sets', {
  q: t`Prove that $\sqrt{2}$ is irrational. Put the steps in order.`,
  a: proof([t`Suppose $\sqrt{2} = \frac{p}{q}$ in lowest terms.`, t`Then $p^2 = 2q^2$, so $p^2$ is even.`, t`So $p$ is even, say $p = 2k$.`, t`Then $4k^2 = 2q^2$, so $q^2 = 2k^2$ and $q$ is even too.`, t`Both are even, which contradicts “lowest terms”.`], [t`Since $\sqrt{2} \approx 1.414$, its decimals never end.`, t`So $p$ is odd.`]),
  h: ['Assume the opposite and look for a contradiction.', t`Start from $\sqrt{2} = \frac{p}{q}$ with no common factor, and square both sides.`],
  s: [[t`p^2 = 2q^2`, 'Square and clear the fraction.'], [t`p = 2k \Rightarrow q^2 = 2k^2`, 'Now $q$ is even as well.'], [t`2 \mid p,\; 2 \mid q`, 'That contradicts lowest terms, so no such fraction exists. A list of decimals can never prove this.']],
});

// ------------------------------------------------------------------- exponents

const product = family('product', (r) => [r.int(2, 7), r.int(2, 8), r.int(2, 6), r.int(2, 5)], (m, n, a, b) => ({
  q: t`Simplify $${a}x^${m} \cdot ${b}x^${n}$.`, a: ex(`${a * b}x^${m + n}`, { form: 'simplified' }), h: ['How many factors of $x$ are there in total?', t`Multiply the numbers, then add the exponents ${m} and ${n}.`], s: [[t`(${a} \cdot ${b})(x^${m} \cdot x^${n})`, 'Group numbers with numbers.'], [t`${a * b}x^{${m + n}}`, 'Same base: add exponents.']], check: ['same', `${a}x^${m}*${b}x^${n}`],
}));
const quotient = family('negative', (r): [number, number, number, number] => { const [m, n] = two(r, 2, 9); return [m, n, r.int(2, 9), r.int(2, 9)]; }, (m, n, a, b) => {
  const g = gcd(a, b), [p, q] = [a / g, b / g], d = m - n;
  const c = d > 0 ? `${p === 1 ? '' : p}x^${d}${q === 1 ? '' : `/${q}`}` : `${p}/(${q === 1 ? '' : q}x^${-d})`;
  return { q: t`Simplify $\frac{${a}x^${m}}{${b}x^${n}}$, using positive exponents only.`, a: ex(c, { form: 'simplified' }), h: ['Factors cancel in pairs. Which side has some left over?', t`Subtract the exponents: $${m} - ${n} = ${d}$.`], s: [[t`\frac{${a}}{${b}} \cdot x^{${m} - ${n}} = ${tx(fr(a, b))} \cdot x^{${d}}`, 'Subtract exponents and reduce the numbers.'], [tx(c), d > 0 ? 'The leftover factors stay on top.' : 'A negative exponent moves the factors to the bottom.']], check: ['same', `(${a}x^${m})/(${b}x^${n})`] };
});
const power = family('power', (r) => [r.int(2, 4), r.int(1, 4), r.int(2, 5), r.int(2, 3), r.int(0, 1)], (k, a, b, n, neg) => {
  const s = neg ? -1 : 1, c = `${(s * k) ** n}x^${a * n}*y^${b * n}`;
  return { q: t`Expand $(${neg ? '-' : ''}${k}x${a === 1 ? '' : `^${a}`}y^${b})^${n}$.`, a: ex(c, { variables: ['x', 'y'], form: 'simplified' }), h: ['The outer power reaches every factor inside.', t`Raise $${s * k}$ to the power ${n}, and multiply each exponent by ${n}.`], s: [[t`(${s * k})^${n} \cdot x^{${a} \cdot ${n}} \cdot y^{${b} \cdot ${n}}`, 'Distribute the power over the product.'], [t`${co((s * k) ** n)}x^{${a * n}}y^{${b * n}}`, 'Multiply exponents.']], check: ['same', `(${s * k}*x^${a}*y^${b})^${n}`] };
});
const value = family('negative', (r): [number, number, number] => { for (;;) { const a = r.int(1, 5), b = r.int(2, 6); if (gcd(a, b) === 1) return [a, b, r.int(1, 3)]; } }, (a, b, n) => ({
  q: t`Evaluate $\left(\frac{${a}}{${b}}\right)^{-${n}}$.`, a: num(fr(b ** n, a ** n)), h: ['A negative exponent asks for a reciprocal, not a negative number.', t`Flip the fraction: $\left(\frac{${b}}{${a}}\right)^{${n}}$.`], s: [[t`\left(\frac{${a}}{${b}}\right)^{-${n}} = \left(@g{\frac{${b}}{${a}}}\right)^{${n}}`, 'Take the reciprocal and drop the minus sign.'], [t`= ${tx(fr(b ** n, a ** n))}`, 'Raise top and bottom.']], check: ['same', `(${a}/${b})^(-${n})`],
}));
const mixed = family('negative', (r) => [r.int(1, 4), r.int(1, 5), r.int(1, 4), r.int(1, 4), r.int(2, 3)], (a, b, c, d, n) => {
  const [p, q] = [(a + c) * n, (b + d) * n];
  return { q: t`Simplify $\left(\frac{x^${a}y^{-${b}}}{x^{-${c}}y^${d}}\right)^{${n}}$, using positive exponents only.`, a: ex(`x^${p}/y^${q}`, { variables: ['x', 'y'], form: 'simplified' }), h: ['Tidy the inside first, one letter at a time.', t`For $x$: $${a} - (-${c}) = ${a + c}$. For $y$: $-${b} - ${d} = ${-b - d}$.`], s: [[t`\left(x^{${a + c}} y^{${-b - d}}\right)^{${n}}`, 'Subtract exponents of matching bases.'], [t`x^{${p}} y^{${-q}}`, 'Multiply by the outer exponent.'], [t`\frac{x^{${p}}}{y^{${q}}}`, 'Move the negative power to the bottom.']], check: ['same', `((x^${a}*y^(-${b}))/(x^(-${c})*y^${d}))^${n}`] };
});
const signs = bank('power', [
  { q: t`Which value is right for $-3^2$?`, a: pick(t`$-9$`, t`$9$`, t`$-6$`, t`$6$`), h: ['What does the exponent touch?', 'Without brackets, the exponent acts before the minus sign.'], s: [[t`-3^2 = -(3 \cdot 3) = -9`, 'With brackets, $(-3)^2 = 9$.']] },
  { q: t`Which expression equals $2^{10} + 2^{10}$?`, a: pick(t`$2^{11}$`, t`$2^{20}$`, t`$4^{10}$`, t`$4^{20}$`), h: ['This is a sum, so the product law does not apply.', t`Two copies of something: $2 \cdot 2^{10}$.`], s: [[t`2^{10} + 2^{10} = 2 \cdot 2^{10} = 2^{11}`, 'Now it is a product with the same base.']] },
  { q: t`For $x \ne 0$, which expression equals $(x^{-1} + x^{-1})^{-1}$?`, a: pick(t`$\frac{x}{2}$`, t`$2x$`, t`$x^2$`, t`$\frac{2}{x}$`), h: ['Work inside the brackets first.', t`$x^{-1} + x^{-1} = \frac{2}{x}$.`], s: [[t`\left(\frac{2}{x}\right)^{-1} = \frac{x}{2}`, 'Then take the reciprocal.']] },
]);
const zeroProof = one('negative', {
  q: t`Show why $b^0$ must equal 1 for $b \ne 0$, if the product law is to keep working. Put the steps in order.`,
  a: proof([t`Require $b^m \cdot b^n = b^{m+n}$ for all whole $m, n \ge 0$.`, t`Take $m = 0$: $b^0 \cdot b^n = b^{0+n} = b^n$.`, t`Since $b \ne 0$, divide both sides by $b^n$.`, t`So $b^0 = 1$.`], [t`$b^0$ means no factors, so $b^0 = 0$.`, t`Since $b \ne 0$, divide both sides by $b^0$.`]),
  h: ['Use the law with one exponent equal to 0.', t`Put $m = 0$ into $b^m b^n = b^{m+n}$.`], s: [[t`b^0 \cdot b^n = b^n`, 'The law forces this.'], [t`b^0 = 1`, 'Only 1 leaves a nonzero number unchanged when multiplying.']],
});

// -------------------------------------------------------------------- radicals

const SQFREE = [2, 3, 5, 6, 7, 10];
const simplify = family('simplify', (r) => [r.int(2, 7), r.pick(SQFREE), r.int(1, 4)], (k, m, c) => ({
  q: t`Simplify $${co(c)}\sqrt{${k * k * m}}$.`, a: val(`${c * k}sqrt(${m})`), h: ['Look for the largest square that divides the number.', t`$${k * k * m} = ${k * k} \cdot ${m}$.`], s: [[t`${co(c)}\sqrt{@g{${k * k}} \cdot ${m}}`, 'Split off the square.'], [t`${co(c)}${c === 1 ? '' : t` \cdot `}${k}\sqrt{${m}} = ${c * k}\sqrt{${m}}`, 'Take its root outside.']], check: ['same', `${c}sqrt(${k * k * m})`],
}));
const like = family('simplify', (r): [number, number, number] => { const [a, b] = two(r, 2, 6); return [a, b, r.pick([2, 3, 5])]; }, (a, b, m) => ({
  q: t`Simplify $\sqrt{${a * a * m}} ${b > a ? '+' : '-'} \sqrt{${b * b * m}}$.`, a: val(surd(b > a ? a + b : a - b, m)), h: ['The roots look different, but simplify each one first.', t`$\sqrt{${a * a * m}} = ${a}\sqrt{${m}}$ and $\sqrt{${b * b * m}} = ${b}\sqrt{${m}}$.`], s: [[t`${a}\sqrt{${m}} ${b > a ? '+' : '-'} ${b}\sqrt{${m}}`, 'Now they are like terms.'], [t`${tx(surd(b > a ? a + b : a - b, m))}`, 'Combine the coefficients.']], check: ['same', `sqrt(${a * a * m}) ${b > a ? '+' : '-'} sqrt(${b * b * m})`],
}));
const rational = family('rational', (r) => [r.int(2, 4), r.int(2, 4), r.int(1, 3), r.int(0, 1)], (b, n, m, neg) => {
  const base = b ** n, p = b ** m;
  return { q: t`Evaluate $${base}^{${neg ? '-' : ''}${m}/${n}}$.`, a: num(neg ? `1/${p}` : p), h: ['The denominator is a root. The numerator is a power.', t`$\sqrt[${n}]{${base}} = ${b}$, because $${b}^${n} = ${base}$.`], s: [[t`\left(\sqrt[${n}]{${base}}\right)^{${neg ? '-' : ''}${m}} = ${b}^{${neg ? '-' : ''}${m}}`, 'Take the root first, so the numbers stay small.'], [t`= ${tx(neg ? `1/${p}` : p)}`, neg ? 'The negative exponent gives a reciprocal.' : 'Raise to the power.']], check: ['same', `${base}^(${neg ? -m : m}/${n})`] };
});
const convert = family('rational', (r) => [r.int(2, 5), r.int(1, 4), r.int(1, 3), r.int(2, 4)], (n, m, p, q) => {
  const c = `x^(${fr(m * q + p * n, n * q)})`;
  return { q: t`For $x > 0$, write $\sqrt[${n}]{x${m === 1 ? '' : `^${m}`}} \cdot x^{${p}/${q}}$ as a single power of $x$.`, a: ex(c, { domain: { x: [0.1, 9] }, form: 'simplified' }), h: ['Turn the root into an exponent, then use the product law.', t`$\sqrt[${n}]{x${m === 1 ? '' : `^${m}`}} = x^{${m}/${n}}$.`], s: [[t`x^{${m}/${n}} \cdot x^{${p}/${q}}`, 'Write both factors as powers.'], [t`x^{\frac{${m}}{${n}} + \frac{${p}}{${q}}} = ${tx(c)}`, 'Add the exponents with a common denominator.']], check: ['same', `x^(${m}/${n})*x^(${p}/${q})`] };
});
const rationalize = family('rationalize', (r) => [r.int(1, 12), r.pick(SQFREE)], (a, m) => {
  const g = gcd(a, m), c = `${co(a / g)}sqrt(${m})${m / g === 1 ? '' : `/${m / g}`}`;
  return { q: t`Rationalize the denominator of $\frac{${a}}{\sqrt{${m}}}$.`, a: val(c, 'rationalized'), h: ['Multiply by 1, written so the root below becomes a whole number.', t`Multiply top and bottom by $\sqrt{${m}}$.`], s: [[t`\frac{${a}}{\sqrt{${m}}} \cdot @g{\frac{\sqrt{${m}}}{\sqrt{${m}}}} = \frac{${co(a)}\sqrt{${m}}}{${m}}`, t`Because $\sqrt{${m}} \cdot \sqrt{${m}} = ${m}$.`], [tx(c), 'Reduce if possible.']], check: ['same', `${a}/sqrt(${m})`] };
});
const conjugate = family('rationalize', (r): [number, number] => { for (;;) { const a = r.int(2, 5), m = r.pick([2, 3, 5, 6, 7]); if (a * a > m) return [a, m]; } }, (a, m) => {
  const d = a * a - m;
  return { q: t`Rationalize the denominator of $\frac{${d}}{${a} - \sqrt{${m}}}$.`, a: val(`${a} + sqrt(${m})`, 'rationalized'), h: [t`Multiplying by $\sqrt{${m}}$ alone would leave a root behind. Use the conjugate.`, t`Multiply top and bottom by $${a} + \sqrt{${m}}$.`], s: [[t`\frac{${d}@g{(${a} + \sqrt{${m}})}}{(${a} - \sqrt{${m}})@g{(${a} + \sqrt{${m}})}}`, 'The middle terms below will cancel.'], [t`\frac{${d}(${a} + \sqrt{${m}})}{${a * a} - ${m}} = ${a} + \sqrt{${m}}`, 'A difference of squares has no root left.']], check: ['same', `${d}/(${a} - sqrt(${m}))`] };
});
const denest = one('simplify', {
  q: t`Which argument shows that $\sqrt{3 + 2\sqrt{2}} = 1 + \sqrt{2}$?`,
  a: pick(t`$(1 + \sqrt{2})^2 = 3 + 2\sqrt{2}$, and $1 + \sqrt{2}$ is positive`, t`$\sqrt{3} + \sqrt{2\sqrt{2}}$ simplifies to $1 + \sqrt{2}$`, t`$(1 + \sqrt{2})^2 = 1 + 2 = 3$`, t`Both sides are irrational, so they are equal`),
  h: ['What does it mean for a number to be the square root of another?', t`Square $1 + \sqrt{2}$ and compare.`], s: [[t`(1 + \sqrt{2})^2 = 1 + 2\sqrt{2} + 2 = 3 + 2\sqrt{2}`, 'The square is right.'], [t`1 + \sqrt{2} > 0`, 'The root is the nonnegative number with that square, so this completes the argument.']],
});

// ----------------------------------------------------------------- polynomials

const subtract = family('combine', (r) => [r.int(2, 7), nz(r, -6, 6), nz(r, -9, 9), r.int(1, 6), nz(r, -6, 6), nz(r, -9, 9)], (a, b, c, d, e, f) => {
  const [p, q, s] = [poly([a, b, c]), poly([d, e, f]), poly([a - d, b - e, c - f])];
  return { q: t`Simplify $(${tx(p)}) - (${tx(q)})$.`, a: ex(s, { form: 'expanded' }), h: ['The minus sign changes every sign in the second bracket.', t`Rewrite the second part as $${tx(poly([-d, -e, -f]))}$.`], s: [[t`${tx(p)} @s{${sg(-d)}}x^2 @s{${sg(-e)}}x @s{${sg(-f)}}`, 'Distribute the minus sign.'], [tx(s), 'Combine like terms.']], check: ['same', `(${p}) - (${q})`] };
});
const binomials = family('multiply', (r) => [r.int(1, 5), nz(r, -7, 7), r.int(1, 4), nz(r, -7, 7)], (a, b, c, d) => {
  const s = poly([a * c, a * d + b * c, b * d]);
  return { q: t`Expand $${lin(a, b)}${lin(c, d)}$.`, a: ex(s, { form: 'expanded' }), h: ['Draw a rectangle and cut it into four pieces.', t`The four products are $${a * c}x^2$, $${a * d}x$, $${b * c}x$ and $${b * d}$.`], s: [[t`${co(a * c)}x^2 ${sg(a * d)}x ${sg(b * c)}x ${sg(b * d)}`, 'Every term meets every term.'], [tx(s), 'Combine the middle terms.']], check: ['same', `${lin(a, b)}${lin(c, d)}`] };
});
const trinomial = family('multiply', (r) => [r.int(1, 3), nz(r, -5, 5), nz(r, -4, 4), nz(r, -5, 5)], (a, b, p, q) => {
  const s = poly([a, a * p + b, a * q + b * p, b * q]);
  return { q: t`Expand $${lin(a, b)}(${tx(poly([1, p, q]))})$.`, a: ex(s, { form: 'expanded' }), h: ['Two terms times three terms makes six pieces.', t`Multiply $${tx(poly([1, p, q]))}$ by $${co(a)}x$, then by $${b}$.`], s: [[t`(${tx(poly([a, a * p, a * q, 0]))}) + (${tx(poly([b, b * p, b * q]))})`, 'Two rows of three.'], [tx(s), 'Combine like terms.']], check: ['same', `${lin(a, b)}(${poly([1, p, q])})`] };
});
const square = family('special', (r) => [r.int(1, 5), nz(r, -7, 7)], (a, b) => {
  const s = poly([a * a, 2 * a * b, b * b]);
  return { q: t`Expand $${lin(a, b)}^2$.`, a: ex(s, { form: 'expanded' }), h: ['A square has two twin middle pieces.', t`Use $(u + v)^2 = u^2 + 2uv + v^2$ with $u = ${co(a)}x$ and $v = ${b}$.`], s: [[t`(${co(a)}x)^2 + 2(${co(a)}x)(${b}) + (${b})^2`, 'Apply the pattern.'], [tx(s), 'Simplify each term.']], check: ['same', `${lin(a, b)}^2`] };
});
const conjugates = family('special', (r) => [r.int(1, 6), r.int(1, 9)], (a, b) => ({
  q: t`Expand $${lin(a, b)}${lin(a, -b)}$.`, a: ex(poly([a * a, 0, -b * b]), { form: 'expanded' }), h: ['The two middle pieces have opposite signs.', t`Use $(u + v)(u - v) = u^2 - v^2$ with $u = ${co(a)}x$, $v = ${b}$.`], s: [[t`${co(a * a)}x^2 @c{- ${a * b}x} @c{+ ${a * b}x} - ${b * b}`, 'The middle terms cancel.'], [tx(poly([a * a, 0, -b * b])), 'A difference of squares.']], check: ['same', `${lin(a, b)}${lin(a, -b)}`],
}));
const cube = family('special', (r) => [r.int(1, 2), nz(r, -4, 4)], (a, b) => {
  const s = poly([a ** 3, 3 * a * a * b, 3 * a * b * b, b ** 3]);
  return { q: t`Expand $${lin(a, b)}^3$.`, a: ex(s, { form: 'expanded' }), h: ['The coefficients 1, 3, 3, 1 come from counting the pieces of a cube.', t`Square first: $${lin(a, b)}^2 = ${tx(poly([a * a, 2 * a * b, b * b]))}$.`], s: [[t`${lin(a, b)}(${tx(poly([a * a, 2 * a * b, b * b]))})`, 'Multiply by one more factor.'], [tx(s), 'Combine like terms.']], check: ['same', `${lin(a, b)}^3`] };
});
const identity = one('special', {
  q: t`Which statement explains why $(a + b)^2 - (a - b)^2 = 4ab$ for all $a$ and $b$?`,
  a: pick(t`The squares $a^2$ and $b^2$ cancel, and the middle terms $2ab$ and $-2ab$ subtract to give $4ab$`, t`It holds for $a = 1$, $b = 1$, so it always holds`, t`$(a + b)^2 - (a - b)^2 = (a^2 + b^2) - (a^2 - b^2)$`, t`The left side is $(2b)^2$`),
  h: ['Expand both squares. One example is not a proof.', t`$(a + b)^2 = a^2 + 2ab + b^2$ and $(a - b)^2 = a^2 - 2ab + b^2$.`], s: [[t`(@c{a^2} + 2ab @c{+ b^2}) - (@c{a^2} - 2ab @c{+ b^2})`, 'Subtract term by term.'], [t`2ab @s{+} 2ab = 4ab`, 'The sign of the middle term flips.']],
});

// ------------------------------------------------------------------- factoring

const F = (c: string) => ex(c, { form: 'factored' });
const gcf = family('gcf', (r): [number, number, number, number, number] => { for (;;) { const a = r.int(1, 5), b = nz(r, -7, 7); if (gcd(a, b) === 1) return [r.int(2, 6), r.int(1, 3), a, b, r.int(1, 2)]; } }, (g, n, a, b, d) => {
  const X = (k: number) => (k === 1 ? 'x' : `x^${k}`), inner = `${co(a)}${X(d)} ${sg(b)}`;
  return { q: t`Factor completely: $${g * a}${X(n + d)} ${sg(g * b)}${X(n)}$.`, a: F(`${g}${X(n)}(${inner})`), h: ['What divides both terms?', t`The greatest common factor is $${g}${X(n)}$.`], s: [[t`${g}${X(n)} \cdot ${co(a)}${X(d)} ${b < 0 ? '-' : '+'} ${g}${X(n)} \cdot ${Math.abs(b)}`, 'Show the common factor in each term.'], [t`${g}${X(n)}(${inner})`, 'Pull it out.']], check: ['same', `${g * a}x^${n + d} ${sg(g * b)}x^${n}`] };
});
const grouping = family('gcf', (r): [number, number] => { for (;;) { const a = nz(r, -7, 7), b = r.int(2, 7); if (Math.sqrt(b) % 1) return [a, b * r.pick([1, -1])]; } }, (a, b) => ({
  q: t`Factor by grouping: $${tx(poly([1, a, b, a * b]))}$.`, a: F(`(x ${sg(a)})(x^2 ${sg(b)})`), h: ['Four terms: try two pairs.', t`$(${tx(poly([1, a, 0, 0]))}) ${b < 0 ? '-' : '+'} ${Math.abs(b)}(x ${sg(a)})$.`], s: [[t`x^2(x ${sg(a)}) ${b < 0 ? '-' : '+'} ${Math.abs(b)}(x ${sg(a)})`, 'Each pair has the same bracket.'], [t`(x ${sg(a)})(x^2 ${sg(b)})`, 'Pull out the shared bracket. The second factor does not split into whole-number factors.']], check: ['same', poly([1, a, b, a * b])],
}));
const monic = family('trinomial', (r) => two(r, -9, 9), (p, q) => ({
  q: t`Factor $${tx(poly([1, p + q, p * q]))}$.`, a: F(`${lin(1, p)}${lin(1, q)}`), h: ['You need two numbers with a known product and sum.', t`Find two numbers with product $${p * q}$ and sum $${p + q}$.`], s: [[t`${p} \cdot ${q < 0 ? `(${q})` : q} = ${p * q}, \quad ${p} ${sg(q)} = ${p + q}`, 'These two numbers work.'], [t`${lin(1, p)}${lin(1, q)}`, 'Write the factors.']], check: ['same', poly([1, p + q, p * q])],
}));
const leading = family('trinomial', (r): [number, number, number, number] => { for (;;) { const a = r.int(2, 4), c = r.int(1, 3), b = nz(r, -5, 5), d = nz(r, -5, 5); if (gcd(a, b) === 1 && gcd(c, d) === 1 && (a !== c || b !== d) && a * d + b * c !== 0) return [a, b, c, d]; } }, (a, b, c, d) => {
  const [A, B, C] = [a * c, a * d + b * c, b * d];
  return { q: t`Factor $${tx(poly([A, B, C]))}$.`, a: F(`${lin(a, b)}${lin(c, d)}`), h: [t`Multiply the outer coefficients: $${A} \cdot (${C}) = ${A * C}$.`, t`Two numbers with product $${A * C}$ and sum $${B}$ are $${a * d}$ and $${b * c}$. Split the middle term.`], s: [[t`${A}x^2 ${sg(a * d)}x ${sg(b * c)}x ${sg(C)}`, 'Split the middle term.'], [t`${co(a)}x${lin(c, d)} ${sg(b)}${lin(c, d)}`, 'Factor each pair.'], [t`${lin(a, b)}${lin(c, d)}`, 'Pull out the shared bracket.']], check: ['same', poly([A, B, C])] };
});
const squares = family('patterns', (r): [number, number, number] => { for (;;) { const a = r.int(1, 5), b = r.int(1, 9); if (gcd(a, b) === 1) return [a, b, r.int(1, 4)]; } }, (a, b, g) => ({
  q: t`Factor completely: $${tx(poly([g * a * a, 0, -g * b * b]))}$.`, a: F(`${g === 1 ? '' : g}${lin(a, b)}${lin(a, -b)}`), h: [g === 1 ? 'Both terms are perfect squares, and they are subtracted.' : 'Take out the common number first.', t`${g === 1 ? 'Write it as' : t`After taking out ${g}, write the rest as`} $(${co(a)}x)^2 - ${b}^2$.`], s: [...(g === 1 ? [] : [[t`${g}(${tx(poly([a * a, 0, -b * b]))})`, 'Common factor first.'] as const]), [t`${g === 1 ? '' : g}${lin(a, b)}${lin(a, -b)}`, 'Sum times difference.']], check: ['same', poly([g * a * a, 0, -g * b * b])],
}));
const cubes = family('patterns', (r): [number, number] => { for (;;) { const a = r.int(1, 3), b = nz(r, -5, 5); if (gcd(a, b) === 1) return [a, b]; } }, (a, b) => ({
  q: t`Factor $${tx(poly([a ** 3, 0, 0, b ** 3]))}$.`, a: F(`${lin(a, b)}(${poly([a * a, -a * b, b * b])})`), h: [`This is a ${b > 0 ? 'sum' : 'difference'} of cubes.`, t`The first factor is $${lin(a, b)}$. The second has terms $${co(a * a)}x^2$, $${-a * b}x$ and $${b * b}$.`], s: [[t`(${co(a)}x)^3 ${b < 0 ? '-' : '+'} ${Math.abs(b)}^3`, 'Recognize the cubes.'], [t`${lin(a, b)}(${tx(poly([a * a, -a * b, b * b]))})`, 'The middle sign is opposite to the one in the first factor.']], check: ['same', poly([a ** 3, 0, 0, b ** 3])],
}));
const divisible = one('patterns', {
  q: t`Prove that $n^3 - n$ is divisible by 6 for every whole number $n$. Put the steps in order.`,
  a: proof([t`Factor: $n^3 - n = n(n^2 - 1) = (n - 1)\,n\,(n + 1)$.`, t`These are three consecutive whole numbers.`, t`At least one of them is even, and exactly one is a multiple of 3.`, t`So the product is divisible by $2 \cdot 3 = 6$.`], [t`For $n = 2$ we get 6, so it is true for all $n$.`, t`Since $n^3$ and $n$ are both odd or both even, 6 divides the difference.`]),
  h: ['Factor first. The factors tell a story.', t`Take out $n$, then use a difference of squares.`], s: [[t`n^3 - n = (n - 1)n(n + 1)`, 'Three neighbors on the number line.'], [t`2 \mid \cdot, \quad 3 \mid \cdot \;\Rightarrow\; 6 \mid n^3 - n`, 'Factoring turned a hard question into an easy one. Equal parity alone gives only divisibility by 2.']],
});

// -------------------------------------------------------- rational-expressions

const excluded = family('excluded', (r) => two(r, -7, 7), (p, q) => ({
  q: t`Which values of $x$ are excluded from $\frac{x + ${Math.abs(p) + 9}}{${tx(poly([1, -p - q, p * q]))}}$?`, a: set([p, q]), h: ['Division by zero is the only problem here.', t`Factor the denominator: $${root(p)}${root(q)}$.`], s: [[t`${root(p)}${root(q)} = 0`, 'Set the denominator equal to zero.'], [t`x = ${p} \text{ or } x = ${q}`, 'Each factor gives one excluded value.']], check: ['zeros', poly([1, -p - q, p * q])],
}));
const reduce = family('simplify', (r): [number, number, number] => { for (;;) { const [a, b] = two(r, -6, 6), c = nz(r, -6, 6); if (c !== a && c !== b) return [a, b, c]; } }, (a, b, c) => ({
  q: t`Simplify $\frac{${tx(poly([1, -a - b, a * b]))}}{${tx(poly([1, -a - c, a * c]))}}$.`, a: ex(`${lin(1, -b)}/${lin(1, -c)}`, { form: 'simplified' }), h: ['Only factors cancel, so factor first.', t`The top is $${root(a)}${root(b)}$. The bottom also contains $${root(a)}$.`], s: [[t`\frac{@c{${root(a)}}${root(b)}}{@c{${root(a)}}${root(c)}}`, 'Factor both parts.'], [t`\frac{${poly([1, -b])}}{${poly([1, -c])}}, \quad x \ne ${a}`, 'Cancel the common factor.']], check: ['same', `(${poly([1, -a - b, a * b])})/(${poly([1, -a - c, a * c])})`],
}));
const opposite = family('simplify', (r) => [r.int(2, 8), r.int(2, 5)], (a, k) => ({
  q: t`Simplify $\frac{${k * a} - ${k}x}{x^2 - ${a * a}}$.`, a: ex(`-${k}/(x + ${a})`, { form: 'simplified' }), h: ['The factors on top and bottom are opposites, not equal.', t`$${k * a} - ${k}x = -${k}(x - ${a})$.`], s: [[t`\frac{@s{-}${k}@c{(x - ${a})}}{@c{(x - ${a})}(x + ${a})}`, 'Pull out a negative number to match the factors.'], [t`-\frac{${k}}{x + ${a}}`, 'Cancel.']], check: ['same', `(${k * a} - ${k}x)/(x^2 - ${a * a})`],
}));
const divide = family('multiply', (r): [number, number, number] => { for (;;) { const [a, b] = two(r, -6, 6), c = nz(r, -6, 6); if (c !== a && c !== b && -a !== b && -a !== c) return [a, b, c]; } }, (a, b, c) => ({
  q: t`Divide and simplify: $\frac{${tx(poly([1, 0, -a * a]))}}{${poly([1, -b])}} \div \frac{${poly([1, -a])}}{${poly([1, -c])}}$.`, a: ex(`${lin(1, a)}${lin(1, -c)}/${lin(1, -b)}`, { form: 'simplified' }), h: ['Dividing means multiplying by the reciprocal.', t`Flip the second fraction and factor $${tx(poly([1, 0, -a * a]))}$.`], s: [[t`\frac{${root(a)}${root(-a)}}{${root(b)}} \cdot @g{\frac{${root(c)}}{${root(a)}}}`, 'Multiply by the reciprocal.'], [t`\frac{@c{${root(a)}}${root(-a)}${root(c)}}{${root(b)}@c{${root(a)}}}`, 'Cancel before multiplying out.'], [t`\frac{${root(-a)}${root(c)}}{${poly([1, -b])}}`, 'You may leave the top factored.']], check: ['same', `((${poly([1, 0, -a * a])})/${lin(1, -b)})/(${lin(1, -a)}/${lin(1, -c)})`],
}));
const add = family('add', (r): [number, number, number, number] => { for (;;) { const [a, b] = two(r, -6, 6), p = r.int(1, 6), q = nz(r, -6, 6); const n = [p + q, -(p * b + q * a)]; if (n[0] !== 0 && n[0]! * a + n[1]! !== 0 && n[0]! * b + n[1]! !== 0) return [a, b, p, q]; } }, (a, b, p, q) => {
  const [m, k] = [p + q, -(p * b + q * a)], c = `(${poly([m, k])})/(${lin(1, -a)}${lin(1, -b)})`;
  return { q: t`Write as one fraction: $\frac{${p}}{${poly([1, -a])}} ${q < 0 ? '-' : '+'} \frac{${Math.abs(q)}}{${poly([1, -b])}}$.`, a: ex(c, { form: 'simplified' }), h: ['You need a common denominator that contains both factors.', t`Use $${root(a)}${root(b)}$. Multiply each top by the factor its bottom is missing.`], s: [[t`\frac{${co(p)}${root(b)} ${q < 0 ? '-' : '+'} ${co(Math.abs(q))}${root(a)}}{${root(a)}${root(b)}}`, 'Same denominator now.'], [t`\frac{${poly([m, k])}}{${root(a)}${root(b)}}`, 'Expand and combine the top.']], check: ['same', `${p}/${lin(1, -a)} + (${q})/${lin(1, -b)}`] };
});
const complex = family('add', (r) => [r.int(2, 9)], (a) => ({
  q: t`Simplify $\frac{\frac{1}{x} - \frac{1}{${a}}}{x - ${a}}$.`, a: ex(`-1/(${a}x)`, { form: 'simplified' }), h: ['Clean up the top fraction first.', t`$\frac{1}{x} - \frac{1}{${a}} = \frac{${a} - x}{${a}x}$.`], s: [[t`\frac{${a} - x}{${a}x} \cdot \frac{1}{x - ${a}}`, 'Dividing by $x - ' + a + '$ is multiplying by its reciprocal.'], [t`\frac{@s{-}@c{(x - ${a})}}{${a}x@c{(x - ${a})}} = -\frac{1}{${a}x}`, 'The factors are opposites, so a minus sign remains. You will meet this exact limit in calculus.']], check: ['same', `(1/x - 1/${a})/(x - ${a})`],
}));
const domainIdea = one('excluded', {
  q: t`Are $f(x) = \frac{x^2 - 4}{x - 2}$ and $g(x) = x + 2$ the same function?`,
  a: pick(t`No. They agree wherever both are defined, but $f(2)$ does not exist`, t`Yes, because canceling never changes anything`, t`No, because they differ at every $x$`, t`Yes, because $f(2) = 4 = g(2)$`),
  h: ['Compare the values, then compare the domains.', t`Try $x = 2$ in both.`], s: [[t`f(x) = \frac{@c{(x - 2)}(x + 2)}{@c{x - 2}} = x + 2 \quad (x \ne 2)`, 'Equal for every other input.'], [t`f(2) = \frac{0}{0}`, 'A function includes its domain, so these are different functions: the first has a hole.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'real-numbers': { families: { sets, interval, outside, combine, distance, ball }, tiers: [
    [sets(0, 7), interval(-2, 5, 1), distance(-3, 4, 1), sets(3, 4)],
    [interval(-7, -1, 3), outside(-3, 4, 0), combine(-4, 2, -1, 6, 0), combine(-4, 2, -1, 6, 1), distance(-5, 4, 3), sets(2, 3)],
    [ball(-2, 5), outside(1, 6, 1), irrational]] },
  exponents: { families: { product, quotient, power, value, mixed, signs }, tiers: [
    [product(3, 4, 2, 5), power(2, 1, 3, 3, 0), value(1, 2, 3), quotient(7, 3, 6, 2)],
    [quotient(2, 6, 4, 6), value(2, 3, 2), power(3, 2, 4, 2, 1), signs(0), mixed(2, 1, 3, 4, 2), product(5, 6, 3, 4)],
    [mixed(3, 2, 1, 5, 3), signs(2), zeroProof]] },
  radicals: { families: { simplify, like, rational, convert, rationalize, conjugate }, tiers: [
    [simplify(3, 2, 1), rational(2, 3, 1, 0), like(2, 3, 5), rationalize(6, 3)],
    [simplify(5, 3, 2), rational(3, 3, 2, 0), like(5, 2, 3), rationalize(5, 10), convert(2, 3, 1, 3), conjugate(3, 5)],
    [rational(2, 4, 3, 1), convert(4, 3, 2, 3), denest]] },
  polynomials: { families: { subtract, binomials, trinomial, square, conjugates, cube }, tiers: [
    [subtract(5, 3, -2, 2, -4, 1), binomials(1, 3, 1, 5), square(1, 4), conjugates(1, 6)],
    [binomials(2, -3, 3, 4), square(3, -2), conjugates(4, 5), trinomial(1, 2, -3, 4), subtract(3, -5, 7, 6, 2, -1), cube(1, 2)],
    [trinomial(2, -1, 3, -5), cube(2, -1), identity]] },
  factoring: { families: { gcf, grouping, monic, leading, squares, cubes }, tiers: [
    [gcf(3, 2, 2, 5, 1), monic(3, 5), squares(1, 7, 1), monic(-2, -6)],
    [monic(8, -3), leading(2, 1, 1, 3), squares(3, 4, 1), grouping(4, 3), gcf(4, 1, 3, -2, 2), squares(1, 3, 2)],
    [leading(3, -2, 2, 5), cubes(2, -3), divisible]] },
  'rational-expressions': { families: { excluded, simplify: reduce, opposite, divide, add, complex }, tiers: [
    [excluded(3, -2), reduce(2, 5, -1), add(1, -2, 1, 1), excluded(4, 5)],
    [reduce(-3, 4, 6), opposite(3, 2), divide(3, 5, -1), add(2, -1, 3, -2), reduce(5, -5, -2), divide(-2, 1, 4)],
    [add(-3, 4, 5, 2), complex(3), domainIdea]] },
};
