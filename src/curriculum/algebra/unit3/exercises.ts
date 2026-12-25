import { bank, cases, co, ex, family, fr, iv, num, nz, one, pick, poly, proof, root, sg, t, tup, two, tx, type ExerciseSet } from '../../authoring';

const P = (c: readonly number[], v = 'x') => tx(poly(c, v));
const b = (n: number) => (n < 0 ? `(${n})` : `${n}`);

// -------------------------------------------------------------------- functions

const evaluate = family('evaluate', (r) => [nz(r, -3, 4), nz(r, -6, 6), r.int(-8, 8), nz(r, -4, 4)], (a, m, c, k) => ({
  q: t`Let $f(x) = ${P([a, m, c])}$. Find $f(${k})$.`, a: num(a * k * k + m * k + c), h: ['Replace every $x$ by the input, in brackets.', t`Start with $(${k})^2 = ${k * k}$.`],
  s: [[t`f(${k}) = ${co(a)}(${k})^2 ${sg(m)}(${k})${c ? ` ${sg(c)}` : ''}`, 'Substitute with brackets.'], [t`= ${a * k * k} ${sg(m * k)}${c ? ` ${sg(c)}` : ''} = ${a * k * k + m * k + c}`, 'Square first, then multiply, then add.']], check: ['same', `${a}*(${k})^2 + (${m})*(${k}) + (${c})`],
}));
const shifted = family('expression', (r) => [r.int(1, 3), nz(r, -6, 6), r.int(-5, 5), nz(r, -4, 4)], (a, m, c, k) => ({
  q: t`Let $f(x) = ${P([a, m, c])}$. Write $f(x ${sg(k)})$ as an expanded polynomial.`, a: ex(poly([a, 2 * a * k + m, a * k * k + m * k + c]), { form: 'expanded' }), h: [t`The input is all of $x ${sg(k)}$.`, t`$(x ${sg(k)})^2 = ${P([1, 2 * k, k * k])}$.`],
  s: [[t`${co(a)}(x ${sg(k)})^2 ${sg(m)}(x ${sg(k)})${c ? ` ${sg(c)}` : ''}`, 'Put the whole input into each place where $x$ stood.'], [P([a, 2 * a * k + m, a * k * k + m * k + c]), 'Expand and combine.']], check: ['same', `${a}*(x + (${k}))^2 + (${m})*(x + (${k})) + (${c})`],
}));
const solveFor = family('solve', (r): [number, number, number] => { const [p, q] = two(r, -6, 6); return [p, q, nz(r, -9, 9)]; }, (p, q, c) => ({
  q: t`Let $f(x) = ${P([1, -p - q, p * q + c])}$. Find every $x$ with $f(x) = ${c}$.`, a: { kind: 'solution-set', canonical: [`${p}`, `${q}`] }, h: ['Now the output is known and the input is not.', t`Set the formula equal to $${c}$ and bring everything to one side.`],
  s: [[t`${P([1, -p - q, p * q])} = 0`, t`Subtract $${c}$ from both sides.`], [t`${root(p)}${root(q)} = 0`, 'Factor.'], [t`x = ${p} \text{ or } x = ${q}`, 'Two inputs may share an output.']], check: ['zeros', poly([1, -p - q, p * q])],
}));
const RELATIONS: [string, boolean, string][] = [
  ['x^2 + y^2 = 9', false, t`At $x = 0$ both $y = 3$ and $y = -3$ work.`], ['y = x^2 - 4', true, 'The formula gives one value for each input.'], ['y^2 = x + 1', false, t`At $x = 3$ both $y = 2$ and $y = -2$ work.`],
  ['x + 3y = 6', true, t`Solving gives one value: $y = 2 - \frac{x}{3}$.`], ['|y| = x', false, t`At $x = 1$ both $y = 1$ and $y = -1$ work.`], ['y^3 = x', true, 'Every real number has exactly one real cube root.'], ['x = 4', false, 'One input has every number as an output.'], ['y = 4', true, 'Every input gives the same single output, 4.'],
  ['xy = 1', true, t`For $x \ne 0$, $y = \frac{1}{x}$ is one value. The input 0 has none, which is allowed.`],
];
const recognize = bank('recognize', RELATIONS.map(([eq, yes, why]) => ({
  q: t`Does $${eq}$ define $y$ as a function of $x$?`, a: pick(yes ? 'Yes, each input has at most one output' : 'No, some input has more than one output', yes ? 'No, some input has more than one output' : 'Yes, each input has at most one output', 'Only if the graph is a line'), h: ['Imagine a vertical line that scans the graph.', 'Pick one $x$ and count how many $y$ values work.'], s: [[eq, why]],
})));
const functionIdea = one('recognize', {
  q: 'A graph contains the points $(2, 5)$ and $(2, 7)$, and also $(1, 4)$ and $(3, 4)$. Which statement is right?', a: pick(t`It is not a function, because the input 2 has two outputs`, 'It is not a function, because the output 4 occurs twice', 'It is a function, because every point has an input', 'Two pairs of points are never enough to decide'),
  h: ['Which kind of repetition is forbidden?', 'Compare the pairs: which one shares an input?'], s: [[t`2 \mapsto 5, \quad 2 \mapsto 7`, 'One input with two outputs breaks the definition.'], [t`1 \mapsto 4, \quad 3 \mapsto 4`, 'Two inputs with the same output are fine. That happens for $x^2$ too.']],
});

// --------------------------------------------------------------- domain, range

const rootDomain = family('root', (r) => [nz(r, -5, 5), nz(r, -6, 6)], (a, k) => ({
  q: t`Find the domain of $f(x) = \sqrt{${P([a, -a * k])}}$.`, a: iv(a > 0 ? `[${k}, inf)` : `(-inf, ${k}]`), h: ['What may stand under a square root?', t`Solve $${P([a, -a * k])} \ge 0$.`],
  s: [[t`${P([a, -a * k])} \ge 0`, 'The radicand must not be negative.'], [t`${co(a)}x \ge ${a * k}`, 'Move the constant.'], [t`x ${a > 0 ? t`\ge` : t`@s{\le}`} ${k}`, a > 0 ? 'Divide by a positive number.' : 'Dividing by a negative number turns the sign around.']], check: ['where', (x) => a * (x - k) >= -1e-9],
}));
const twoHoles = family('quotient', (r) => { const [p, q] = two(r, -6, 6); return [Math.min(p, q), Math.max(p, q), r.int(1, 9)] as [number, number, number]; }, (p, q, c) => ({
  q: t`Find the domain of $f(x) = \frac{x ${sg(c)}}{${P([1, -p - q, p * q])}}$.`, a: iv(`(-inf, ${p}) U (${p}, ${q}) U (${q}, inf)`), h: ['Where is the denominator zero?', t`Factor it: $${root(p)}${root(q)}$.`],
  s: [[t`${root(p)}${root(q)} = 0 \text{ at } ${p}, ${q}`, 'Remove exactly these inputs.'], [t`(-\infty, ${p}) \cup (${p}, ${q}) \cup (${q}, \infty)`, 'Everything else is allowed.']], check: ['where', (x) => Math.abs((x - p) * (x - q)) > 1e-9],
}));
const rootBelow = family('quotient', (r) => [nz(r, -7, 7), r.int(1, 9)], (k, c) => ({
  q: t`Find the domain of $f(x) = \frac{${c}}{\sqrt{x ${sg(-k)}}}$.`, a: iv(`(${k}, inf)`), h: ['Two rules apply at once.', t`You need $x ${sg(-k)} > 0$, without equality.`], s: [[t`x ${sg(-k)} \ge 0 \text{ and } x ${sg(-k)} \ne 0`, 'The root and the denominator each have a condition.'], [t`x > ${k}`, 'Together they give a strict inequality.']], check: ['where', (x) => x - k > 1e-9],
}));
const both = family('quotient', (r): [number, number] => { const h = r.int(-6, 3); return [h, h + r.int(1, 6)]; }, (h, q) => ({
  q: t`Find the domain of $f(x) = \frac{\sqrt{x ${h ? sg(-h) : ''}}}{x ${q ? sg(-q) : ''}}$.`, a: iv(`[${h}, ${q}) U (${q}, inf)`), h: ['List the conditions one by one, then combine them.', t`The root needs $x \ge ${h}$. The denominator needs $x \ne ${q}$.`], s: [[t`x \ge ${h} \text{ and } x \ne ${q}`, 'Both conditions must hold.'], [t`[${h}, ${q}) \cup (${q}, \infty)`, t`Cut the number ${q} out of the ray.`]], check: ['where', (x) => x >= h - 1e-9 && Math.abs(x - q) > 1e-9],
}));
const range = family('range', (r) => [nz(r, -3, 3), r.int(-5, 5), r.int(-7, 7)], (a, h, k) => ({
  q: t`Find the range of $f(x) = ${co(a)}${h ? `(x ${sg(-h)})` : 'x'}^2${k ? ` ${sg(k)}` : ''}$.`, a: iv(a > 0 ? `[${k}, inf)` : `(-inf, ${k}]`), h: ['A square is never negative. What does that say about the output?', t`The square is smallest, namely 0, at $x = ${h}$.`], s: [[t`${h ? `(x ${sg(-h)})` : 'x'}^2 \ge 0`, 'And it takes every nonnegative value.'], [t`${a > 0 ? t`f(x) \ge` : t`f(x) \le`} ${k}`, a > 0 ? 'The parabola opens upward from its vertex.' : 'The negative factor turns the parabola downward.']], check: ['where', (y) => (y - k) / a >= -1e-9],
}));
const rangeRoot = family('range', (r) => [r.pick([1, -1]), r.int(-6, 6), r.int(-6, 6)], (s, h, k) => ({
  q: t`Find the range of $f(x) = ${k} ${s > 0 ? '+' : '-'} \sqrt{x${h ? ` ${sg(-h)}` : ''}}$.`, a: iv(s > 0 ? `[${k}, inf)` : `(-inf, ${k}]`), h: ['Which values can the root itself take?', 'The root gives every number from 0 up.'], s: [[t`\sqrt{x${h ? ` ${sg(-h)}` : ''}} \ge 0`, 'All nonnegative values occur.'], [t`f(x) ${s > 0 ? t`\ge` : t`\le`} ${k}`, s > 0 ? 'Adding shifts the range.' : 'Subtracting the root turns the range around.']], check: ['where', (y) => s * (y - k) >= -1e-9],
}));
const domainIdea = one('quotient', {
  q: t`Are $f(x) = \frac{x^2 - 1}{x - 1}$ and $g(x) = x + 1$ the same function?`, a: pick(t`No: $f$ is not defined at 1, while $g(1) = 2$`, 'Yes: the first one simplifies to the second', t`No: they differ for every $x$`, t`Yes, because $\frac{0}{0} = 2$ here`),
  h: ['A function is a rule together with a domain.', t`Compare the two at $x = 1$.`], s: [[t`f(x) = \frac{@c{(x - 1)}(x + 1)}{@c{x - 1}} = x + 1, \; x \ne 1`, 'Equal wherever both exist.'], [t`D_f \ne D_g`, 'Different domains make different functions. The graph of $f$ has a hole at $(1, 2)$.']],
});

// ------------------------------------------------------------------- piecewise

const PW = (l: string, r: string, c: number) => cases([l, `x < ${c}`], [r, t`x \ge ${c}`]);
const pieceEval = family('evaluate', (r) => [nz(r, -3, 3), r.int(-5, 5), nz(r, -4, 4), r.int(-5, 5), r.int(-2, 3), r.int(-4, 4)], (a, m, p, q, c, d) => {
  const k = c + d, left = k < c, y = left ? a * k * k + m : p * k + q;
  return { q: t`Let $f(x) = ${PW(P([a, 0, m]), P([p, q]), c)}$. Find $f(${k})$.`, a: num(y), h: ['Which condition does the input satisfy?', t`Is $${k} < ${c}$?`], s: [[t`${k} ${left ? '<' : t`\ge`} ${c}`, `Use the ${left ? 'first' : 'second'} rule only.`], [left ? t`${co(a)}(${k})^2${m ? ` ${sg(m)}` : ''} = ${y}` : t`${co(p)}(${k})${q ? ` ${sg(q)}` : ''} = ${y}`, 'Substitute.']], check: ['same', left ? `${a}*(${k})^2 + (${m})` : `${p}*(${k}) + (${q})`] };
});
const join = family('join', (r) => [r.int(1, 3), nz(r, -5, 5), nz(r, -4, 4), nz(r, -3, 3)], (a, m, p, c) => {
  const k = a * c * c + m - p * c;
  return { q: t`Find $k$ so that the pieces of $f(x) = ${PW(P([a, 0, m]), t`${co(p)}x + k`, c)}$ meet without a jump.`, a: num(k), h: ['Both rules must give the same value at the border.', t`Put $x = ${c}$ into both rules.`], s: [[t`${co(a)}(${c})^2 ${sg(m)} = ${co(p)}(${c}) + k`, t`Left and right values at $x = ${c}$.`], [t`${a * c * c + m} = ${p * c} + k \Rightarrow k = ${k}`, 'Solve for $k$.']], check: () => a * c * c + m === p * c + k };
});
const jump = family('join', (r) => [nz(r, -3, 3), r.int(-5, 5), nz(r, -3, 3), r.int(-5, 5), r.int(-3, 3)], (a, m, p, q, c) => ({
  q: t`How large is the jump of $f(x) = ${PW(P([a, m]), P([p, q]), c)}$ at $x = ${c}$? Give right value minus left value.`, a: num(p * c + q - a * c - m), h: ['Compute what each rule gives at the border.', t`Left rule: $${a * c + m}$.`], s: [[t`\text{left: } ${a * c + m}, \quad \text{right: } ${p * c + q}`, t`Put $x = ${c}$ into both rules.`], [t`${p * c + q} ${sg(-a * c - m)} = ${p * c + q - a * c - m}`, p * c + q === a * c + m ? 'The pieces meet, so there is no jump.' : 'This is the height of the gap.']], check: ['same', `(${p}*(${c}) + (${q})) - (${a}*(${c}) + (${m}))`],
}));
const cost = family('model', (r) => [r.int(2, 6) * 10, r.int(2, 5), r.int(1, 4), r.int(5, 40)], (n, p, d, over) => {
  const rate = p + d, x = n + over;
  return { q: t`Water costs ${p} dollars per unit for the first ${n} units and ${rate} dollars for each unit after that. What do ${x} units cost, in dollars?`, a: num(p * n + rate * over), h: ['Only the units above the limit cost more.', t`Split ${x} into ${n} and ${over}.`], s: [[t`${p} \cdot ${n} = ${p * n}`, 'The first part, at the low price.'], [t`${p * n} + ${rate} \cdot ${over} = ${p * n + rate * over}`, 'Add the part above the limit.']], check: ['same', `${rate}*${x} - ${d * n}`] };
});
const absPiece = family('absolute', (r) => [r.int(1, 4), nz(r, -5, 5)], (a, k) => ({
  q: t`Write $|${P([a, -a * k])}|$ without absolute value bars for $x < ${k}$.`, a: ex(poly([-a, a * k])), h: ['What sign does the inside have there?', t`For $x < ${k}$ the inside is negative.`], s: [[t`${P([a, -a * k])} < 0 \text{ for } x < ${k}`, t`Test one number, such as ${k - 1}.`], [t`-(${P([a, -a * k])}) = ${P([-a, a * k])}`, 'A negative inside changes its sign.']], check: ['same', `-(${poly([a, -a * k])})`],
}));
const absGraph = one('absolute', {
  q: t`Which rule equals $f(x) = |x - 2| + |x + 1|$ for $-1 \le x \le 2$?`, a: pick('$3$', '$2x - 1$', '$1 - 2x$', '$2x + 3$'), h: ['Find the sign of each inside on this interval.', t`There, $x - 2 \le 0$ and $x + 1 \ge 0$.`], s: [[t`|x - 2| = 2 - x, \quad |x + 1| = x + 1`, 'Open each bar according to its sign.'], [t`(2 @c{- x}) + (@c{x} + 1) = 3`, 'The sum of the distances to $-1$ and to 2 is constant between them.']],
});

// -------------------------------------------------------------- rate of change

const average = family('average', (r): [number, number, number, number, number] => { const [p, q] = two(r, -4, 5); return [nz(r, -3, 3), r.int(-5, 5), r.int(-6, 6), Math.min(p, q), Math.max(p, q)]; }, (a, m, c, p, q) => {
  const f = (x: number) => a * x * x + m * x + c;
  return { q: t`Find the average rate of change of $f(x) = ${P([a, m, c])}$ from $x = ${p}$ to $x = ${q}$.`, a: num((f(q) - f(p)) / (q - p)), h: ['It is the slope of a line through two points of the graph.', t`$f(${p}) = ${f(p)}$ and $f(${q}) = ${f(q)}$.`], s: [[t`\frac{f(${q}) - f(${p})}{${q} - ${b(p)}} = \frac{${f(q)} - ${b(f(p))}}{${q - p}}`, 'Change in output over change in input.'], [t`= ${(f(q) - f(p)) / (q - p)}`, 'Simplify.']], check: ['same', `${a}*(${p} + ${q}) + (${m})`] };
});
const quotient = family('quotient', (r) => [nz(r, -4, 4), nz(r, -6, 6), r.int(-8, 8)], (a, m, c) => ({
  q: t`Simplify $\frac{f(x + h) - f(x)}{h}$ for $f(x) = ${P([a, m, c])}$.`, a: ex(`${2 * a}x + (${a})h + (${m})`, { variables: ['x', 'h'] }), h: ['Expand $f(x + h)$ first. The terms without $h$ must cancel.', t`$${co(a)}(x + h)^2 = ${co(a)}x^2 ${sg(2 * a)}xh ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}h^2$.`],
  s: [[t`\frac{${2 * a}xh ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}h^2 ${m < 0 ? '-' : '+'} ${co(Math.abs(m))}h}{h}`, 'Everything without $h$ cancels.'], [t`${2 * a}x ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}h ${sg(m)}`, 'Divide each term by $h$.']], check: ['same', `(${a}*(x + h)^2 + (${m})*(x + h) - (${a})*x^2 - (${m})*x)/h`],
}));
const quotientR = family('quotient', (r) => [r.int(1, 9)], (c) => ({
  q: t`Simplify $\frac{f(x + h) - f(x)}{h}$ for $f(x) = \frac{${c}}{x}$.`, a: ex(`-${c}/(x(x + h))`, { variables: ['x', 'h'] }), h: ['Combine the two fractions on top first.', t`The common denominator is $x(x + h)$.`], s: [[t`\frac{1}{h} \cdot \frac{${co(c)}x - ${co(c)}(x + h)}{x(x + h)}`, 'Subtract the fractions.'], [t`\frac{1}{@c{h}} \cdot \frac{-${co(c)}@c{h}}{x(x + h)} = -\frac{${c}}{x(x + h)}`, 'Now $h$ cancels.']], check: ['same', `(${c}/(x + h) - ${c}/x)/h`],
}));
const increasing = family('monotone', (r) => [nz(r, -3, 3), r.int(-6, 6), r.int(-9, 9)], (a, h, k) => ({
  q: t`On which interval is $f(x) = ${P([a, -2 * a * h, a * h * h + k])}$ increasing? Use an open interval.`, a: iv(a > 0 ? `(${h}, inf)` : `(-inf, ${h})`), h: ['Find the vertex, then ask on which side the parabola climbs.', t`The vertex is at $x = -\frac{b}{2a} = ${h}$.`], s: [[t`x = -\frac{b}{2a} = ${h}`, 'The turning point.'], [a > 0 ? t`x > ${h}` : t`x < ${h}`, a > 0 ? 'It opens upward, so it climbs to the right of the vertex.' : 'It opens downward, so it climbs until the vertex.']], check: ['where', (x) => 2 * a * (x - h) > 1e-9],
}));
const trip = family('model', (r) => [r.int(1, 4), r.int(2, 4), r.int(4, 9) * 10], (t1, t2, v) => {
  const w = v + 10 * t2, d = v * t1 + w * t2;
  return { q: t`A car drives ${t1} h at ${v} km/h and then ${t2} h at ${w} km/h. What is its average speed for the whole trip, in km/h?`, a: num(fr(d, t1 + t2)), h: ['Average speed is total distance over total time.', t`The distances are ${v * t1} km and ${w * t2} km.`], s: [[t`${v * t1} + ${w * t2} = ${d} \text{ km}`, 'Total distance.'], [t`\frac{${d}}{${t1 + t2}} = ${tx(fr(d, t1 + t2))}`, 'Divide by the total time.']], check: ['same', `(${v}*${t1} + ${w}*${t2})/(${t1} + ${t2})`] };
});
const secantIdea = one('monotone', {
  q: t`Prove that $f(x) = x^3$ is increasing on $(0, \infty)$. Put the steps in order.`,
  a: proof([t`Let $0 < a < b$.`, t`Then $b^3 - a^3 = (b - a)(b^2 + ab + a^2)$.`, t`Here $b - a > 0$, and $b^2 + ab + a^2 > 0$ as a sum of positive numbers.`, t`So $b^3 - a^3 > 0$, that is, $f(a) < f(b)$.`], [t`Test $a = 1$ and $b = 2$: $1 < 8$, so it holds in general.`, t`Then $b^3 - a^3 = (b - a)^3$.`]),
  h: ['Take two inputs with $a < b$ and compare the outputs.', t`Factor the difference of cubes $b^3 - a^3$.`], s: [[t`b^3 - a^3 = (b - a)(b^2 + ab + a^2) > 0`, 'Both factors are positive. One example would not be enough, because the claim is about all pairs.']],
});

// ----------------------------------------------------------------- composition

const compValue = family('evaluate', (r) => [nz(r, -3, 4), r.int(-5, 5), r.int(-5, 5), r.int(-3, 3)], (a, m, c, k) => {
  const g = a * k + m;
  return { q: t`Let $f(x) = x^2${c ? ` ${sg(c)}` : ''}$ and $g(x) = ${P([a, m])}$. Find $f(g(${k}))$.`, a: num(g * g + c), h: ['Work from the inside out.', t`$g(${k}) = ${g}$.`], s: [[t`g(${k}) = ${g}`, 'The inner function first.'], [t`f(${g}) = ${g * g + c}`, 'Its output is the input of $f$.']], check: ['same', `(${a}*(${k}) + (${m}))^2 + (${c})`] };
});
const compFormula = family('formula', (r) => [r.int(1, 3), nz(r, -5, 5), r.pick([2, 3, -2]), nz(r, -4, 4)], (a, m, p, q) => ({
  q: t`Let $f(x) = ${P([a, m, 0])}$ and $g(x) = ${P([p, q])}$. Write $f(g(x))$ as an expanded polynomial.`, a: ex(poly([a * p * p, 2 * a * p * q + m * p, a * q * q + m * q]), { form: 'expanded' }), h: ['Put all of $g(x)$ in place of each $x$ in $f$.', t`$${co(a)}(${P([p, q])})^2 ${sg(m)}(${P([p, q])})$.`], s: [[t`${co(a)}(${P([p, q])})^2 ${sg(m)}(${P([p, q])})`, 'Keep the brackets.'], [P([a * p * p, 2 * a * p * q + m * p, a * q * q + m * q]), 'Expand and combine.']], check: ['same', `${a}*(${poly([p, q])})^2 + (${m})*(${poly([p, q])})`],
}));
const compOther = family('formula', (r) => [nz(r, -4, 5), nz(r, -6, 6), nz(r, -6, 6)], (p, q, c) => ({
  q: t`Let $f(x) = \frac{1}{x ${sg(c)}}$ and $g(x) = ${P([p, q])}$. Find $g(f(x))$ as a single fraction.`, a: ex(`(${poly([q, p + q * c])})/(x + (${c}))`), h: ['This time $f$ acts first.', t`$g(f(x)) = ${co(p)}\left(\frac{1}{x ${sg(c)}}\right) ${sg(q)}$.`], s: [[t`\frac{${p}}{x ${sg(c)}} ${sg(q)}`, 'Substitute.'], [t`\frac{${P([q, p + q * c])}}{x ${sg(c)}}`, 'Bring both terms over the same denominator.']], check: ['same', `${p}/(x + (${c})) + (${q})`],
}));
const compDomain = family('domain', (r) => [r.int(-5, 5), r.int(1, 4)], (h, k) => ({
  q: t`Let $f(x) = \frac{1}{x ${sg(-k)}}$ and $g(x) = \sqrt{x${h ? ` ${sg(-h)}` : ''}}$. Find the domain of $f(g(x))$.`, a: iv(`[${h}, ${h + k * k}) U (${h + k * k}, inf)`), h: ['The input must pass $g$, and then $g(x)$ must pass $f$.', t`First $x \ge ${h}$. Then $\sqrt{x${h ? ` ${sg(-h)}` : ''}} \ne ${k}$.`], s: [[t`x \ge ${h}`, 'The first gate: the root must exist.'], [t`\sqrt{x${h ? ` ${sg(-h)}` : ''}} \ne ${k} \Rightarrow x \ne ${h + k * k}`, 'The second gate: no zero in the denominator.'], [t`[${h}, ${h + k * k}) \cup (${h + k * k}, \infty)`, 'Both conditions together.']], check: ['where', (x) => x >= h - 1e-9 && Math.abs(x - h - k * k) > 1e-9],
}));
const DEC: [string, string, string, string, string][] = [
  [t`\sqrt{x^2 + 1}`, t`\sqrt{x}`, 'x^2 + 1', t`x^2`, t`\sqrt{x} + 1`], [t`(3x - 5)^4`, 'x^4', '3x - 5', '3x - 5', 'x^4'], [t`\frac{1}{x^2 - 4}`, t`\frac{1}{x}`, 'x^2 - 4', 'x^2', t`\frac{1}{x - 4}`],
  [t`|2x + 7|`, '|x|', '2x + 7', '2x + 7', '|x|'], [t`\sqrt{x} + 3`, 'x + 3', t`\sqrt{x}`, t`\sqrt{x}`, 'x + 3'], [t`(x + 1)^2 + 5`, 'x^2 + 5', 'x + 1', 'x^2', 'x + 6'],
];
const decompose = bank('decompose', DEC.map(([h, f, g, f2, g2]) => ({
  q: t`Which choice gives $f(g(x)) = ${h}$?`, a: pick(t`$f(x) = ${f}, \; g(x) = ${g}$`, t`$f(x) = ${f2}, \; g(x) = ${g2}$`, t`$f(x) = ${f}, \; g(x) = ${f}$`), h: ['Which operation happens first when you compute a value?', 'That first part is $g$. The last operation is $f$.'], s: [[t`g(x) = ${g}`, 'The inner part, computed first.'], [t`f(g(x)) = ${h}`, 'Then $f$ finishes. The other order gives a different result.']],
})));
const compIdea = one('domain', {
  q: t`Suppose $f$ and $g$ are both increasing on $\mathbb{R}$. What can you say about $f \circ g$?`, a: pick('It is increasing', 'It is decreasing', 'It may increase in some places and decrease in others', 'It is increasing only if $f = g$'),
  h: ['Start with two inputs $a < b$ and follow them through $g$.', t`Since $g$ is increasing, $g(a) < g(b)$.`], s: [[t`a < b \Rightarrow g(a) < g(b)`, '$g$ keeps the order.'], [t`g(a) < g(b) \Rightarrow f(g(a)) < f(g(b))`, '$f$ keeps the order as well, so the composition is increasing.']],
});

// ------------------------------------------------------------- transformations

const PARENTS: [string, (u: string) => string, string][] = [['x^2', (u) => `(${u})^2`, 'x^2'], [t`\sqrt{x}`, (u) => `sqrt(${u})`, 'sqrt(x)'], ['|x|', (u) => `abs(${u})`, 'abs(x)'], ['x^3', (u) => `(${u})^3`, 'x^3']];
const write = family('write', (r) => [r.int(0, 3), nz(r, -6, 6), nz(r, -6, 6), r.int(0, 1)], (i, h, k, flip) => {
  const [name, f] = PARENTS[i]!, s = `${flip ? '-' : ''}${f(`x - (${h})`)} + (${k})`, shown = `${flip ? '-' : ''}${tx(f(`x ${sg(-h)}`))} ${sg(k)}`;
  return { q: t`The graph of $y = ${name}$ is ${flip ? 'reflected in the horizontal axis, then ' : ''}shifted ${Math.abs(h)} ${h > 0 ? 'right' : 'left'} and ${Math.abs(k)} ${k > 0 ? 'up' : 'down'}. Write the new formula for $y$.`, a: ex(s), h: ['Horizontal shifts go inside, vertical ones outside.', t`Replace $x$ by $x ${sg(-h)}$.`], s: [[t`y = ${flip ? '-' : ''}${tx(f(`x ${sg(-h)}`))}`, `Shift ${h > 0 ? 'right: subtract inside' : 'left: add inside'}${flip ? ', with a minus sign in front for the reflection' : ''}.`], [t`y = ${shown}`, `Shift ${k > 0 ? 'up' : 'down'} outside.`]], check: ['same', `${flip ? '-' : ''}${f(`x ${sg(-h)}`)} ${sg(k)}`] };
});
const track = family('track', (r) => [r.int(-6, 6), r.int(-6, 6), r.pick([-3, -2, 2, 3]), nz(r, -5, 5), nz(r, -5, 5)], (x, y, a, h, k) => ({
  q: t`The point $(${x}, ${y})$ is on the graph of $f$. Which point must be on the graph of $y = ${a}f(x ${sg(-h)}) ${sg(k)}$?`, a: tup(x + h, a * y + k), h: ['Choose the new $x$ so that $f$ receives the old input.', t`Solve $x ${sg(-h)} = ${x}$.`], s: [[t`x ${sg(-h)} = ${x} \Rightarrow x = ${x + h}`, 'Now $f$ gets the input it had before.'], [t`y = ${a} \cdot ${b(y)} ${sg(k)} = ${a * y + k}`, 'Outside: multiply, then add.']], check: () => x + h - h === x,
}));
const inside = family('track', (r) => [r.int(-4, 4), r.int(-6, 6), r.pick([2, 3, 4, -2]), nz(r, -3, 3)], (x, y, m, h) => ({
  q: t`The point $(${x * Math.abs(m)}, ${y})$ is on the graph of $f$. Which point must be on the graph of $y = f(${P([m, -m * h])})$?`, a: tup(x * Math.sign(m) + h, y), h: ['The inside must equal the old input.', t`Solve $${P([m, -m * h])} = ${x * Math.abs(m)}$.`], s: [[t`${P([m, -m * h])} = ${x * Math.abs(m)} \Rightarrow x = ${x * Math.sign(m) + h}`, 'Solve for the new input.'], [t`(${x * Math.sign(m) + h}, ${y})`, 'Nothing changes outside, so the output stays.']], check: () => m * (x * Math.sign(m) + h) - m * h === x * Math.abs(m),
}));
const describe = family('describe', (r) => [r.int(1, 7), r.int(0, 3)], (n, k) => {
  const f = [t`f(x + ${n})`, t`f(x - ${n})`, t`f(x) + ${n}`, t`f(x) - ${n}`], d = [t`Shift ${n} to the left`, t`Shift ${n} to the right`, t`Shift ${n} up`, t`Shift ${n} down`];
  return { q: t`How do you get the graph of $y = ${f[k]!}$ from the graph of $y = f(x)$?`, a: pick(d[k]!, ...d.filter((_, i) => i !== k)), h: ['Is the change inside or outside the brackets?', k < 2 ? 'Inside changes act on the input, in the opposite direction.' : 'Outside changes act on the output directly.'], s: [[t`y = ${f[k]!}`, k < 2 ? t`The new graph reaches the value $f(0)$ at $x = ${k === 0 ? -n : n}$.` : 'Every output changes by the same amount.']] };
});
const SYM: [string, number, string][] = [['x^4 - 3x^2', 0, 'x^4 - 3x^2'], ['x^3 - 5x', 1, '-(x^3 - 5x)'], ['x^2 + x', 2, 'x^2 - x'], [t`\frac{x}{x^2 + 1}`, 1, t`-\frac{x}{x^2 + 1}`], ['|x| + 2', 0, '|x| + 2'], ['x^3 + 1', 2, '-x^3 + 1'], ['x|x|', 1, '-x|x|'], [t`\frac{1}{x^2}`, 0, t`\frac{1}{x^2}`]];
const symmetry = bank('symmetry', SYM.map(([f, k, g]) => ({
  q: t`Is $f(x) = ${f}$ even, odd or neither?`, a: pick(['Even', 'Odd', 'Neither'][k]!, ...['Even', 'Odd', 'Neither'].filter((_, i) => i !== k)), h: ['Compute $f(-x)$ and compare.', 'Even powers lose the minus sign. Odd powers keep it.'], s: [[t`f(-x) = ${g}`, [t`This is $f(x)$ again: symmetric in the vertical axis.`, t`This is $-f(x)$: symmetric about the origin.`, t`This is neither $f(x)$ nor $-f(x)$.`][k]!]],
})));
const oddIdea = one('symmetry', {
  q: t`Prove that an odd function with 0 in its domain passes through the origin. Put the steps in order.`, a: proof([t`Since $f$ is odd, $f(-x) = -f(x)$ for every $x$ in the domain.`, t`Put $x = 0$: $f(-0) = -f(0)$.`, t`Because $-0 = 0$, this says $f(0) = -f(0)$.`, t`So $2f(0) = 0$, and $f(0) = 0$.`], [t`Put $x = 1$: $f(-1) = -f(1)$, so $f(0) = 0$.`, t`Every odd function has the form $x^n$ with $n$ odd.`]),
  h: ['The rule holds for every $x$. Which $x$ is special?', t`Try $x = 0$.`], s: [[t`f(0) = -f(0) \Rightarrow 2f(0) = 0 \Rightarrow f(0) = 0`, 'Only zero equals its own opposite.']],
});

// -------------------------------------------------------------------- inverses

const invLinear = family('find', (r) => [r.pick([-5, -4, -3, -2, 2, 3, 4, 5]), nz(r, -9, 9)], (a, m) => ({
  q: t`Find $f^{-1}(x)$ for $f(x) = ${P([a, m])}$.`, a: ex(`(x - (${m}))/${b(a)}`), h: ['Undo the steps in reverse order.', t`$f$ multiplies by ${a}, then ${m > 0 ? 'adds' : 'subtracts'} ${Math.abs(m)}.`], s: [[t`x = ${P([a, m], 'y')}`, 'Swap $x$ and $y$.'], [t`y = \frac{x ${sg(-m)}}{${a}}`, 'Solve for $y$.']], check: () => { const f = (x: number) => a * x + m, g = (x: number) => (x - m) / a; return Math.abs(f(g(1.7)) - 1.7) < 1e-9; },
}));
const invRational = family('find', (r) => [r.int(1, 4), nz(r, -6, 6), nz(r, -5, 5)], (a, m, d) => {
  const bb = a * d === m ? m + 1 : m;
  return { q: t`Find $f^{-1}(x)$ for $f(x) = \frac{${P([a, bb])}}{x ${sg(d)}}$.`, a: ex(`(${bb} - (${d})x)/(x - ${a})`), h: ['Swap $x$ and $y$, then clear the fraction.', t`$x(y ${sg(d)}) = ${P([a, bb], 'y')}$.`], s: [[t`xy ${sg(d)}x = ${P([a, bb], 'y')}`, 'After swapping and clearing the fraction.'], [t`y(x - ${a}) = ${P([-d, bb])}`, 'Collect every term with $y$ on one side and factor.'], [t`y = \frac{${P([-d, bb])}}{x - ${a}}`, 'Divide.']], check: () => { const f = (x: number) => (a * x + bb) / (x + d), g = (x: number) => (bb - d * x) / (x - a); return Math.abs(f(g(10.3)) - 10.3) < 1e-6; } };
});
const invSquare = family('find', (r) => [r.int(-5, 5), nz(r, -7, 7)], (h, k) => ({
  q: t`Find $f^{-1}(x)$ for $f(x) = ${h ? `(x ${sg(-h)})` : 'x'}^2 ${sg(k)}$ with $x \ge ${h}$.`, a: ex(`${h} + sqrt(x - (${k}))`), h: ['Swap, isolate the square, take a root.', t`Which sign of the root matches $y \ge ${h}$?`], s: [[t`x ${sg(-k)} = ${h ? `(y ${sg(-h)})` : 'y'}^2`, 'Swap and isolate the square.'], [t`y = ${h ? `${h} + ` : ''}\sqrt{x ${sg(-k)}}`, t`Take the positive root, because the original inputs satisfy $x \ge ${h}$.`]], check: () => { const f = (x: number) => (x - h) ** 2 + k, g = (x: number) => h + Math.sqrt(x - k); return Math.abs(g(f(h + 2)) - h - 2) < 1e-9; },
}));
const invValue = family('evaluate', (r) => [r.int(1, 3), r.int(-6, 6), r.int(-2, 3)], (a, c, k) => {
  const y = k ** 3 + a * k + c;
  return { q: t`Let $f(x) = ${P([1, 0, a, c])}$, which is one-to-one. Find $f^{-1}(${y})$.`, a: num(k), h: ['You do not need a formula for the inverse.', t`Which input gives $${P([1, 0, a, c])} = ${y}$? Try small whole numbers.`], s: [[t`${P([1, 0, a, c])} = ${y}`, 'The inverse asks for the input.'], [t`f(${k}) = ${b(k)}^3 + ${co(a)}${a === 1 ? b(k) : `\\cdot ${b(k)}`}${c ? ` ${sg(c)}` : ''} = ${y}`, t`So $f^{-1}(${y}) = ${k}$.`]], check: ['zeros', `x^3 + ${a}x + (${c}) - (${y})`] };
});
const invDomain = family('domain', (r) => [r.int(-6, 6), r.int(-6, 6)], (h, k) => ({
  q: t`What is the domain of $f^{-1}$ if $f(x) = \sqrt{x${h ? ` ${sg(-h)}` : ''}}${k ? ` ${sg(k)}` : ''}$?`, a: iv(`[${k}, inf)`), h: ['The inverse accepts exactly what $f$ produces.', 'So find the range of $f$.'], s: [[t`R_f = [${k}, \infty)`, 'The root gives every number from 0 up, and the constant shifts it.'], [t`D_{f^{-1}} = [${k}, \infty)`, 'Inputs and outputs trade places.']], check: ['where', (y) => y >= k - 1e-9],
}));
const ONE: [string, boolean, string][] = [['x^3 + 2', true, 'It always climbs.'], ['x^2 - 4x', false, t`$f(0) = f(4) = 0$.`], [t`\frac{1}{x}`, true, t`$\frac{1}{a} = \frac{1}{b}$ forces $a = b$.`], ['|x - 3|', false, t`$f(2) = f(4) = 1$.`], ['5 - 2x', true, 'A line that is not level never repeats a value.'], ['x^3 - x', false, t`$f(0) = f(1) = 0$.`], [t`\sqrt{x + 1}`, true, 'It climbs on its whole domain.']];
const oneToOne = bank('oneone', ONE.map(([f, yes, why]) => ({
  q: t`Is $f(x) = ${f}$ one-to-one on its domain?`, a: pick(yes ? 'Yes, no output is repeated' : 'No, some output occurs twice', yes ? 'No, some output occurs twice' : 'Yes, no output is repeated', 'No, because it is not a line'), h: ['Imagine a horizontal line that scans the graph.', 'Look for two inputs with the same output.'], s: [[t`f(x) = ${f}`, why]],
})));
const invIdea = one('oneone', {
  q: t`Prove that $f(x) = 3x - 7$ is one-to-one. Put the steps in order.`, a: proof([t`Suppose $f(a) = f(b)$.`, t`Then $3a - 7 = 3b - 7$.`, t`Add 7 to both sides: $3a = 3b$.`, t`Divide by 3: $a = b$. So equal outputs come only from equal inputs.`], [t`Suppose $a = b$.`, t`Then $f(a) = f(b)$, so $f$ is one-to-one.`]),
  h: ['Start with equal outputs and show the inputs are equal.', t`Write out $f(a) = f(b)$.`], s: [[t`f(a) = f(b) \Rightarrow 3a - 7 = 3b - 7 \Rightarrow a = b`, 'Starting from $a = b$ would prove only that $f$ is a function.']],
});


export const exercises: Record<string, ExerciseSet> = {
  functions: { families: { evaluate, shifted, solve: solveFor, recognize }, tiers: [
    [evaluate(1, 2, -3, 2), evaluate(-2, 3, 1, -1), recognize(1), recognize(0)],
    [shifted(1, 2, 0, 1), solveFor(2, -3, 4), recognize(2), evaluate(3, -5, 2, -2), shifted(2, -3, 1, -2), recognize(5)],
    [shifted(3, -4, 5, 2), solveFor(-1, 6, -3), functionIdea]] },
  'domain-range': { families: { root: rootDomain, holes: twoHoles, rootBelow, both, range, rangeRoot }, tiers: [
    [rootDomain(2, 3), twoHoles(-2, 3, 1), range(1, 2, 3), rootBelow(4, 1)],
    [rootDomain(-3, 2), both(-1, 2), range(-2, 1, 5), rangeRoot(-1, 2, 4), twoHoles(1, 5, 7), rootBelow(-3, 2)],
    [both(-4, 0), rangeRoot(1, -5, -2), domainIdea]] },
  piecewise: { families: { evaluate: pieceEval, join, jump, cost, absolute: absPiece }, tiers: [
    [pieceEval(1, 0, 2, 1, 1, -3), pieceEval(1, 3, -1, 4, 0, 2), absPiece(1, 3), cost(20, 2, 1, 10)],
    [pieceEval(-1, 5, 3, -2, 2, 0), join(1, 1, 2, 2), jump(2, 1, -1, 4, 1), absPiece(3, -2), cost(30, 3, 2, 15), join(2, -3, -1, -1)],
    [join(3, -4, -2, 1), jump(-3, 2, 2, -5, -2), absGraph]] },
  'rate-of-change': { families: { average, quotient, reciprocal: quotientR, increasing, trip }, tiers: [
    [average(1, 0, 0, 1, 3), average(2, -1, 3, 0, 2), increasing(1, 2, -1), trip(2, 3, 50)],
    [quotient(1, 3, -2), average(-1, 4, 2, -1, 4), increasing(-2, -1, 6), quotient(3, -2, 5), trip(1, 4, 60), average(3, 2, -5, -3, -1)],
    [quotientR(2), quotient(-2, 5, 1), secantIdea]] },
  composition: { families: { value: compValue, formula: compFormula, other: compOther, domain: compDomain, decompose }, tiers: [
    [compValue(2, 1, 0, 1), compValue(-1, 3, 2, 5), decompose(1), compFormula(1, 1, 2, 1)],
    [compFormula(2, -3, 3, -1), compOther(3, 2, 1), compDomain(0, 2), decompose(0), compValue(3, -4, -5, -2), compDomain(-3, 1)],
    [compFormula(3, 4, -2, 3), compDomain(2, 3), compIdea]] },
  transformations: { families: { write, track, inside, describe, symmetry }, tiers: [
    [describe(3, 0), write(0, 2, 5, 0), describe(4, 3), track(1, 2, 2, 3, 1)],
    [write(1, -4, 2, 1), track(-2, 3, -2, 1, 4), symmetry(1), inside(3, 5, 2, 1), write(2, 3, -1, 1), symmetry(2)],
    [track(4, -1, -3, -2, 5), inside(-2, 4, -2, 3), oddIdea]] },
  inverses: { families: { linear: invLinear, rational: invRational, square: invSquare, value: invValue, domain: invDomain, oneToOne }, tiers: [
    [invLinear(2, 5), oneToOne(0), invLinear(-3, 4), oneToOne(1)],
    [invValue(1, 2, 1), invRational(2, 1, 3), invSquare(0, -3), invDomain(2, 1), invSquare(3, 2), oneToOne(3)],
    [invRational(3, -5, -2), invValue(2, -4, 2), invIdea]] },
};
