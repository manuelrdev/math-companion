import { co, eqn, family, fr, gcd, iv, lin, num, nz, one, pick, poly, proof, root, root2, set, sg, surd, t, tup, two, tx, val, type ExerciseSet } from '../../authoring';

const cx = (re: number | string, im: number) => (im === 0 ? `${re}` : re === 0 ? `${co(im)}i` : `${re} ${im < 0 ? '-' : '+'} ${co(Math.abs(im))}i`);

// ------------------------------------------------------------ linear equations

const oneSide = family('solve', (r) => [r.int(2, 9), nz(r, -12, 12), nz(r, -8, 8)], (a, b, x) => ({
  q: t`Solve $${poly([a, b])} = ${a * x + b}$.`, a: num(x), h: ['Undo the operations in reverse order.', t`${b > 0 ? 'Subtract' : 'Add'} ${Math.abs(b)} on both sides.`], s: [[t`${a}x = ${a * x + b} ${sg(-b)} = ${a * x}`, 'Isolate the term with $x$.'], [t`x = ${x}`, t`Divide both sides by ${a}.`]], check: ['zeros', `${poly([a, b])} - (${a * x + b})`],
}));
const both = family('solve', (r): [number, number, number, number] => { const [a, c] = two(r, -7, 9); return [a, nz(r, -9, 9), c, r.int(-9, 9)]; }, (a, b, c, d) => {
  const x = fr(d - b, a - c);
  return { q: t`Solve $${poly([a, b])} = ${poly([c, d])}$.`, a: num(x), h: ['Collect the variable on one side and the numbers on the other.', t`Subtract $${co(c)}x$ from both sides.`], s: [[t`${poly([a - c, b])} = ${d}`, 'Bring the $x$ terms together.'], [t`${co(a - c)}x = ${d - b}`, 'Move the constant.'], [t`x = ${tx(x)}`, 'Divide, and check in the original equation.']], check: ['zeros', `${poly([a, b])} - (${poly([c, d])})`] };
});
const brackets = family('solve', (r) => [r.int(2, 6), nz(r, -6, 6), r.int(2, 5), nz(r, -6, 6), r.int(-5, 5)], (a, b, c, d, x) => {
  const e = a * (x + b) - c * (x - d);
  return { q: t`Solve $${a}${root(-b)} - ${c}${root(d)} = ${e}$${a === c ? ', or explain what happens (type “no solution” or “all real numbers”)' : ''}.`, a: a === c ? pick('Every real number is a solution', 'There is no solution', t`$x = 0$ only`, t`$x = ${d}$ only`) : num(x), h: ['Remove the brackets first, and watch the minus sign.', t`$${poly([a, a * b])} ${sg(-c)}x ${sg(c * d)} = ${e}$.`], s: [[t`${poly([a - c, a * b + c * d])} = ${e}`, 'Distribute and combine.'], a === c ? [t`${e} = ${e}`, 'The variable is gone and the statement is true, so every $x$ works.'] : [t`x = ${x}`, 'Isolate $x$.']], ...(a !== c && { check: ['zeros', `${a}(x + ${b}) - ${c}(x - (${d})) - (${e})`] as const }) };
});
const fractions = family('fractions', (r): [number, number, number] => { for (;;) { const [a, b] = two(r, 2, 7); if (a > 0 && b > 0) return [a, b, nz(r, -4, 4)]; } }, (a, b, k) => {
  const x = k * a * b, c = k * b + k * a;
  return { q: t`Solve $\frac{x}{${a}} + \frac{x}{${b}} = ${c}$.`, a: num(x), h: ['Clear the denominators all at once.', t`Multiply every term by $${(a * b) / gcd(a, b)}$.`], s: [[t`${b / gcd(a, b)}x + ${a / gcd(a, b)}x = ${(c * a * b) / gcd(a, b)}`, 'Each denominator divides the common multiple.'], [t`${(a + b) / gcd(a, b)}x = ${(c * a * b) / gcd(a, b)}`, 'Combine.'], [t`x = ${x}`, 'Divide.']], check: ['zeros', `x/${a} + x/${b} - (${c})`, -200, 200] };
});
const rationalEq = family('fractions', (r): [number, number] => { for (;;) { const a = nz(r, -6, 6), k = r.int(2, 6); return [a, k]; } }, (a, k) => {
  const x = fr(k * a, k - 1);
  return { q: t`Solve $\frac{x}{${poly([1, -a])}} = ${k}$.`, a: num(x), h: ['The denominator must not be zero. Note that, then clear it.', t`Multiply both sides by $${root(a)}$.`], s: [[t`x = ${k}${root(a)}`, t`Valid for $x \ne ${a}$.`], [t`${co(1 - k)}x = ${-k * a}`, 'Collect terms.'], [t`x = ${tx(x)}`, 'This is not the excluded value, so it counts.']], check: ['zeros', `x - ${k}(x - (${a}))`] };
});
const special = family('special', (r) => [r.int(2, 6), nz(r, -5, 5), nz(r, -9, 9), r.int(0, 2)], (a, b, c, k) => {
  const right = k === 0 ? poly([a, a * b + c]) : k === 1 ? poly([a, a * b]) : poly([a + 1, a * b]);
  const names = ['No solution', 'Every real number', t`Only $x = 0$`];
  return { q: t`How many solutions does $${a}${root(-b)} = ${right}$ have?`, a: pick(names[k]!, ...names.filter((_, i) => i !== k), t`Only $x = ${a * b + c}$`), h: ['Simplify both sides and compare them.', t`The left side is $${poly([a, a * b])}$.`], s: [[t`${poly([a, a * b])} = ${right}`, 'Expand.'], [k === 0 ? t`0 = ${c}` : k === 1 ? '0 = 0' : 'x = 0', ['The lines are parallel: never true.', 'Both sides are the same line: always true.', 'The slopes differ, so there is exactly one crossing.'][k]!]] };
});
const lost = one('special', {
  q: t`A student solves $x^2 = 7x$ by dividing by $x$ and gets $x = 7$. What went wrong?`, a: pick(t`Dividing by $x$ assumed $x \ne 0$, so the solution $x = 0$ was lost`, 'Nothing: 7 is the only solution', t`They should have taken a square root, giving $x = \sqrt{7x}$`, t`$x = 7$ is not a solution`),
  h: ['Which operations are always safe, and which need a condition?', t`Try $x = 0$ in the original equation.`], s: [[t`x^2 - 7x = x(x - 7) = 0`, 'Move everything to one side instead.'], [t`x = 0 \text{ or } x = 7`, 'Both solutions survive.']],
});

// ------------------------------------------------ absolute value, inequalities

const flip = family('linear', (r) => [r.int(2, 6), r.int(-9, 9), r.int(-6, 6), r.int(0, 1)], (a, b, x, eq) => ({
  q: t`Solve $${poly([-a, b])} ${eq ? t`\le` : '<'} ${b - a * x}$. Answer in interval notation.`, a: iv(eq ? `[${x}, inf)` : `(${x}, inf)`), h: ['What happens to an inequality when you divide by a negative number?', t`First get $-${a}x ${eq ? t`\le` : '<'} ${-a * x}$.`], s: [[t`-${a}x ${eq ? t`\le` : '<'} ${-a * x}`, 'Subtract the constant.'], [t`x @s{${eq ? t`\ge` : '>'}} ${x}`, t`Divide by $-${a}$ and turn the sign around.`]], check: ['where', (v) => (eq ? -a * v <= -a * x + 1e-9 : -a * v < -a * x)],
}));
const compound = family('linear', (r) => { const p = r.int(-6, 2); return [r.int(2, 5), r.int(-7, 7), p, p + r.int(2, 6)]; }, (a, b, p, q) => ({
  q: t`Solve $${a * p + b} < ${poly([a, b])} \le ${a * q + b}$.`, a: iv(`(${p}, ${q}]`), h: ['Do the same to all three parts.', t`${b >= 0 ? 'Subtract' : 'Add'} ${Math.abs(b)} everywhere.`], s: [[t`${a * p} < ${a}x \le ${a * q}`, 'Isolate the middle.'], [t`${p} < x \le ${q}`, t`Divide by ${a}, which is positive, so no sign flips.`]], check: ['where', (v) => v > p && v <= q],
}));
const absEq = family('equation', (r) => [r.int(1, 4), r.int(-6, 6), r.int(1, 9)], (a, b, d) => ({
  q: t`Solve $|${poly([a, b])}| = ${d}$.`, a: set([fr(d - b, a), fr(-d - b, a)]), h: [t`Which numbers have absolute value ${d}?`, t`$${poly([a, b])} = ${d}$ or $${poly([a, b])} = -${d}$.`], s: [[t`${co(a)}x = ${d - b} \text{ or } ${co(a)}x = ${-d - b}`, 'Two separate equations.'], [t`x = ${tx(fr(d - b, a))} \text{ or } x = ${tx(fr(-d - b, a))}`, 'Solve each.']], check: ['zeros', `(${poly([a, b])})^2 - ${d * d}`],
}));
const near = family('inequality', (r) => [r.int(1, 4), r.int(-6, 6), r.int(1, 9), r.int(0, 1)], (a, b, d, eq) => {
  const [lo, hi] = [fr(-d - b, a), fr(d - b, a)];
  return { q: t`Solve $|${poly([a, b])}| ${eq ? t`\le` : '<'} ${d}$.`, a: iv(`${eq ? '[' : '('}${lo}, ${hi}${eq ? ']' : ')'}`), h: ['Less than means close: one stretch.', t`Write $-${d} ${eq ? t`\le` : '<'} ${poly([a, b])} ${eq ? t`\le` : '<'} ${d}$.`], s: [[t`${-d - b} ${eq ? t`\le` : '<'} ${co(a)}x ${eq ? t`\le` : '<'} ${d - b}`, 'Move the constant in all three parts.'], [t`${tx(lo)} ${eq ? t`\le` : '<'} x ${eq ? t`\le` : '<'} ${tx(hi)}`, 'Divide.']], check: ['where', (v) => (eq ? Math.abs(a * v + b) <= d + 1e-9 : Math.abs(a * v + b) < d - 1e-9)] };
});
const far = family('inequality', (r) => [r.int(1, 4), r.int(-6, 6), r.int(1, 9)], (a, b, d) => {
  const [lo, hi] = [fr(-d - b, a), fr(d - b, a)];
  return { q: t`Solve $|${poly([a, b])}| > ${d}$.`, a: iv(`(-inf, ${lo}) U (${hi}, inf)`), h: ['Greater than means far: two stretches.', t`$${poly([a, b])} < -${d}$ or $${poly([a, b])} > ${d}$.`], s: [[t`${co(a)}x < ${-d - b} \text{ or } ${co(a)}x > ${d - b}`, 'Two separate inequalities.'], [t`x < ${tx(lo)} \text{ or } x > ${tx(hi)}`, 'Solve each and join with a union.']], check: ['where', (v) => Math.abs(a * v + b) > d + 1e-9] };
});
const sign = family('quadratic', (r) => { const a = r.int(-6, 4); return [a, a + r.int(1, 7), r.int(0, 1)]; }, (a, b, up) => ({
  q: t`Solve $${tx(poly([1, -a - b, a * b]))} ${up ? '>' : '<'} 0$.`, a: iv(up ? `(-inf, ${a}) U (${b}, inf)` : `(${a}, ${b})`), h: ['A product changes sign only where one factor is zero.', t`Factor: $${root(a)}${root(b)}$. Test one number in each region.`], s: [[t`${root(a)}${root(b)} = 0 \text{ at } ${a}, ${b}`, 'These points cut the line into three regions.'], [t`+ \;\; (${a}) \;\; - \;\; (${b}) \;\; +`, 'The parabola opens upward: negative only between the roots.'], [up ? t`x < ${a} \text{ or } x > ${b}` : t`${a} < x < ${b}`, 'Keep the regions with the right sign.']], check: ['where', (v) => { const f = (v - a) * (v - b); return up ? f > 1e-12 : f < -1e-12; }],
}));
const triangle = one('inequality', {
  q: t`Why is $|a + b| \le |a| + |b|$ for all real $a$ and $b$? Put the steps in order.`,
  a: proof([t`$-|a| \le a \le |a|$ and $-|b| \le b \le |b|$.`, t`Add them: $-(|a| + |b|) \le a + b \le |a| + |b|$.`, t`This has the form $-d \le u \le d$ with $u = a + b$ and $d = |a| + |b|$.`, t`So $|u| \le d$, which is the claim.`], [t`$|a + b| = |a| + |b|$ for all $a$ and $b$.`, t`Without loss of generality, $a$ and $b$ are positive.`]),
  h: ['Trap each number between minus and plus its absolute value.', t`Start from $-|a| \le a \le |a|$.`], s: [[t`-(|a| + |b|) \le a + b \le |a| + |b|`, 'Inequalities in the same direction may be added.'], [t`|a + b| \le |a| + |b|`, 'By the rule for “close”. Equality fails when the signs differ, for example with 1 and $-1$.']],
});

// ----------------------------------------------------- distance, midpoint, circle

const TRIPLES = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]] as const;
const distance = family('distance', (r) => [r.int(-6, 6), r.int(-6, 6), r.int(0, 3), r.pick([1, -1]), r.pick([1, -1])], (x, y, k, s, u) => {
  const [a, b, c] = TRIPLES[k]!;
  return { q: t`Find the distance between $(${x}, ${y})$ and $(${x + s * a}, ${y + u * b})$.`, a: num(c), h: ['Draw the right triangle between the points.', t`$\Delta x = ${s * a}$ and $\Delta y = ${u * b}$.`], s: [[t`d = \sqrt{${s * a < 0 ? `(${s * a})` : a}^2 + ${u * b < 0 ? `(${u * b})` : b}^2}`, 'Squares remove the signs.'], [t`= \sqrt{${c * c}} = ${c}`, 'Simplify.']], check: ['same', `sqrt(${a}^2 + ${b}^2)`] };
});
const distanceRoot = family('distance', (r): [number, number, number, number] => { for (;;) { const a = nz(r, -7, 7), b = nz(r, -7, 7); if (Math.sqrt(a * a + b * b) % 1) return [r.int(-5, 5), r.int(-5, 5), a, b]; } }, (x, y, a, b) => {
  const n = a * a + b * b, [k, m] = root2(n);
  return { q: t`Find the exact distance between $(${x}, ${y})$ and $(${x + a}, ${y + b})$, in simplest form.`, a: val(surd(k, m)), h: ['Pythagoras on a grid.', t`$d^2 = ${Math.abs(a)}^2 + ${Math.abs(b)}^2$.`], s: [[t`d = \sqrt{${a * a} + ${b * b}} = \sqrt{${n}}`, 'Add the squares of the legs.'], [t`d = ${tx(surd(k, m))}`, k > 1 ? 'Take out the square factor.' : 'No square factor comes out.']], check: ['same', `sqrt(${n})`] };
});
const midpoint = family('distance', (r) => [r.int(-8, 8), r.int(-8, 8), r.int(-8, 8), r.int(-8, 8)], (a, b, c, d) => ({
  q: t`Find the midpoint of the segment from $(${a}, ${b})$ to $(${c}, ${d})$.`, a: tup(fr(a + c, 2), fr(b + d, 2)), h: ['The middle is an average.', t`Average $${a}$ and $${c}$, then $${b}$ and $${d}$.`], s: [[t`\left(\frac{${a} ${sg(c)}}{2}, \frac{${b} ${sg(d)}}{2}\right)`, 'One coordinate at a time.'], [t`\left(${tx(fr(a + c, 2))}, ${tx(fr(b + d, 2))}\right)`, 'Simplify.']], check: () => Math.abs((a + c) / 2 - a - (c - (a + c) / 2)) < 1e-9,
}));
const sq = (h: number, v: string) => (h === 0 ? `${v}^2` : `(${v} ${sg(-h)})^2`);
const center = family('circle', (r) => [r.int(-6, 6), r.int(-6, 6), r.int(1, 9)], (h, k, r) => ({
  q: t`Write the equation of the circle with center $(${h}, ${k})$ and radius ${r}.`, a: eqn(`${sq(h, 'x')} + ${sq(k, 'y')} = ${r * r}`), h: ['A circle is every point at a fixed distance from the center.', t`Put $h = ${h}$, $k = ${k}$ into $(x - h)^2 + (y - k)^2 = r^2$.`], s: [[t`${sq(h, 'x')} + ${sq(k, 'y')} = ${r}^2`, 'Subtract the center.'], [t`${sq(h, 'x')} + ${sq(k, 'y')} = ${r * r}`, 'Square the radius.']], check: () => { const f = (x: number, y: number) => (x - h) ** 2 + (y - k) ** 2 - r * r; return Math.abs(f(h + r, k)) + Math.abs(f(h, k - r)) < 1e-9; },
}));
const diameter = family('circle', (r) => [r.int(-5, 5), r.int(-5, 5), nz(r, -5, 5), nz(r, -5, 5)], (h, k, a, b) => ({
  q: t`The segment from $(${h - a}, ${k - b})$ to $(${h + a}, ${k + b})$ is a diameter of a circle. Write its equation.`, a: eqn(`${sq(h, 'x')} + ${sq(k, 'y')} = ${a * a + b * b}`), h: ['Where is the center of a diameter?', t`The midpoint is $(${h}, ${k})$. The radius is the distance from there to either end.`], s: [[t`C = (${h}, ${k})`, 'Midpoint of the diameter.'], [t`r^2 = ${a < 0 ? `(${a})` : a}^2 + ${b < 0 ? `(${b})` : b}^2 = ${a * a + b * b}`, 'Squared distance from the center to an end.'], [t`${sq(h, 'x')} + ${sq(k, 'y')} = ${a * a + b * b}`, 'Substitute.']],
}));
const complete = family('complete', (r) => [nz(r, -6, 6), nz(r, -6, 6), r.int(1, 8)], (h, k, r) => {
  const F = h * h + k * k - r * r;
  return { q: t`Find the center $(h, k)$ and radius $r$ of $x^2 + y^2 ${sg(-2 * h)}x ${sg(-2 * k)}y${F === 0 ? '' : ` ${sg(F)}`} = 0$. Answer as $(h, k, r)$.`, a: tup(h, k, r), h: ['Turn each pair of terms into a perfect square.', t`$x^2 ${sg(-2 * h)}x$ needs $${h * h}$, and $y^2 ${sg(-2 * k)}y$ needs $${k * k}$.`], s: [[t`(x^2 ${sg(-2 * h)}x @g{+ ${h * h}}) + (y^2 ${sg(-2 * k)}y @g{+ ${k * k}}) = ${-F} @g{+ ${h * h} + ${k * k}}`, 'Add the same numbers to both sides.'], [t`${sq(h, 'x')} + ${sq(k, 'y')} = ${r * r}`, 'Write the squares.'], [t`(h, k) = (${h}, ${k}), \; r = ${r}`, 'Read off center and radius.']], check: () => { const f = (x: number, y: number) => x * x + y * y - 2 * h * x - 2 * k * y + F; return Math.abs(f(h + r, k)) + Math.abs(f(h, k + r)) < 1e-9; } };
});
const noCircle = one('complete', {
  q: t`What does $x^2 + y^2 - 4x + 6y + 13 = 0$ describe?`, a: pick(t`The single point $(2, -3)$`, t`A circle with center $(2, -3)$ and radius $\sqrt{13}$`, 'Nothing: no point satisfies it', t`A circle with center $(-2, 3)$ and radius 13`),
  h: ['Complete both squares and look at the right side.', t`$(x - 2)^2 + (y + 3)^2 = -13 + 4 + 9$.`], s: [[t`(x - 2)^2 + (y + 3)^2 = 0`, 'The “radius squared” is 0.'], [t`x = 2, \; y = -3`, 'A sum of squares is zero only when both squares are.']],
});

// ------------------------------------------------------------------------ lines

const slope = family('slope', (r): [number, number, number, number] => { const [a, c] = two(r, -6, 6); return [a, r.int(-6, 6), c, r.int(-6, 6)]; }, (a, b, c, d) => ({
  q: t`Find the slope of the line through $(${a}, ${b})$ and $(${c}, ${d})$.`, a: num(fr(d - b, c - a)), h: ['Rise over run.', t`Rise: $${d} ${sg(-b)}$. Run: $${c} ${sg(-a)}$.`], s: [[t`m = \frac{${d - b}}{${c - a}}`, 'Subtract in the same order above and below.'], [t`= ${tx(fr(d - b, c - a))}`, 'Reduce.']], check: ['same', `(${d} - (${b}))/(${c} - (${a}))`],
}));
const through = family('equation', (r): [number, number, number, number] => { const [a, c] = two(r, -5, 5); return [a, r.int(-6, 6), c, r.int(-6, 6)]; }, (a, b, c, d) => {
  const m = fr(d - b, c - a), k = fr(b * (c - a) - a * (d - b), c - a);
  return { q: t`Write an equation of the line through $(${a}, ${b})$ and $(${c}, ${d})$.`, a: eqn(`y = (${m})x + (${k})`), h: ['You need a slope and one point.', t`The slope is $\frac{${d - b}}{${c - a}} = ${tx(m)}$.`], s: [[t`m = ${tx(m)}`, 'Slope first.'], [t`y ${sg(-b)} = ${tx(m)}\left(x ${sg(-a)}\right)`, 'Point-slope form. Any equivalent equation is accepted.']], check: () => [[a, b], [c, d]].every(([x, y]) => Math.abs(y! - ((d - b) / (c - a)) * x! - (b * (c - a) - a * (d - b)) / (c - a)) < 1e-9) };
});
const pointSlope = family('equation', (r) => [nz(r, -5, 5), r.int(1, 3), nz(r, -6, 6), r.int(-6, 6)], (p, q, a, b) => {
  const m = fr(p, q);
  return { q: t`Write an equation of the line with slope $${tx(m)}$ through $(${a}, ${b})$.`, a: eqn(`y - (${b}) = (${m})(x - (${a}))`), h: ['One point and a slope are exactly what point-slope form needs.', t`Start from $y ${sg(-b)} = \ldots$`], s: [[t`y ${sg(-b)} = ${tx(m)}(x ${sg(-a)})`, 'Substitute into $y - y_1 = m(x - x_1)$.']] };
});
const parallel = family('relation', (r) => [nz(r, -6, 6), r.int(1, 5), r.int(-9, 9), r.int(-5, 5), r.int(-5, 5)], (a, b, c, x, y) => {
  const m = fr(-a, b);
  return { q: t`Write an equation of the line through $(${x}, ${y})$ parallel to $${co(a)}x + ${co(b)}y = ${c}$.`, a: eqn(`${a}x + ${b}y = ${a * x + b * y}`), h: ['Parallel lines share a slope.', t`Solve for $y$: the slope is $${tx(m)}$.`], s: [[t`m = ${tx(m)}`, 'Read it after solving for $y$.'], [t`y ${sg(-y)} = ${tx(m)}(x ${sg(-x)})`, 'Same slope, new point.'], [t`${co(a)}x + ${co(b)}y = ${a * x + b * y}`, 'Equivalent: keep the left side and match the point.']] };
});
const perpendicular = family('relation', (r) => [nz(r, -5, 5), r.int(1, 4), r.int(-6, 6), r.int(-5, 5), r.int(-5, 5)], (p, q, b, x, y) => {
  const [m, n] = [fr(p, q), fr(-q, p)];
  return { q: t`Write an equation of the line through $(${x}, ${y})$ perpendicular to $y = ${tx(m)}x ${sg(b)}$.`, a: eqn(`y - (${y}) = (${n})(x - (${x}))`), h: ['Turn the slope triangle a quarter turn.', t`Flip the slope and change its sign: $${tx(n)}$.`], s: [[t`m_\perp = -\frac{1}{${tx(m)}} = ${tx(n)}`, 'Negative reciprocal.'], [t`y ${sg(-y)} = ${tx(n)}(x ${sg(-x)})`, 'Point-slope form.']], check: () => Math.abs((p / q) * (-q / p) + 1) < 1e-9 };
});
const rate = family('slope', (r) => [r.int(1, 5), r.int(12, 60), r.int(2, 6), r.int(2, 9)], (t0, start, dt, m) => ({
  q: t`A tank holds ${start} liters after ${t0} minutes and ${start + m * dt} liters after ${t0 + dt} minutes, filling at a constant rate. How many liters did it hold at time 0?`, a: num(start - m * t0), h: ['A constant rate means a line. Find its slope first.', t`Rate: $\frac{${m * dt}}{${dt}} = ${m}$ liters per minute.`], s: [[t`m = ${m}`, 'Liters per minute.'], [t`${start} - ${m} \cdot ${t0} = ${start - m * t0}`, t`Go back ${t0} minutes from the first reading. This is the vertical intercept.`]], check: ['same', `${start} - ${m}*${t0}`],
}));
const slopeIdea = one('relation', {
  q: t`Why do perpendicular lines (neither vertical) have slopes with product $-1$?`, a: pick('A quarter turn sends run to rise and rise to minus run, so the slope becomes the negative reciprocal', 'Perpendicular lines have opposite slopes', 'Their angles add up to 90°, so their slopes add up to 1', 'Both lines pass through the origin'),
  h: ['Draw a slope triangle and rotate it by 90°.', t`The direction $(a, b)$ turns into $(-b, a)$.`], s: [[t`(a, b) \to (-b, a)`, 'A quarter turn.'], [t`\frac{b}{a} \cdot \frac{a}{-b} = -1`, 'Multiply the two slopes.']],
});

// -------------------------------------------------------------- complex numbers

const cval = (re: number | string, im: number) => num(cx(re, im));
const addC = family('arithmetic', (r) => [r.int(-8, 8), nz(r, -8, 8), r.int(-8, 8), nz(r, -8, 8)], (a, b, c, d) => ({
  q: t`Simplify $(${cx(a, b)}) - (${cx(c, d)})$.`, a: cval(a - c, b - d), h: ['Treat $i$ like a variable and combine like terms.', t`Real parts: $${a} ${sg(-c)}$. Imaginary parts: $${b} ${sg(-d)}$.`], s: [[t`(${a} ${sg(-c)}) + (${b} ${sg(-d)})i`, 'Subtract each part.'], [cx(a - c, b - d), 'Simplify.']], 
}));
const multiply = family('arithmetic', (r) => [nz(r, -6, 6), nz(r, -5, 5), nz(r, -6, 6), nz(r, -5, 5)], (a, b, c, d) => ({
  q: t`Multiply $(${cx(a, b)})(${cx(c, d)})$.`, a: cval(a * c - b * d, a * d + b * c), h: ['Four products, as with any two binomials.', t`Remember that $${b * d}i^2 = ${-b * d}$.`], s: [[t`${a * c} ${sg(a * d)}i ${sg(b * c)}i ${sg(b * d)}@s{i^2}`, 'Expand.'], [t`${a * c} ${sg(-b * d)} + (${a * d} ${sg(b * c)})i`, 'Replace $i^2$ by $-1$.'], [cx(a * c - b * d, a * d + b * c), 'Combine.']],
}));
const divideC = family('divide', (r) => [nz(r, -5, 5), nz(r, -5, 5), r.int(1, 4), nz(r, -4, 4)], (p, q, c, d) => {
  const n = c * c + d * d, a = p * c - q * d, b = p * d + q * c;
  return { q: t`Divide: $\frac{${cx(a, b)}}{${cx(c, d)}}$.`, a: cval(p, q), h: ['Make the denominator real.', t`Multiply top and bottom by the conjugate $${cx(c, -d)}$.`], s: [[t`\frac{(${cx(a, b)})(${cx(c, -d)})}{${c * c} + ${d * d}}`, 'The bottom becomes a sum of squares.'], [t`\frac{${cx(p * n, q * n)}}{${n}} = ${cx(p, q)}`, 'Divide both parts.']], check: () => p * c - q * d === a && p * d + q * c === b };
});
const reciprocalC = family('divide', (r) => [r.int(1, 4), nz(r, -4, 4)], (a, b) => {
  const n = a * a + b * b;
  return { q: t`Write $\frac{${n}}{${cx(a, b)}}$ in the form $a + bi$.`, a: cval(a, -b), h: ['Use the conjugate.', t`$(${cx(a, b)})(${cx(a, -b)}) = ${n}$.`], s: [[t`\frac{${n}(${cx(a, -b)})}{${n}} = ${cx(a, -b)}`, 'The common number cancels.']] };
});
const power = family('powers', (r) => [r.int(5, 99)], (n) => {
  const k = n % 4, v = ['1', 'i', '-1', '-i'][k]!;
  return { q: t`Simplify $i^{${n}}$.`, a: num(v), h: ['Powers of $i$ repeat in a cycle of four.', t`Divide: $${n} = 4 \cdot ${Math.floor(n / 4)} + ${k}$.`], s: [[t`i^{${n}} = (i^4)^{${Math.floor(n / 4)}} \cdot i^{${k}}`, 'Every $i^4$ is 1.'], [t`i^{${k}} = ${v}`, `${k === 0 ? 'No turns' : k === 1 ? 'One quarter turn' : `${k} quarter turns`} are left over.`]] };
});
const negRoots = family('powers', (r) => [r.int(2, 9), r.int(2, 9)], (a, b) => ({
  q: t`Simplify $\sqrt{-${a * a}} \cdot \sqrt{-${b * b}}$.`, a: num(-a * b), h: ['Write each root with $i$ before multiplying.', t`$\sqrt{-${a * a}} = ${a}i$ and $\sqrt{-${b * b}} = ${b}i$.`], s: [[t`${a}i \cdot ${b}i = ${a * b}i^2`, 'Convert first.'], [t`= -${a * b}`, 'Because $i^2 = -1$.']],
}));
const conjIdea = one('divide', {
  q: t`Let $z = a + bi$ with $z \ne 0$. Why is $z\bar z$ always a positive real number?`, a: pick(t`$z\bar z = a^2 + b^2$, a sum of real squares that are not both zero`, t`$z\bar z = a^2 - b^2$, a difference of squares`, t`$z + \bar z = 2a$ is real`, t`Because $i\bar i = -1$`),
  h: ['Multiply it out.', t`$(a + bi)(a - bi) = a^2 - b^2 i^2$.`], s: [[t`a^2 @c{- abi} @c{+ abi} - b^2@s{i^2} = a^2 + b^2`, 'The middle terms cancel, and $i^2 = -1$ turns the minus into a plus.'], [t`a^2 + b^2 > 0`, 'It is also the square of the length of the arrow.']],
});

// ------------------------------------------------------------------- quadratics

const factorQ = family('factor', (r) => two(r, -9, 9), (p, q) => ({
  q: t`Solve $${tx(poly([1, -p - q, p * q]))} = 0$.`, a: set([p, q]), h: ['A product is zero only if a factor is zero.', t`Factor: two numbers with product $${p * q}$ and sum $${-p - q}$.`], s: [[t`${root(p)}${root(q)} = 0`, 'Factor.'], [t`x = ${p} \text{ or } x = ${q}`, 'Set each factor to zero.']], check: ['zeros', poly([1, -p - q, p * q])],
}));
const factorLead = family('factor', (r): [number, number, number] => { for (;;) { const a = r.int(2, 5), b = nz(r, -7, 7), c = nz(r, -6, 6); if (gcd(a, b) === 1) return [a, b, c]; } }, (a, b, c) => {
  const [B, C] = [b - a * c, -b * c];
  return { q: t`Solve $${tx(poly([a, B, 0]))} = ${-C}$.`, a: set([fr(-b, a), c]), h: ['Get zero on one side first.', t`$${tx(poly([a, B, C]))} = 0$ factors as $${lin(a, b)}${root(c)}$.`], s: [[t`${tx(poly([a, B, C]))} = 0`, 'Move everything to the left.'], [t`${lin(a, b)}${root(c)} = 0`, 'Factor.'], [t`x = ${tx(fr(-b, a))} \text{ or } x = ${c}`, 'Set each factor to zero.']], check: ['zeros', poly([a, B, C])] };
});
const completeQ = family('square', (r): [number, number] => { for (;;) { const h = nz(r, -6, 6), n = r.int(2, 30); if (Math.sqrt(n) % 1) return [h, n]; } }, (h, n) => {
  const [k, m] = root2(n), s = surd(k, m);
  return { q: t`Solve $${tx(poly([1, 2 * h, h * h - n]))} = 0$ by completing the square. Give exact answers.`, a: set([`${-h} + ${s}`, `${-h} - ${s}`]), h: [t`Half of $${2 * h}$, squared, completes the square.`, t`Write $x^2 ${sg(2 * h)}x + ${h * h} = ${n - h * h} + ${h * h}$.`], s: [[t`x^2 ${sg(2 * h)}x @g{+ ${h * h}} = ${n - h * h} @g{+ ${h * h}}`, 'Add the missing corner to both sides.'], [t`(x ${sg(h)})^2 = ${n}`, 'One perfect square.'], [t`x = ${-h} \pm ${tx(s)}`, 'Take both roots.']], check: ['zeros', poly([1, 2 * h, h * h - n])] };
});
const vertexC = family('square', (r) => [nz(r, -9, 9)], (b) => ({
  q: t`What number must be added to $x^2 ${sg(b)}x$ to make a perfect square?`, a: num(fr(b * b, 4)), h: ['Think of the missing corner.', t`Its side is half of ${Math.abs(b)}.`], s: [[t`\left(\frac{${b}}{2}\right)^2 = ${tx(fr(b * b, 4))}`, 'Half the coefficient, squared.']], check: ['same', `(${b}/2)^2`],
}));
const formula = family('formula', (r): [number, number, number] => { for (;;) { const a = r.int(1, 3), b = nz(r, -7, 7), c = nz(r, -5, 5), D = b * b - 4 * a * c; if (D > 0 && Math.sqrt(D) % 1 && gcd(gcd(a, b), c) === 1) return [a, b, c]; } }, (a, b, c) => {
  const D = b * b - 4 * a * c, f = poly([a, b, c]);
  return { q: t`Solve $${tx(f)} = 0$. Give exact answers.`, a: set([`(${-b} + sqrt(${D}))/${2 * a}`, `(${-b} - sqrt(${D}))/${2 * a}`]), h: ['It does not factor with whole numbers. Use the formula.', t`$b^2 - 4ac = ${b * b} ${sg(-4 * a * c)} = ${D}$.`], s: [[t`x = \frac{${-b} \pm \sqrt{${D}}}{${2 * a}}`, t`Substitute $a = ${a}$, $b = ${b}$, $c = ${c}$.`]], check: ['zeros', f] };
});
const complexQ = family('formula', (r) => [nz(r, -5, 5), r.int(1, 6)], (h, k) => {
  const f = poly([1, -2 * h, h * h + k * k]);
  return { q: t`Solve $${tx(f)} = 0$ over the complex numbers.`, a: set([cx(h, k), cx(h, -k)]), h: ['The discriminant is negative, so expect a conjugate pair.', t`$b^2 - 4ac = ${4 * h * h} - ${4 * (h * h + k * k)} = ${-4 * k * k}$.`], s: [[t`x = \frac{${2 * h} \pm \sqrt{${-4 * k * k}}}{2}`, 'Use the formula.'], [t`x = ${h} \pm ${co(k)}i`, t`Because $\sqrt{${-4 * k * k}} = ${2 * k}i$.`]], check: () => h * h - k * k - 2 * h * h + h * h + k * k === 0 };
});
const disc = family('disc', (r): [number, number, number] => { const a = r.int(1, 4), b = r.int(1, 4) * 2; return [a, b, r.pick([-3, -1, 1, 2, 5, 9])]; }, (a, b, c) => {
  const D = b * b - 4 * a * c, k = D > 0 ? 0 : D === 0 ? 1 : 2, n = ['Two real solutions', 'One real solution', 'No real solutions'];
  return { q: t`How many real solutions does $${tx(poly([a, b, c]))} = 0$ have?`, a: pick(n[k]!, ...n.filter((_, i) => i !== k)), h: ['You do not need to solve it.', t`Compute $b^2 - 4ac = ${b * b} ${sg(-4 * a * c)}$.`], s: [[t`${b * b} ${sg(-4 * a * c)} = ${D}`, ['Positive: the parabola crosses the axis twice.', 'Zero: it touches the axis once.', 'Negative: it never reaches the axis.'][k]!]] };
});
const tangent = family('disc', (r) => [r.int(1, 7), r.int(1, 4)], (h, a) => ({
  q: t`For which positive $k$ does $${tx(poly([a, 0, a * h * h]))} = kx$ have exactly one solution?`, a: num(2 * a * h), h: ['One solution means the discriminant is zero.', t`Write $${co(a)}x^2 - kx + ${a * h * h} = 0$.`], s: [[t`k^2 - 4 \cdot ${a} \cdot ${a * h * h} = 0`, 'Set the discriminant to zero.'], [t`k^2 = ${4 * a * a * h * h} \Rightarrow k = ${2 * a * h}`, 'Take the positive root. The line just touches the parabola.']], check: () => (2 * a * h) ** 2 === 4 * a * a * h * h,
}));
const derive = one('formula', {
  q: t`Derive the quadratic formula from $ax^2 + bx + c = 0$, $a \ne 0$. Put the steps in order.`,
  a: proof([t`Divide by $a$ and move the constant: $x^2 + \frac{b}{a}x = -\frac{c}{a}$.`, t`Add $\frac{b^2}{4a^2}$ to both sides.`, t`Write the left side as $\left(x + \frac{b}{2a}\right)^2$ and the right side as $\frac{b^2 - 4ac}{4a^2}$.`, t`Take square roots, keeping both signs.`, t`Subtract $\frac{b}{2a}$.`], [t`Add $\frac{b^2}{a^2}$ to both sides.`, t`Divide both sides by $x$.`]),
  h: ['Complete the square with letters instead of numbers.', t`First make the coefficient of $x^2$ equal to 1.`], s: [[t`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}`, 'Half of $\\frac{b}{a}$, squared, is the missing corner.'], [t`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`, 'Take roots and isolate $x$.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'linear-equations': { families: { oneSide, both, brackets, fractions, rationalEq, special }, tiers: [
    [oneSide(3, 5, 4), oneSide(4, -7, -2), both(5, 2, 3, 10), special(2, 3, 1, 0)],
    [both(7, -4, 2, 9), brackets(3, 2, 2, 1, 4), fractions(2, 3, 2), rationalEq(3, 4), special(4, 1, 2, 1), both(-2, 5, 3, -1)],
    [brackets(5, -1, 2, 3, -2), rationalEq(-4, 3), lost]] },
  'absolute-value': { families: { flip, compound, absEq, near, far, sign }, tiers: [
    [flip(2, 1, 3, 0), absEq(1, -2, 5), near(1, -1, 4, 0), compound(2, 1, -1, 3)],
    [absEq(3, 2, 7), near(2, 3, 5, 1), far(1, 4, 2), far(3, -1, 5), flip(5, -3, -2, 1), sign(-2, 3, 0)],
    [sign(-4, 1, 1), near(4, -6, 9, 0), triangle]] },
  'distance-midpoint': { families: { distance, distanceRoot, midpoint, center, diameter, complete }, tiers: [
    [distance(1, 2, 0, 1, 1), midpoint(2, 4, 6, -2), center(3, 2, 4), distance(-2, 5, 1, 1, -1)],
    [distanceRoot(1, 1, 4, 2), center(-1, 5, 3), midpoint(-3, 2, 4, 7), diameter(2, -1, 3, 4), complete(1, -2, 3), distanceRoot(0, -2, 3, -5)],
    [complete(-4, 3, 6), diameter(-1, 4, 2, -5), noCircle]] },
  lines: { families: { slope, through, pointSlope, parallel, perpendicular, rate }, tiers: [
    [slope(1, 2, 4, 8), pointSlope(2, 1, 3, 1), slope(-2, 5, 2, 3), through(1, 1, 3, 7)],
    [through(-1, 4, 2, -2), parallel(2, 3, 6, 1, 1), perpendicular(2, 1, 3, 4, -1), pointSlope(-3, 2, 2, -5), rate(3, 24, 4, 5), slope(-3, -1, 5, 5)],
    [perpendicular(-3, 4, 1, -2, 3), parallel(-4, 5, 2, 3, -2), slopeIdea]] },
  'complex-numbers': { families: { add: addC, multiply, divide: divideC, reciprocal: reciprocalC, power, negRoots }, tiers: [
    [addC(5, 3, 2, -4), multiply(2, 1, 3, 1), power(6), reciprocalC(1, 1)],
    [multiply(3, -2, 1, 4), divideC(2, -1, 1, 3), power(47), negRoots(2, 5), addC(-3, 6, 4, 6), divideC(1, 3, 2, -1)],
    [multiply(-2, 5, -2, -5), divideC(-3, 4, 3, 2), conjIdea]] },
  'quadratic-equations': { families: { factor: factorQ, factorLead, complete: completeQ, corner: vertexC, formula, complex: complexQ, disc, tangent }, tiers: [
    [factorQ(2, 5), vertexC(6), factorQ(-3, 4), disc(1, 4, 5)],
    [factorLead(2, -1, 3), completeQ(3, 5), formula(1, 3, -2), complexQ(2, 3), disc(1, 6, 9), completeQ(-2, 12)],
    [formula(2, -5, 1), tangent(3, 2), derive]] },
};
