import { co, ex, family, fr, gcd, iv, lin, num, nz, one, pick, poly, proof, root, set, sg, t, tup, two, tx, type ExerciseSet } from '../../authoring';

const P = (c: readonly number[], v = 'x') => tx(poly(c, v));
const mul = (a: readonly number[], b: readonly number[]) => { const out = Array<number>(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { out[i + j]! += x * y; })); return out; };
const at = (c: readonly number[], x: number) => c.reduce((s, a) => s * x + a, 0);
const R = (r: number) => root(r);

// --------------------------------------------------------- quadratic functions

const vertex = family('vertex', (r) => [nz(r, -3, 3), nz(r, -5, 5), r.int(-8, 8)], (a, h, k) => ({
  q: t`Find the vertex of $f(x) = ${P([a, -2 * a * h, a * h * h + k])}$.`, a: tup(h, k), h: ['The vertex lies on the axis of symmetry.', t`Compute $h = -\frac{b}{2a}$ with $a = ${a}$ and $b = ${-2 * a * h}$.`], s: [[t`h = -\frac{${-2 * a * h}}{2 \cdot ${a < 0 ? `(${a})` : a}} = ${h}`, 'The axis of symmetry.'], [t`k = f(${h}) = ${k}`, 'Put it into the function.']], check: () => { const f = (x: number) => a * x * x - 2 * a * h * x + a * h * h + k; return f(h) === k && Math.abs(f(h + 1) - f(h - 1)) < 1e-9; },
}));
const vform = family('form', (r) => [nz(r, -3, 3), nz(r, -5, 5), r.int(-8, 8)], (a, h, k) => ({
  q: t`Write $f(x) = ${P([a, -2 * a * h, a * h * h + k])}$ as $a(x - h)^2 + k$. Answer with $(a, h, k)$.`, a: tup(a, h, k), h: [a === 1 ? 'Complete the square.' : t`Factor ${a} out of the first two terms.`, t`Half of $${-2 * h}$ squared is ${h * h}.`],
  s: [[t`${co(a)}(x^2 ${sg(-2 * h)}x @g{+ ${h * h}}) ${sg(a * h * h + k)} @g{${sg(-a * h * h)}}`, 'Add the corner inside, and take the same amount away outside.'], [t`${co(a)}(x ${sg(-h)})^2${k ? ` ${sg(k)}` : ''}`, 'Read off the three numbers.']], check: () => at([a, -2 * a * h, a * h * h + k], h + 3) === 9 * a + k,
}));
const extreme = family('vertex', (r) => [nz(r, -3, 3), nz(r, -5, 5), r.int(-9, 9)], (a, h, k) => ({
  q: t`Find the ${a > 0 ? 'minimum' : 'maximum'} value of $f(x) = ${P([a, -2 * a * h, a * h * h + k])}$.`, a: num(k), h: ['The question asks for an output, not an input.', t`The vertex is at $x = ${h}$.`], s: [[t`x = -\frac{b}{2a} = ${h}`, 'Where it happens.'], [t`f(${h}) = ${k}`, `The ${a > 0 ? 'smallest' : 'largest'} value.`]], check: ['same', `${a}*(${h})^2 + (${-2 * a * h})*(${h}) + (${a * h * h + k})`],
}));
const fence = family('optimize', (r) => [r.int(5, 30) * 4], (L) => ({
  q: t`A farmer has ${L} m of fence for a rectangular field along a straight river. The river side needs no fence. What is the largest possible area, in m²?`, a: num((L * L) / 8), h: ['Call the two equal sides $x$ and write the area with $x$ only.', t`The side along the river is $${L} - 2x$.`], s: [[t`A(x) = x(${L} - 2x) = -2x^2 + ${L}x`, 'One variable.'], [t`x = -\frac{${L}}{2(-2)} = ${L / 4}`, 'The vertex.'], [t`A = ${L / 4} \cdot ${L / 2} = ${(L * L) / 8}`, 'The question asks for the area.']], check: ['same', `${L / 4}*(${L} - 2*${L / 4})`],
}));
const throwBall = family('optimize', (r) => [r.int(1, 6), r.int(0, 20)], (v, h0) => ({
  q: t`A ball has height $h(t) = -5t^2 + ${10 * v}t${h0 ? ` + ${h0}` : ''}$ meters after $t$ seconds. What is its greatest height, in meters?`, a: num(5 * v * v + h0), h: ['The greatest height is the vertex of a parabola.', t`The time is $t = -\frac{${10 * v}}{2(-5)} = ${v}$.`], s: [[t`t = ${v}`, 'The time of the highest point.'], [t`h(${v}) = -${5 * v * v} + ${10 * v * v}${h0 ? ` + ${h0}` : ''} = ${5 * v * v + h0}`, 'The height at that time.']], check: ['same', `-5*${v}^2 + ${10 * v}*${v} + ${h0}`],
}));
const through = family('build', (r) => [nz(r, -3, 3), nz(r, -4, 4), r.int(-6, 6), r.pick([1, 2, -1, -2])], (a, h, k, d) => ({
  q: t`A parabola has vertex $(${h}, ${k})$ and passes through $(${h + d}, ${a * d * d + k})$. Write its formula $f(x)$.`, a: ex(`${a}(x - (${h}))^2 + (${k})`), h: ['Vertex form leaves only one unknown.', t`Put the point into $f(x) = a(x ${sg(-h)})^2 ${sg(k)}$.`], s: [[t`${a * d * d + k} = a \cdot ${d < 0 ? `(${d})` : d}^2 ${sg(k)}`, 'Use the second point.'], [t`a = ${a}`, 'Solve for $a$.'], [t`f(x) = ${co(a)}(x ${sg(-h)})^2 ${sg(k)}`, 'Write the formula.']], check: ['same', poly([a, -2 * a * h, a * h * h + k])],
}));
const vertexIdea = one('vertex', {
  q: t`A parabola meets the horizontal axis at $x = 2$ and $x = 10$. What must be true?`, a: pick(t`Its vertex has $x = 6$`, t`Its vertex is $(6, 0)$`, 'It opens upward', t`Its formula is $(x - 2)(x - 10)$`), h: ['Use the symmetry of a parabola.', 'The axis of symmetry lies halfway between the zeros.'], s: [[t`h = \frac{2 + 10}{2} = 6`, t`The formula is $a(x - 2)(x - 10)$ with any $a \ne 0$, so the direction and the height stay open.`]],
});

// --------------------------------------------------------------- end behavior

const ENDS = ['up on both sides', 'down on both sides', 'down on the left, up on the right', 'up on the left, down on the right'];
const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);
const ends = family('ends', (r) => [r.int(2, 6), nz(r, -5, 5), nz(r, -9, 9), nz(r, -9, 9)], (n, a, m, c) => {
  const k = n % 2 === 0 ? (a > 0 ? 0 : 1) : a > 0 ? 2 : 3;
  return { q: t`Which way do the ends of $f(x) = ${c} ${sg(m)}x ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}x^{${n}}$ point?`, a: pick(cap(ENDS[k]!), ...ENDS.filter((_, i) => i !== k).map(cap)), h: ['Only the highest power matters far out.', t`Look at $${co(a)}x^{${n}}$: is the degree even or odd, and what is the sign?`], s: [[t`${co(a)}x^{${n}}`, t`The degree is ${n % 2 ? 'odd, so the ends differ' : 'even, so the ends agree'}. The coefficient is ${a > 0 ? 'positive' : 'negative'}.`]] };
});
const degree = family('multiplicity', (r) => { const [p, q] = two(r, -5, 5); return [p, q, r.int(1, 4), r.int(1, 4)] as [number, number, number, number]; }, (p, q, m, n) => ({
  q: t`Let $f(x) = ${R(p)}${m > 1 ? `^${m}` : ''}${R(q)}${n > 1 ? `^${n}` : ''}$. What does the graph do at $x = ${p}$?`, a: pick(m % 2 ? (m > 1 ? 'It flattens and crosses the axis' : 'It crosses the axis without flattening') : 'It touches the axis and turns back', ...['It crosses the axis without flattening', 'It touches the axis and turns back', 'It flattens and crosses the axis', 'It has a vertical asymptote'].filter((x) => x !== (m % 2 ? (m > 1 ? 'It flattens and crosses the axis' : 'It crosses the axis without flattening') : 'It touches the axis and turns back')).slice(0, 3)),
  h: ['Does the factor change its sign there?', t`Its exponent is ${m}.`], s: [[t`${R(p)}^{${m}}`, m % 2 ? `An odd power changes sign, so the graph crosses${m > 1 ? ', and it lies flat because the exponent is above 1' : ''}.` : 'An even power never changes sign, so the graph turns back.']],
}));
const total = family('multiplicity', (r) => { const [p, q] = two(r, -6, 6); return [p, q, r.int(1, 4), r.int(1, 4), r.int(2, 5)] as [number, number, number, number, number]; }, (p, q, m, n, a) => ({
  q: t`What is the degree of $f(x) = -${a}x${R(p)}^{${m}}${R(q)}^{${n}}$?`, a: num(1 + m + n), h: ['You do not need to expand.', 'Add the exponents of all factors that contain $x$.'], s: [[t`1 + ${m} + ${n} = ${1 + m + n}`, 'The single $x$ counts as well.']], check: ['same', `1 + ${m} + ${n}`],
}));
const buildP = family('build', (r): [number, number, number] => { const [p, q] = two(r, -4, 4); return [p, q, nz(r, -3, 3)]; }, (p, q, a) => ({
  q: t`A cubic has a double zero at ${p}, a simple zero at ${q}, and $f(0) = ${a * p * p * -q}$. Find $f(x)$.`, a: ex(`${a}(x - (${p}))^2(x - (${q}))`), h: ['Write the factors first, with an unknown number in front.', t`$f(x) = a${R(p)}^2${R(q)}$. Now use $f(0)$.`], s: [[t`f(0) = a \cdot ${p * p} \cdot (${-q}) = ${-a * p * p * q}`, t`Put in $x = 0$.`], [t`a = ${a}`, 'Solve.'], [t`f(x) = ${co(a)}${R(p)}^2${R(q)}`, 'Write the result.']], check: ['same', poly(mul([a], mul(mul([1, -p], [1, -p]), [1, -q])))],
}));
const inequality = family('signs', (r): [number, number, number] => { const a = r.int(-6, 0), b = a + r.int(1, 4); return [a, b, b + r.int(1, 4)]; }, (a, b, c) => ({
  q: t`Solve $${[a, b, c].map(R).join('')} > 0$.`, a: iv(`(${a}, ${b}) U (${c}, inf)`), h: ['The sign can change only at the zeros.', t`Start on the far right, where every factor is positive.`], s: [[t`x > ${c}: +, \quad (${b}, ${c}): -, \quad (${a}, ${b}): +, \quad x < ${a}: -`, 'All zeros are simple, so the sign flips at each one.'], [t`(${a}, ${b}) \cup (${c}, \infty)`, 'Keep the plus signs.']], check: ['where', (x) => (x - a) * (x - b) * (x - c) > 1e-12],
}));
const inequality2 = family('signs', (r): [number, number] => two(r, -5, 5), (a, b) => ({
  q: t`Solve $${R(a)}^2${R(b)} \ge 0$.`, a: iv(a < b ? `[${a}, ${a}] U [${b}, inf)` : `[${b}, inf)`), h: ['The square never changes the sign, but it can make the product 0.', t`Where is $${R(b)} \ge 0$? Then think about $x = ${a}$.`], s: [[t`${R(a)}^2 \ge 0 \text{ always}`, t`So the sign is the sign of $${R(b)}$.`], [a < b ? t`x \ge ${b} \text{ or } x = ${a}` : t`x \ge ${b}`, a < b ? t`At $x = ${a}$ the product is 0, which is allowed. Do not lose this single point.` : t`The other zero ${a} already lies in this set.`]], check: ['where', (x) => Math.abs(x - a) < 1e-9 || x >= b - 1e-9],
}));
const oddDegree = one('ends', {
  q: 'Why does every polynomial of odd degree with real coefficients have at least one real zero?', a: pick('Its ends point in opposite directions and its graph has no breaks, so it must cross the axis', 'Its graph always passes through the origin', 'An odd number of zeros is always real', 'It can be factored into linear factors with real numbers'), h: ['Compare the two ends of the graph.', 'One end is above the axis and one below. What happens in between?'], s: [[t`x \to -\infty \text{ and } x \to \infty: \text{ opposite signs}`, 'A graph without breaks cannot get from below the axis to above it without meeting it.']],
});

// ------------------------------------------------------------------- division

const quotient = family('quotient', (r) => [r.int(1, 3), r.int(-5, 5), r.int(-6, 6), nz(r, -4, 4), nz(r, -9, 9)], (a, m, n, c, rem) => {
  const f = mul([a, m, n], [1, -c]); f[3]! += rem;
  return { q: t`Divide $${P(f)}$ by $${P([1, -c])}$. What is the quotient (without the remainder)?`, a: ex(poly([a, m, n])), h: ['Use synthetic division.', t`The number outside is ${c}. Bring down ${a}.`], s: [[t`\begin{array}{r|rrrr} ${c} & ${f.join(' & ')} \\ & & ${a * c} & ${m * c} & ${n * c} \\ \hline & ${a} & ${m} & ${n} & ${rem} \end{array}`, 'Multiply by the outside number, add, repeat.'], [t`q(x) = ${P([a, m, n])}, \; r = ${rem}`, 'The degree drops by one.']], check: ['same', `(${poly(f)} - (${rem}))/(x - (${c}))`] };
});
const remainder = family('remainder', (r) => [r.int(1, 3), r.int(-5, 5), r.int(-6, 6), r.int(-9, 9), nz(r, -3, 3)], (a, m, n, d, c) => {
  const v = at([a, m, n, d], c);
  return { q: t`What is the remainder when $${P([a, m, n, d])}$ is divided by $${P([1, -c])}$?`, a: num(v), h: ['You do not have to divide.', t`The remainder is $f(${c})$.`], s: [[t`r = f(${c})`, 'Remainder theorem.'], [t`${a * c ** 3} ${sg(m * c * c)} ${sg(n * c)} ${sg(d)} = ${v}`, 'Evaluate.']], check: ['same', `${a}*(${c})^3 + (${m})*(${c})^2 + (${n})*(${c}) + (${d})`] };
});
const unknown = family('factor', (r) => [nz(r, -3, 3), r.int(-5, 5), nz(r, -5, 5)], (c, m, k) => {
  const d = -(c ** 3 + m * c * c + k * c);
  return { q: t`For which $k$ is $x ${sg(-c)}$ a factor of $x^3${m ? ` ${m < 0 ? '-' : '+'} ${co(Math.abs(m))}x^2` : ''} + kx${d ? ` ${sg(d)}` : ''}$?`, a: num(k), h: ['A factor means remainder 0.', t`Set $f(${c}) = 0$.`], s: [[t`${c ** 3} ${sg(m * c * c)} ${sg(c)}k ${sg(d)} = 0`, t`Put in $x = ${c}$.`], [t`k = ${k}`, 'Solve for $k$.']], check: () => c ** 3 + m * c * c + k * c + d === 0 };
});
const longDiv = family('quotient', (r) => [r.int(1, 3), nz(r, -5, 5), nz(r, -4, 4), r.int(1, 5), nz(r, -6, 6), r.int(-6, 6)], (a, b, p, q, m, n) => {
  const f = mul([a, b], [1, p, q]); f[2]! += m; f[3]! += n;
  return { q: t`Divide $${P(f)}$ by $${P([1, p, q])}$. What is the remainder?`, a: ex(poly([m, n])), h: ['Long division: match the leading terms.', t`$${a}x^3 : x^2 = ${co(a)}x$. Subtract $${co(a)}x(${P([1, p, q])})$.`], s: [[t`${co(a)}x \Rightarrow ${P([f[1]! - a * p, f[2]! - a * q, f[3]!])}`, 'What is left after the first subtraction.'], [t`${sg(b)} \Rightarrow ${P([m, n])}`, t`After the second subtraction the degree is below 2, so stop. The quotient is $${P([a, b])}$.`]], check: ['same', `${poly(f)} - (${poly([a, b])})(${poly([1, p, q])})`] };
});
const remainderProof = one('factor', {
  q: t`Prove the factor theorem: if $f(c) = 0$, then $x - c$ is a factor of $f$. Put the steps in order.`, a: proof([t`Divide $f(x)$ by $x - c$: $f(x) = (x - c)q(x) + r$ with a constant $r$.`, t`Put $x = c$: $f(c) = 0 \cdot q(c) + r = r$.`, t`Since $f(c) = 0$, we get $r = 0$.`, t`So $f(x) = (x - c)q(x)$, and $x - c$ is a factor.`], [t`Put $x = 0$: $f(0) = -c\,q(0) + r$.`, t`Assume that $x - c$ is a factor of $f(x)$.`]),
  h: ['Start with the division algorithm.', t`What does it say at $x = c$?`], s: [[t`f(c) = r = 0 \Rightarrow f(x) = (x - c)q(x)`, 'Do not assume the claim at the start. The division algorithm always holds, factor or not.']],
});

// ------------------------------------------------------------- rational zeros

const divisors = (n: number) => { const m = Math.abs(n); return Array.from({ length: m }, (_, i) => i + 1).filter((d) => m % d === 0); };
const candidates = (a: number, d: number) => new Set(divisors(d).flatMap((p) => divisors(a).map((q) => fr(p, q))));
const count = family('list', (r) => [r.pick([1, 2, 3, 5]), r.pick([-10, -6, -4, -3, 2, 4, 5, 6, 9]), nz(r, -7, 7)], (a, d, m) => {
  const list = [...candidates(a, d)];
  return { q: t`How many different candidates, counting signs, does the rational zeros theorem give for $${P([a, 0, m, d])}$?`, a: num(2 * list.length), h: ['Divisors of the last coefficient over divisors of the first.', t`Tops: ${divisors(d).join(', ')}. Bottoms: ${divisors(a).join(', ')}.`], s: [[t`\pm \; ${list.map((x) => tx(x)).join(t`,\; `)}`, 'Skip fractions that reduce to one already listed.'], [t`2 \cdot ${list.length} = ${2 * list.length}`, 'Each comes with both signs.']], check: ['same', `2*${list.length}`] };
});
const solve3 = family('solve', (r): [number, number, number] => { for (;;) { const a = nz(r, -4, 4), b = nz(r, -4, 4), c = nz(r, -4, 4); if (a < b && b < c) return [a, b, c]; } }, (a, b, c) => {
  const f = mul(mul([1, -a], [1, -b]), [1, -c]), first = [a, b, c].sort((x, y) => Math.abs(x) - Math.abs(y))[0]!, rest = [a, b, c].filter((x) => x !== first), q = mul([1, -rest[0]!], [1, -rest[1]!]);
  return { q: t`Find all zeros of $f(x) = ${P(f)}$.`, a: set([a, b, c]), h: [t`Test divisors of ${Math.abs(f[3]!)}, starting with the small ones.`, t`Try $x = ${first}$.`], s: [[t`f(${first}) = 0`, 'A candidate that works.'], [t`f(x) = ${R(first)}(${P(q)})`, 'Divide.'], [t`x = ${a}, \; ${b}, \; ${c}`, 'Factor the quadratic.']], check: ['zeros', poly(f)] };
});
const solveHalf = family('solve', (r): [number, number, number, number] => { for (;;) { const p = nz(r, -5, 5), q = r.int(2, 3), b = nz(r, -3, 3), c = nz(r, -3, 3); if (gcd(p, q) === 1 && b < c) return [p, q, b, c]; } }, (p, q, b, c) => {
  const f = mul(mul([q, -p], [1, -b]), [1, -c]);
  return { q: t`Find all zeros of $f(x) = ${P(f)}$.`, a: set([fr(p, q), b, c]), h: ['Test whole numbers first, then divide.', t`Try $x = ${b}$.`], s: [[t`f(x) = ${R(b)}(${P(mul([q, -p], [1, -c]))})`, t`Because $f(${b}) = 0$.`], [t`= ${R(b)}${R(c)}(${P([q, -p])})`, 'Factor the quadratic.'], [t`x = ${b}, \; ${c}, \; ${tx(fr(p, q))}`, 'The last factor gives a fraction.']], check: ['zeros', poly(f)] };
});
const factorAll = family('factor', (r): [number, number] => two(r, -4, 4), (a, b) => {
  const f = mul(mul([1, -a], [1, -a]), [1, -b]);
  return { q: t`Factor $${P(f)}$ completely.`, a: ex(`(x - (${a}))^2(x - (${b}))`, { form: 'factored' }), h: ['Find one zero among the divisors of the last number.', t`Try $x = ${a}$.`], s: [[t`${R(a)}(${P(mul([1, -a], [1, -b]))})`, t`Divide by $${R(a)}$.`], [t`${R(a)}${R(a)}${R(b)} = ${R(a)}^2${R(b)}`, 'A zero can occur twice, so test it again.']], check: ['same', poly(f)] };
});
const irrational = one('solve', {
  q: t`Use the rational zeros theorem to prove that $\sqrt{3}$ is irrational. Put the steps in order.`, a: proof([t`$\sqrt{3}$ is a zero of $f(x) = x^2 - 3$.`, t`Any rational zero of $f$ must be one of $\pm 1, \pm 3$.`, t`But $f(\pm 1) = -2$ and $f(\pm 3) = 6$, so none of them is a zero.`, t`So $f$ has no rational zero, and $\sqrt{3}$ is irrational.`], [t`$\sqrt{3} \approx 1.732$, which does not repeat.`, t`Every zero of $f$ must be one of $\pm 1, \pm 3$.`]),
  h: ['Find a polynomial with whole-number coefficients that has this zero.', t`Use $x^2 - 3$.`], s: [[t`f(\pm 1) \ne 0, \; f(\pm 3) \ne 0`, 'The theorem limits rational zeros only. A calculator display proves nothing about infinitely many digits.']],
});

// -------------------------------------------------------------- complex zeros

const z = (a: number, b: number) => (a === 0 ? `${co(b)}i` : `${a} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}i`);
const quadZ = family('find', (r) => [r.int(-5, 5), r.int(1, 6)], (a, b) => ({
  q: t`Find all complex zeros of $f(x) = ${P([1, -2 * a, a * a + b * b])}$.`, a: set([z(a, b), z(a, -b)]), h: ['Complete the square or use the formula.', a ? t`$(x ${sg(-a)})^2 = -${b * b}$.` : t`$x^2 = -${b * b}$.`], s: [[a ? t`(x ${sg(-a)})^2 = -${b * b}` : t`x^2 = -${b * b}`, 'A negative square needs $i$.'], [t`x = ${a ? `${a} ` : ''}\pm ${co(b)}i`, 'A conjugate pair.']], check: () => a * a - b * b - 2 * a * a + a * a + b * b === 0,
}));
const cubicZ = family('find', (r) => [nz(r, -4, 4), r.int(-2, 2), r.int(1, 4)], (p, a, b) => {
  const q = [1, -2 * a, a * a + b * b], f = mul([1, -p], q);
  return { q: t`Find all complex zeros of $f(x) = ${P(f)}$.`, a: set([p, z(a, b), z(a, -b)]), h: ['Find the real zero first, among the divisors of the last number.', t`Try $x = ${p}$.`], s: [[t`f(x) = ${R(p)}(${P(q)})`, 'Divide out the real factor.'], [t`x = ${p}, \; x = ${a ? `${a} ` : ''}\pm ${co(b)}i`, 'Solve the quadratic.']], check: () => at(f, p) === 0 };
});
const buildZ = family('build', (r) => [r.int(-4, 4), r.int(1, 5), nz(r, -4, 4)], (a, b, p) => {
  const q = [1, -2 * a, a * a + b * b], f = mul([1, -p], q);
  return { q: t`Find the polynomial $f(x)$ of lowest degree with real coefficients, leading coefficient 1, and zeros ${p} and $${z(a, b)}$. Expand it.`, a: ex(poly(f), { form: 'expanded' }), h: ['Real coefficients bring another zero along.', t`$${z(a, -b)}$ is a zero too. Multiply that pair first.`], s: [[t`(x - (${z(a, b)}))(x - (${z(a, -b)})) = ${P(q)}`, t`Sum of the pair: $${2 * a}$. Product: $${a * a + b * b}$.`], [t`${R(p)}(${P(q)}) = ${P(f)}`, 'Multiply by the last factor.']], check: ['same', `(x - (${p}))((x - (${a}))^2 + ${b * b})`] };
});
const other = family('build', (r) => [r.int(-5, 5), r.int(1, 5)], (a, b) => ({
  q: t`One zero of $x^2 + bx + c$, with real $b$ and $c$, is $${z(a, b)}$. Find $(b, c)$.`, a: tup(-2 * a, a * a + b * b), h: ['Name the other zero.', t`It is $${z(a, -b)}$. Use the sum and the product.`], s: [[t`\text{sum} = ${2 * a}, \; \text{product} = ${a * a + b * b}`, 'The imaginary parts cancel in the sum.'], [t`b = ${-2 * a}, \; c = ${a * a + b * b}`, 'The coefficient $b$ is minus the sum.']], check: () => (2 * a) ** 2 - 4 * (a * a + b * b) === -4 * b * b,
}));
const countZ = family('count', (r) => [r.int(3, 9), r.int(1, 4)], (n, k) => {
  const deg = Math.max(n, 2 * k), real = deg - 2 * k;
  return { q: t`A polynomial of degree ${deg} with real coefficients has exactly ${2 * k} zeros that are not real, counted with multiplicity. How many real zeros does it have, counted with multiplicity?`, a: num(real), h: ['How many zeros are there in total?', t`Exactly ${deg}.`], s: [[t`${deg} - ${2 * k} = ${real}`, 'The fundamental theorem of algebra fixes the total.']], check: ['same', `${deg} - 2*${k}`] };
});
const pairProof = one('count', {
  q: t`Which of these is impossible for a polynomial of degree 3 with real coefficients?`, a: pick(t`Its zeros are $1$, $i$ and $2i$`, t`Its zeros are $2$, $i$ and $-i$`, 'It has only one real zero', 'It has one real zero of multiplicity 3'), h: ['What must come with every zero that is not real?', t`If $i$ is a zero, so is $-i$.`], s: [[t`i \Rightarrow -i, \quad 2i \Rightarrow -2i`, 'With $1$ that makes five zeros, too many for degree 3.']],
});

// -------------------------------------------------------- rational functions

const wall = family('walls', (r): [number, number, number] => { for (;;) { const a = nz(r, -6, 6), b = nz(r, -6, 6), c = nz(r, -6, 6); if (a !== b && b !== c && a !== c) return [a, b, c]; } }, (z0, p, h) => ({
  q: t`Find the vertical asymptote of $f(x) = \frac{${P(mul([1, -z0], [1, -h]))}}{${P(mul([1, -p], [1, -h]))}}$. Answer as $x = \ldots$`, a: num(p), h: ['Factor the top and the bottom.', t`Both contain the factor $${R(h)}$.`], s: [[t`\frac{${R(z0)}@c{${R(h)}}}{${R(p)}@c{${R(h)}}}`, 'Factor and cancel.'], [t`x = ${p}`, t`Only this factor stays below. At $x = ${h}$ there is a hole.`]], check: () => at(mul([1, -p], [1, -h]), p) === 0 && at(mul([1, -z0], [1, -h]), p) !== 0,
}));
const holeAt = family('hole', (r): [number, number, number] => { for (;;) { const a = nz(r, -5, 5), b = nz(r, -5, 5), c = nz(r, -5, 5); if (a !== b && b !== c && a !== c) return [a, b, c]; } }, (z0, p, h) => ({
  q: t`Find the coordinates of the hole in the graph of $f(x) = \frac{${P(mul([1, -z0], [1, -h]))}}{${P(mul([1, -p], [1, -h]))}}$.`, a: tup(h, fr(h - z0, h - p)), h: ['Find the factor that cancels.', t`It is $${R(h)}$. Then use the simplified formula.`], s: [[t`f(x) = \frac{x ${sg(-z0)}}{x ${sg(-p)}}, \; x \ne ${h}`, 'After cancelling.'], [t`\frac{${h - z0}}{${h - p}} = ${tx(fr(h - z0, h - p))}`, t`Put $x = ${h}$ into the simplified form.`]], check: () => Math.abs((h + 1e-7 - z0) / (h + 1e-7 - p) - (h - z0) / (h - p)) < 1e-4,
}));
const horizontal = family('far', (r) => [r.int(1, 9), nz(r, -9, 9), r.int(1, 6), nz(r, -9, 9), r.int(0, 2)], (a, m, b, n, k) => ({
  q: t`Find the horizontal asymptote $y = c$ of $f(x) = \frac{${k ? P([a, m, 1]) : P([a, m])}}{${P([b, 0, n])}}$. What is $c$?`, a: num(k ? fr(a, b) : 0), h: ['Compare the degrees.', k ? 'Both are 2, so compare the leading coefficients.' : 'The degree below is larger.'], s: [[k ? t`c = ${tx(fr(a, b))}` : 'c = 0', k ? 'Far out, only the leading terms count.' : 'The denominator grows faster, so the values shrink to 0.']], check: () => Math.abs((k ? a * 1e12 + m * 1e6 + 1 : a * 1e6 + m) / (b * 1e12 + n) - (k ? a / b : 0)) < 1e-4,
}));
const slant = family('far', (r) => [r.int(1, 3), nz(r, -5, 5), nz(r, -4, 4), nz(r, -9, 9)], (a, m, c, rem) => {
  const f = mul([a, m], [1, -c]); f[2]! += rem;
  return { q: t`Find the slant asymptote of $f(x) = \frac{${P(f)}}{${P([1, -c])}}$. Write it as an expression in $x$.`, a: ex(poly([a, m])), h: ['Divide the top by the bottom.', t`Synthetic division with ${c}.`], s: [[t`f(x) = ${P([a, m])} ${rem < 0 ? '-' : '+'} \frac{${Math.abs(rem)}}{x ${sg(-c)}}`, 'Quotient and remainder.'], [t`y = ${P([a, m])}`, 'The remainder part goes to 0 far out.']], check: ['same', `(${poly(f)} - (${rem}))/(${lin(1, -c)})`] };
});
const buildR = family('build', (r): [number, number, number] => { const [zz, p] = two(r, -6, 6); return [zz, p, nz(r, -4, 5)]; }, (zz, p, k) => ({
  q: t`Find $f(x) = \frac{ax + b}{x + c}$ with zero ${zz}, vertical asymptote $x = ${p}$ and horizontal asymptote $y = ${k}$.`, a: ex(`${k}(x - (${zz}))/(x - (${p}))`), h: ['Place the factors for the zero and the wall.', t`Start with $\frac{x ${sg(-zz)}}{x ${sg(-p)}}$. What is still wrong?`], s: [[t`\frac{x ${sg(-zz)}}{x ${sg(-p)}}`, 'Zero and wall are right. The far value is 1.'], [t`f(x) = \frac{${co(k)}(x ${sg(-zz)})}{x ${sg(-p)}}`, t`Multiply by ${k} to move the far value.`]], check: ['same', `(${poly([k, -k * zz])})/(${poly([1, -p])})`],
}));
const crossIdea = one('far', {
  q: t`The graph of $f(x) = \frac{x^2 - 1}{x^2 + 1}$ has horizontal asymptote $y = 1$. Does it ever cross this line?`, a: pick(t`No, because $f(x) = 1$ would mean $-1 = 1$`, 'No, because a graph can never cross a horizontal asymptote', t`Yes, at $x = 0$`, t`Yes, at $x = \pm 1$`), h: ['Set $f(x) = 1$ and see what happens.', t`$x^2 - 1 = x^2 + 1$.`], s: [[t`x^2 - 1 = x^2 + 1 \Rightarrow -1 = 1`, 'No solution, so this graph does not cross. The second option gives a false reason: other graphs do cross their horizontal asymptote.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'quadratic-functions': { families: { vertex, vform, extreme, fence, ball: throwBall, through }, tiers: [
    [vertex(1, 3, -2), vertex(-1, 2, 5), extreme(2, 1, 3), throwBall(2, 0)],
    [vform(2, -3, 1), extreme(-3, 2, 7), fence(40), through(2, 1, -3, 2), throwBall(3, 5), vform(-1, 4, 6)],
    [through(-2, -3, 4, -1), fence(100), vertexIdea]] },
  'end-behavior': { families: { ends, degree, total, build: buildP, inequality, inequality2 }, tiers: [
    [ends(4, 1, -3, 2), ends(3, -2, 5, 1), degree(2, -1, 1, 2), total(1, -2, 2, 3, 2)],
    [degree(-3, 1, 2, 1), degree(4, -2, 3, 1), inequality(-2, 1, 3), buildP(1, -2, 2), ends(5, 3, -8, -4), inequality(-4, -1, 2)],
    [buildP(-2, 3, -1), inequality2(-1, 2), oddDegree]] },
  division: { families: { quotient, remainder, unknown, long: longDiv }, tiers: [
    [remainder(1, 2, -1, 3, 1), quotient(1, 2, -1, 2, 3), remainder(1, 0, -4, 1, 2), quotient(1, 0, 3, -1, 5)],
    [quotient(2, -3, 1, -2, -4), remainder(2, -1, 3, -5, -2), unknown(2, -1, -3), longDiv(1, 2, 1, 1, 3, -2), unknown(-1, 4, 2), quotient(3, 1, -2, 3, 7)],
    [longDiv(2, -3, -1, 3, 4, 1), unknown(3, -2, -4), remainderProof]] },
  'rational-zeros': { families: { count, solve: solve3, half: solveHalf, factor: factorAll }, tiers: [
    [count(1, 6, -7), solve3(-2, 1, 3), count(1, 5, 2), factorAll(1, -2)],
    [count(2, 3, -5), solve3(-3, -1, 2), solveHalf(1, 2, -1, 2), factorAll(-2, 3), solve3(-4, 1, 2), solveHalf(-3, 2, 1, 3)],
    [solveHalf(2, 3, -2, 1), factorAll(3, -1), irrational]] },
  'complex-zeros': { families: { find: quadZ, cubic: cubicZ, build: buildZ, other, count: countZ }, tiers: [
    [quadZ(0, 3), quadZ(1, 2), countZ(5, 1), other(2, 1)],
    [cubicZ(2, 0, 1), quadZ(-3, 4), buildZ(0, 2, 1), cubicZ(-1, 1, 2), countZ(7, 2), other(-1, 3)],
    [buildZ(2, 1, -3), cubicZ(3, -2, 1), pairProof]] },
  'rational-functions': { families: { wall, hole: holeAt, horizontal, slant, build: buildR }, tiers: [
    [wall(3, 1, -2), horizontal(3, 1, 4, -5, 1), horizontal(5, 2, 1, 3, 0), wall(-1, 4, 2)],
    [holeAt(3, 1, -2), slant(1, 2, 1, 4), buildR(2, -1, 3), horizontal(6, -5, 2, 7, 2), slant(2, -3, -2, 5), holeAt(-4, 2, 1)],
    [buildR(-3, 5, -2), slant(3, 1, 2, -7), crossIdea]] },
};
