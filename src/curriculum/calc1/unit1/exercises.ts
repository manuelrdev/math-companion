import { bank, cases, eqn, family, fr, iv, lim, num, nz, one, pick, poly, proof, root, sg, t, tx, type ExerciseSet } from '../../authoring';

// ------------------------------------------------------------ intuitive-limits

const round = (n: number) => String(Math.round(n * 1e6) / 1e6);
const table = family('read', (r) => [r.int(-3, 5), nz(r, -4, 4), r.int(-6, 8)], (a, m, L) => {
  const f = (h: number) => round(L + m * h + h * h);
  return {
    q: t`Near $x = ${a}$ a function has these values: $f(${round(a - 0.1)}) = ${f(-0.1)}$, $f(${round(a - 0.01)}) = ${f(-0.01)}$, $f(${round(a + 0.01)}) = ${f(0.01)}$, $f(${round(a + 0.1)}) = ${f(0.1)}$. The pattern continues. What is $${lim(a)} f(x)$?`,
    a: num(L),
    h: ['Watch where the outputs are heading, not how large each one is.', t`Compare the two closest values, $${f(-0.01)}$ and $${f(0.01)}$. Which whole number sits between them?`],
    s: [[t`${f(-0.1)},\; ${f(-0.01)} \;\to\; ${L}`, 'From the left the outputs approach this number.'], [t`${f(0.1)},\; ${f(0.01)} \;\to\; ${L}`, 'From the right they approach the same number.'], [t`${lim(a)} f(x) = ${L}`, 'Both sides agree, so this is the limit.']],
    check: ['limit', `${L} + ${m}(x - ${a}) + (x - ${a})^2`, `${a}`],
  };
});
type SideArgs = [a: number, m1: number, b1: number, m2: number, b2: number, side: number];
const sides = family('sides', (r): SideArgs => {
  const a = r.int(-2, 4), m1 = nz(r, -3, 3), b1 = r.int(-4, 4), m2 = nz(r, -3, 3), side = r.int(0, 2);
  const agree = r.int(0, 1);
  return [a, m1, b1, m2, agree ? (m1 - m2) * a + b1 : r.int(-4, 4), side];
}, (a, m1, b1, m2, b2, side) => {
  const [p, q] = [poly([m1, b1]), poly([m2, b2])];
  const [l, r] = [m1 * a + b1, m2 * a + b2];
  const which = (['-', '+', ''] as const)[side]!;
  return {
    q: t`Let $f(x) = ${cases([p, t`x < ${a}`], [q, t`x > ${a}`])}$ Find $${lim(a, which)} f(x)$. If it does not exist, type DNE.`,
    a: num(side === 0 ? l : side === 1 ? r : l === r ? l : 'DNE'),
    h: [side === 2 ? 'A two-sided limit exists only when both one-sided limits agree.' : `Only values ${side ? 'greater' : 'less'} than ${a} matter here.`, side === 1 ? t`For $x > ${a}$ use $${q}$.` : t`For $x < ${a}$ use $${p}$ and substitute $x = ${a}$.`],
    s: [...(side !== 1 ? [[t`${lim(a, '-')} (${p}) = ${l}`, 'The left piece decides the left-hand limit.'] as const] : []), ...(side !== 0 ? [[t`${lim(a, '+')} (${q}) = ${r}`, 'The right piece decides the right-hand limit.'] as const] : []),
      ...(side === 2 ? [[l === r ? t`${lim(a)} f(x) = ${l}` : t`${l} \ne ${r}`, l === r ? 'The sides agree.' : 'The sides disagree, so the limit does not exist.'] as const] : [])],
    check: () => Math.abs(m1 * (a - 1e-9) + b1 - l) < 1e-6 && Math.abs(m2 * (a + 1e-9) + b2 - r) < 1e-6,
  };
});
const moved = family('value', (r) => [r.int(-2, 3), r.int(-3, 3), r.int(-4, 4), r.int(6, 20)], (a, b, c, v) => {
  const f = poly([1, b, c]);
  const L = a * a + b * a + c;
  return {
    q: t`Let $f(x) = ${cases([tx(f), t`x \ne ${a}`], [String(v), t`x = ${a}`])}$ Find $${lim(a)} f(x)$.`,
    a: num(L),
    h: [t`Does the limit care about the value exactly at $x = ${a}$?`, t`Near ${a}, but not at ${a}, the function is $${tx(f)}$.`],
    s: [[t`x \to ${a} \text{ means } x \ne ${a}`, 'So only the first rule matters.'], [t`${lim(a)} (${tx(f)}) = ${L}`, 'Substitute into the polynomial.'], [t`f(${a}) = ${v}`, L === v ? 'The value happens to agree here.' : 'The value is different. That is allowed, and it does not change the limit.']],
    check: ['limit', f, `${a}`],
  };
});
const match = family('sides', (r) => [nz(r, -2, 4), r.int(2, 5), r.int(-5, 6)], (a, m, b) => {
  const k = fr(m * a + b - a * a, a);
  return {
    q: t`Find $k$ so that $${lim(a)} f(x)$ exists, where $f(x) = ${cases([t`x^2 + kx`, t`x < ${a}`], [poly([m, b]), t`x > ${a}`])}$`,
    a: num(k),
    h: ['The limit exists when the left-hand and right-hand limits are equal.', t`Left limit: $${a * a} ${sg(a)}k$. Right limit: $${m * a + b}$.`],
    s: [[t`${lim(a, '-')} (x^2 + kx) = ${a * a} ${sg(a)}k`, 'Substitute into the left piece.'], [t`${lim(a, '+')} (${poly([m, b])}) = ${m * a + b}`, 'Substitute into the right piece.'], [t`${a * a} ${sg(a)}k = ${m * a + b} \;\Rightarrow\; k = ${tx(k)}`, 'Set them equal and solve.']],
    check: ['zeros', `${a * a} + (${a})x - (${m * a + b})`],
  };
});
const absolute = family('sides', (r) => [r.int(-4, 5), nz(r, -5, 5), r.int(0, 2)], (a, k, side) => {
  const which = (['-', '+', ''] as const)[side]!;
  const u = root(a);
  return {
    q: t`Find $${lim(a, which)} \frac{${k === 1 ? '' : k === -1 ? '-' : k}|${poly([1, -a])}|}{${poly([1, -a])}}$. Type DNE if it does not exist.`,
    a: num(side === 0 ? -k : side === 1 ? k : 'DNE'),
    h: ['An absolute value is two rules in one. Split it by sign.', t`For $x > ${a}$ the quotient $\frac{|${poly([1, -a])}|}{${poly([1, -a])}}$ is 1. What is it for $x < ${a}$?`],
    s: [[t`x < ${a}:\; ${-k}, \qquad x > ${a}:\; ${k}`, 'The absolute value flips the sign on the left side only.'], [side === 2 ? t`${-k} \ne ${k}` : t`${lim(a, which)} = ${side ? k : -k}`, side === 2 ? 'The one-sided limits differ, so there is no two-sided limit.' : 'On this side the function is constant.']],
    check: ['limit', `${k}*abs${u === 'x' ? '(x)' : u}/${u}`, `${a}`, which || undefined],
  };
});
const readIdeas = bank('value', [
  { q: t`Suppose $\lim_{x \to 3} f(x) = 7$. Which statement must be true?`, a: pick(t`$f(x)$ is as close to 7 as we like for all $x$ close enough to 3, $x \ne 3$`, t`$f(3) = 7$`, t`$f(3)$ exists but may differ from 7`, t`$f(x) = 7$ for some $x$ near 3`),
    h: ['The limit makes a promise about nearby inputs only.', t`Test each statement against $f(x) = x + 4$ with the point at $x = 3$ removed.`],
    s: [[t`f(x) = x + 4,\; x \ne 3`, 'This function has limit 7 at 3, no value at 3, and never equals 7.'], [t`0 < |x - 3| \text{ small} \Rightarrow f(x) \approx 7`, 'So only the statement about nearby inputs survives.']] },
  { q: t`$f(2) = 5$, $\lim_{x \to 2^-} f(x) = 4$ and $\lim_{x \to 2^+} f(x) = 4$. What is true?`, a: pick(t`$\lim_{x \to 2} f(x) = 4$`, t`$\lim_{x \to 2} f(x) = 5$`, t`The limit does not exist because $f(2) \ne 4$`, t`The limit is the average, 4.5`),
    h: ['Compare the two one-sided limits first.', 'Both one-sided limits are 4.'], s: [[t`4 = 4`, 'The sides agree, so the two-sided limit is 4.'], [t`f(2) = 5`, 'The value at 2 plays no role in the limit.']] },
  { q: t`Which information is enough to conclude that $\lim_{x \to 0} f(x)$ does not exist?`, a: pick(t`$\lim_{x \to 0^-} f(x) = 1$ and $\lim_{x \to 0^+} f(x) = 2$`, t`$f(0)$ is undefined`, t`$f(0) = 1$ and $\lim_{x \to 0^+} f(x) = 2$`, t`$f(0.001) = 1$ and $f(-0.001) = 2$`),
    h: ['A two-sided limit fails when the sides disagree.', 'Two single values near 0 are not limits. The function could still settle down closer in.'],
    s: [[t`1 \ne 2`, 'Different one-sided limits rule out a two-sided limit.'], [t`f(\pm 0.001)`, 'Any finite list of values leaves room for the function to change closer to 0.']] },
]);

// ------------------------------------------------------------------ limit-laws

const direct = family('direct', (r) => [r.int(-2, 3), r.int(1, 3), r.int(-4, 4), r.int(1, 5)], (a, p, q, c) => {
  const [top, bot] = [poly([p, q, 1]), poly([1, 0, c])];
  const v = fr(p * a * a + q * a + 1, a * a + c);
  return {
    q: t`Find $${lim(a)} \frac{${tx(top)}}{${tx(bot)}}$.`, a: num(v),
    h: ['Try substitution first. Is the denominator zero there?', t`At $x = ${a}$ the denominator is $${a * a + c}$, which is not zero.`],
    s: [[t`\frac{${p * a * a + q * a + 1}}{${a * a + c}}`, 'The denominator does not tend to 0, so the quotient law allows substitution.'], [`= ${tx(v)}`, 'Simplify.']], check: ['limit', `(${top})/(${bot})`, `${a}`],
  };
});
const laws = family('direct', (r) => [nz(r, -5, 5), nz(r, -4, 6), r.int(2, 4), nz(r, -3, 3)], (F, G, m, n) => {
  const v = fr(m * F + n * F * G, G);
  return {
    q: t`Given $\lim_{x \to c} f(x) = ${F}$ and $\lim_{x \to c} g(x) = ${G}$, find $\lim_{x \to c} \frac{${m}f(x) ${n < 0 ? '-' : '+'} ${Math.abs(n) === 1 ? '' : Math.abs(n)}f(x)g(x)}{g(x)}$.`, a: num(v),
    h: ['Each limit law lets you replace a function by its limit.', t`Replace $f(x)$ by $${F}$ and $g(x)$ by $${G}$. The denominator is not 0.`],
    s: [[t`\frac{${m}(${F}) + (${n})(${F})(${G})}{${G}}`, 'Apply the sum, product and quotient laws.'], [`= ${tx(v)}`, 'Simplify.']], check: ['same', `(${m}*(${F}) + (${n})*(${F})*(${G}))/(${G})`],
  };
});
const factor = family('factor', (r): [number, number, number] => { for (;;) { const a = nz(r, -4, 5), b = r.int(-6, 6), c = r.int(-6, 6); if (b !== c && a !== b && a !== c) return [a, b, c]; } }, (a, b, c) => {
  const [top, bot] = [poly([1, -a - b, a * b]), poly([1, -a - c, a * c])];
  const v = fr(a - b, a - c);
  return {
    q: t`Find $${lim(a)} \frac{${tx(top)}}{${tx(bot)}}$.`, a: num(v),
    h: [t`Substituting gives $\frac{0}{0}$. What factor must both parts share?`, t`Since $x = ${a}$ makes both zero, factor out $${root(a)}$.`],
    s: [[t`\frac{@c{${root(a)}}${root(b)}}{@c{${root(a)}}${root(c)}}`, 'Factor both parts and cancel the common factor.'], [t`${lim(a)} \frac{${poly([1, -b])}}{${poly([1, -c])}} = \frac{${a - b}}{${a - c}}`, 'Now substitution works.'], [`= ${tx(v)}`, 'Simplify.']],
    check: ['limit', `(${top})/(${bot})`, `${a}`],
  };
});
const cubes = family('factor', (r) => [nz(r, -4, 5)], (a) => {
  const v = fr(3 * a * a, 2 * a);
  const [c, s] = [poly([1, 0, 0, -(a ** 3)]), poly([1, 0, -a * a])];
  return {
    q: t`Find $${lim(a)} \frac{${tx(c)}}{${tx(s)}}$.`, a: num(v),
    h: ['Both parts have a special factoring pattern.', t`$${tx(s)} = ${root(a)}${root(-a)}$, and the top is a ${a > 0 ? 'difference' : 'sum'} of cubes.`],
    s: [[t`\frac{@c{${root(a)}}(${tx(poly([1, a, a * a]))})}{@c{${root(a)}}${root(-a)}}`, 'Factor with the cube and square patterns, then cancel.'], [t`\frac{${3 * a * a}}{${2 * a}} = ${tx(v)}`, 'Substitute.']], check: ['limit', `(${c})/(${s})`, `${a}`],
  };
});
const conjugate = family('conjugate', (r) => [r.int(2, 6), r.int(-3, 8)], (s, k) => {
  const a = s * s - k;
  const u = poly([1, k]);
  return {
    q: t`Find $${lim(a)} \frac{\sqrt{${u}} - ${s}}{${poly([1, -a])}}$.`, a: num(fr(1, 2 * s)),
    h: ['Nothing factors while the root is there. What removes a square root from a difference?', t`Multiply top and bottom by the conjugate $\sqrt{${u}} + ${s}$.`],
    s: [[t`\frac{(${u}) - ${s * s}}{(${poly([1, -a])})(\sqrt{${u}} + ${s})}`, 'The top becomes a difference of squares.'], [t`\frac{@c{${poly([1, -a])}}}{@c{(${poly([1, -a])})}(\sqrt{${u}} + ${s})}`, 'The hidden factor appears and cancels.'], [t`\frac{1}{${s} + ${s}} = \frac{1}{${2 * s}}`, 'Substitute.']],
    check: ['limit', `(sqrt(${u}) - ${s})/(x - (${a}))`, `${a}`],
  };
});
const conjugateFlip = family('conjugate', (r) => [r.int(2, 6), r.int(1, 4)], (s, m) => ({
  q: t`Find $${lim(s * s)} \frac{${poly([m, -m * s * s])}}{\sqrt{x} - ${s}}$.`, a: num(2 * m * s),
  h: ['Here the root is in the denominator. The same trick works.', t`Multiply top and bottom by $\sqrt{x} + ${s}$, or see $x - ${s * s}$ as a difference of squares.`],
  s: [[t`\frac{${m === 1 ? '' : m}@c{(\sqrt{x} - ${s})}(\sqrt{x} + ${s})}{@c{\sqrt{x} - ${s}}}`, t`Because $x - ${s * s} = (\sqrt{x} - ${s})(\sqrt{x} + ${s})$.`], [t`${m === 1 ? '' : m}(${s} + ${s}) = ${2 * m * s}`, 'Substitute.']], check: ['limit', `(${m}x - ${m * s * s})/(sqrt(x) - ${s})`, `${s * s}`],
}));
const reciprocal = family('fractions', (r) => [nz(r, -6, 6), r.int(1, 5)], (a, k) => ({
  q: t`Find $${lim(a)} \frac{\frac{${k}}{x} - \frac{${k}}{${a}}}{${poly([1, -a])}}$.`, a: num(fr(-k, a * a)),
  h: ['A fraction inside a fraction hides the cancellation.', t`Combine the top over the common denominator $${a}x$.`],
  s: [[t`\frac{\;\frac{${k}(${a} - x)}{${a}x}\;}{${poly([1, -a])}}`, 'Write the top as one fraction.'], [t`\frac{@s{-}${k}@c{(${poly([1, -a])})}}{${a}x@c{(${poly([1, -a])})}}`, t`Since $${a} - x = -(${poly([1, -a])})$, the factor cancels and leaves a minus sign.`], [t`-\frac{${k}}{${a * a}} = ${tx(fr(-k, a * a))}`, 'Substitute.']],
  check: ['limit', `(${k}/x - (${k})/(${a}))/(x - (${a}))`, `${a}`],
}));
const quotient = family('fractions', (r) => [nz(r, -5, 6), r.int(1, 4)], (a, m) => ({
  q: t`Find $${lim(0, '', 'h')} \frac{${m === 1 ? '' : m}(${a} + h)^2 - ${m * a * a}}{h}$.`, a: num(2 * a * m),
  h: ['Expand before anything else.', t`$(${a} + h)^2 = ${a * a} ${sg(2 * a)}h + h^2$.`],
  s: [[t`\frac{@c{${m * a * a}} ${sg(2 * a * m)}h + ${m === 1 ? '' : m}h^2 @c{- ${m * a * a}}}{h}`, 'The constants cancel.'], [t`\frac{@c{h}(${2 * a * m} + ${m === 1 ? '' : m}h)}{@c{h}}`, 'Every remaining term has a factor of h.'], [t`\to ${2 * a * m}`, 'Let h go to 0. This is the slope of a parabola, as you will see in Unit 2.']],
  check: ['limit', `(${m}(${a} + h)^2 - ${m * a * a})/h`, '0', undefined, 'h'],
}));
const cancelIdeas = one('factor', {
  q: t`A student writes $\frac{x^2 - 9}{x - 3} = x + 3$. When is this equation true, and why may we use it to find $\lim_{x \to 3}$?`,
  a: pick(t`It holds for every $x \ne 3$, and the limit never uses $x = 3$`, t`It holds for every $x$, because the factor cancels`, t`It never holds, but the limits happen to agree`, t`It holds only at $x = 3$, where both sides equal 6`),
  h: ['Check both sides at one ordinary value, then at 3.', t`At $x = 3$ the left side is $\frac{0}{0}$ and the right side is 6.`],
  s: [[t`x \ne 3:\; \frac{(x - 3)(x + 3)}{x - 3} = x + 3`, 'Canceling divides by $x - 3$, which is allowed only when it is not zero.'], [t`x \to 3 \text{ means } x \ne 3`, 'The limit looks only at inputs where the two sides agree, so the limits are equal.']],
});

// --------------------------------------------------------------------- squeeze

const bounds = family('bounds', (r) => [r.int(-3, 4), r.int(1, 9), r.int(1, 5)], (a, L, k) => {
  const u = a === 0 ? 'x^2' : `${root(a)}^2`;
  const K = k === 1 ? '' : k;
  return {
    q: t`For $x$ near ${a}, $${L} - ${K}${tx(u)} \le f(x) \le ${L} + ${K}${tx(u)}$. Find $${lim(a)} f(x)$.`, a: num(L),
    h: ['You do not need a formula for $f$. Look at the bounds.', t`What happens to $${tx(u)}$ as $x \to ${a}$?`],
    s: [[t`${lim(a)} (${L} \pm ${K}${tx(u)}) = ${L}`, 'Both bounds tend to the same number.'], [t`${lim(a)} f(x) = ${L}`, 'By the Squeeze Theorem.']], check: ['limit', `${L} + ${k}${u}*cos(7x)`, `${a}`],
  };
});
const B = '\\';
const wiggle = family('bounds', (r) => [r.int(1, 4), r.int(1, 6), r.pick(['sin', 'cos']), r.int(-5, 5)], (n, k, fn, c) => ({
  q: t`Find $${lim(0)} \left(${c === 0 ? '' : `${c} + `}x^${2 * n} ${B}${fn}\frac{${k}}{x}\right)$.`, a: num(c),
  h: [t`The ${fn === 'sin' ? 'sine' : 'cosine'} oscillates wildly near 0, but how large can it get?`, t`Use $-1 \le ${B}${fn}\frac{${k}}{x} \le 1$ and multiply by $x^${2 * n}$, which is not negative.`],
  s: [[t`-x^${2 * n} \le x^${2 * n} ${B}${fn}\tfrac{${k}}{x} \le x^${2 * n}`, 'Multiplying by a nonnegative number keeps the order.'], [t`${lim(0)} (\pm x^${2 * n}) = 0`, 'Both bounds vanish, so the middle does too.'], [t`${c} + 0 = ${c}`, 'Add the constant.']],
  check: ['limit', `${c} + x^${2 * n}*${fn}(${k}/x)`, '0'],
}));
const sine = family('sine', (r): [number, number] => [r.int(2, 9), r.int(1, 7)], (a, b) => ({
  q: t`Find $${lim(0)} \frac{\sin ${a}x}{${b === 1 ? '' : b}x}$.`, a: num(fr(a, b)),
  h: ['The basic limit needs the angle itself in the denominator.', t`Multiply and divide by ${a} so that $${a}x$ appears below.`],
  s: [[t`\frac{${a}}{${b}} \cdot \frac{\sin ${a}x}{${a}x}`, 'Rearrange constants to match the angle.'], [t`\frac{${a}}{${b}} \cdot 1 = ${tx(fr(a, b))}`, 'The matched quotient tends to 1.']], check: ['limit', `sin(${a}x)/(${b}x)`, '0'],
}));
const sines = family('trig', (r): [number, number] => { for (;;) { const a = r.int(2, 9), b = r.int(2, 9); if (a !== b) return [a, b]; } }, (a, b) => ({
  q: t`Find $${lim(0)} \frac{\sin ${a}x}{\sin ${b}x}$.`, a: num(fr(a, b)),
  h: ['Build two copies of the basic limit.', t`Divide top and bottom by $x$.`],
  s: [[t`\frac{\frac{\sin ${a}x}{x}}{\frac{\sin ${b}x}{x}}`, 'Dividing both parts by $x$ changes nothing for $x \\ne 0$.'], [t`\frac{${a}}{${b}} = ${tx(fr(a, b))}`, t`The top tends to ${a} and the bottom to ${b}.`]], check: ['limit', `sin(${a}x)/sin(${b}x)`, '0'],
}));
const tangent = family('trig', (r): [number, number] => [r.int(1, 8), r.int(2, 7)], (a, b) => ({
  q: t`Find $${lim(0)} \frac{\tan ${a === 1 ? '' : a}x}{${b}x}$.`, a: num(fr(a, b)),
  h: ['Rewrite the tangent with sine and cosine.', t`$\frac{\tan u}{u} = \frac{\sin u}{u} \cdot \frac{1}{\cos u}$ with $u = ${a === 1 ? '' : a}x$.`],
  s: [[t`\frac{${a}}{${b}} \cdot \frac{\sin u}{u} \cdot \frac{1}{\cos u}, \quad u = ${a === 1 ? '' : a}x`, 'Separate a sine limit from a cosine that causes no trouble.'], [t`\frac{${a}}{${b}} \cdot 1 \cdot 1 = ${tx(fr(a, b))}`, 'Take each limit.']], check: ['limit', `tan(${a}x)/(${b}x)`, '0'],
}));
const cosine = family('trig', (r): [number, number] => [r.int(1, 6), r.int(1, 5)], (a, b) => ({
  q: t`Find $${lim(0)} \frac{1 - \cos ${a === 1 ? '' : a}x}{${b === 1 ? '' : b}x^2}$.`, a: num(fr(a * a, 2 * b)),
  h: ['Use the conjugate idea with $1 + \\cos$.', t`$(1 - \cos u)(1 + \cos u) = \sin^2 u$.`],
  s: [[t`\frac{\sin^2 u}{${b === 1 ? '' : b}x^2 (1 + \cos u)}, \quad u = ${a === 1 ? '' : a}x`, 'Multiply top and bottom by $1 + \\cos u$.'], [t`\left(\frac{\sin u}{x}\right)^2 \to ${a * a}`, 'A sine limit, squared.'], [t`\frac{${a * a}}{${b === 1 ? '' : t`${b} \cdot `}2} = ${tx(fr(a * a, 2 * b))}`, 'And $1 + \\cos u \\to 2$.']], check: ['limit', `(1 - cos(${a}x))/(${b}x^2)`, '0'],
}));
const squeezeProof = one('bounds', {
  q: t`Prove that $\lim_{x \to 0} x^2 \sin\frac{1}{x} = 0$. Put the steps in order.`,
  a: proof([t`For every $x \ne 0$, $-1 \le \sin\frac{1}{x} \le 1$.`, t`Since $x^2 \ge 0$, multiplying gives $-x^2 \le x^2 \sin\frac{1}{x} \le x^2$.`, t`Both $-x^2$ and $x^2$ tend to 0 as $x \to 0$.`, t`By the Squeeze Theorem, $x^2 \sin\frac{1}{x} \to 0$.`],
    [t`$\lim_{x \to 0} \sin\frac{1}{x} = 0$.`, t`By the product law, the limit is $0 \cdot \lim_{x \to 0} \sin\frac{1}{x}$.`]),
  h: ['Start from what is always true about a sine.', t`Begin with $-1 \le \sin\frac{1}{x} \le 1$. Two of the statements rely on a limit that does not exist.`],
  s: [[t`-1 \le \sin\tfrac{1}{x} \le 1`, 'A bound that never fails.'], [t`-x^2 \le x^2 \sin\tfrac{1}{x} \le x^2`, 'Multiply by a nonnegative factor.'], [t`\pm x^2 \to 0 \;\Rightarrow\; x^2 \sin\tfrac{1}{x} \to 0`, 'Squeeze. The product law is not available, because $\\sin\\frac{1}{x}$ has no limit at 0.']],
});

// -------------------------------------------------------------------- infinity

const pole = family('poles', (r) => [r.int(-4, 5), nz(r, -6, 6), r.int(1, 2), r.int(0, 1)], (a, k, n, side) => {
  const sign = (n === 2 || side === 1 ? 1 : -1) * Math.sign(k);
  const d = n === 1 ? poly([1, -a]) : `${root(a)}^2`;
  return {
    q: t`Find $${lim(a, side ? '+' : '-')} \frac{${k}}{${tx(d)}}$. Type inf or -inf for an infinite limit.`, a: num(sign > 0 ? 'inf' : '-inf'),
    h: ['The size is clear: the denominator tends to 0. The question is the sign.', t`Try $x = ${round(a + (side ? 0.1 : -0.1))}$. Is the denominator positive or negative?`],
    s: [[t`x \to ${a}^{${side ? '+' : '-'}} \Rightarrow ${tx(d)} \to 0^{${n === 2 || side ? '+' : '-'}}`, n === 2 ? 'A square is never negative.' : `On this side the denominator is ${side ? 'positive' : 'negative'}.`], [t`\frac{${k}}{0^{${n === 2 || side ? '+' : '-'}}} \to ${sign > 0 ? '' : '-'}\infty`, 'Combine it with the sign of the top.']],
    check: ['limit', `${k}/${n === 1 ? `(${d})` : d}`, `${a}`, side ? '+' : '-'],
  };
});
const ends = family('ends', (r) => [r.int(0, 2), nz(r, -6, 6), r.int(1, 6), r.int(-5, 5), r.int(1, 7)], (gap, a, b, c, d) => {
  const top = gap === 0 ? poly([a, c, 1]) : gap === 1 ? poly([a, c]) : poly([a, c, 0, 1]);
  const bot = poly([b, 0, d]);
  const v = gap === 0 ? fr(a, b) : gap === 1 ? '0' : a > 0 ? 'inf' : '-inf';
  return {
    q: t`Find $${lim('inf')} \frac{${tx(top)}}{${tx(bot)}}$. Type inf or -inf for an infinite limit.`, a: num(v),
    h: ['Compare the highest powers on top and bottom.', t`Divide every term by $x^2$, the highest power in the denominator.`],
    s: [[gap === 0 ? t`\frac{${a} + \cdots}{${b} + \cdots}` : gap === 1 ? t`\frac{\frac{${a}}{x} + \cdots}{${b} + \cdots}` : t`\frac{${a}x + \cdots}{${b} + \cdots}`, 'After dividing, every dotted term tends to 0 or is outgrown.'], [t`\to ${tx(v)}`, gap === 0 ? 'Equal degrees: the ratio of leading coefficients.' : gap === 1 ? 'The bottom has the higher degree, so it wins.' : 'The top has the higher degree, so the quotient grows. Its sign comes from the leading coefficients.']],
    check: ['limit', `(${top})/(${bot})`, 'inf'],
  };
});
const horizontal = family('ends', (r) => [nz(r, -8, 8), r.int(1, 5), r.int(-6, 6), r.int(1, 9)], (a, b, c, d) => {
  const [top, bot] = [poly([a, c]), poly([b, d])];
  return {
    q: t`Give the equation of the horizontal asymptote of $y = \frac{${top}}{${bot}}$.`, a: eqn(`y = ${fr(a, b)}`),
    h: ['A horizontal asymptote is the height the graph settles at far away.', t`Find $${lim('inf')} \frac{${top}}{${bot}}$.`],
    s: [[t`${lim('inf')} \frac{${a} + \frac{${c}}{x}}{${b} + \frac{${d}}{x}} = ${tx(fr(a, b))}`, 'Divide by $x$.'], [t`y = ${tx(fr(a, b))}`, 'The limit at minus infinity is the same, so one line serves both ends.']],
    check: () => Math.abs((a * 1e9 + c) / (b * 1e9 + d) - a / b) < 1e-6,
  };
});
const rootEnd = family('roots', (r) => [r.int(1, 5), r.int(1, 9), r.int(1, 6), r.int(-5, 5), r.int(0, 1)], (a, k, b, c, right) => {
  const top = `sqrt(${poly([a * a, 0, k])})`;
  const bot = poly([b, c]);
  return {
    q: t`Find $${lim(right ? 'inf' : '-inf')} \frac{${tx(top)}}{${tx(bot)}}$.`, a: num(fr(right ? a : -a, b)),
    h: [t`$\sqrt{x^2} = |x|$. What is $|x|$ on this side?`, t`Factor $x^2$ out of the root: $${tx(top)} = |x|\sqrt{${a * a} + \frac{${k}}{x^2}}$.`],
    s: [[t`\frac{|x|\sqrt{${a * a} + \frac{${k}}{x^2}}}{x\left(${b} + \frac{${c}}{x}\right)}`, 'Pull the leading behavior out of both parts.'], [right ? t`\frac{|x|}{x} = 1` : t`\frac{|x|}{x} = @s{-1}`, right ? 'For positive $x$, $|x| = x$.' : 'For negative $x$, $|x| = -x$. This is where the sign flips.'], [t`${right ? '' : '-'}\frac{\sqrt{${a * a}}}{${b}} = ${tx(fr(right ? a : -a, b))}`, 'The small terms vanish.']],
    check: ['limit', `${top}/(${bot})`, right ? 'inf' : '-inf'],
  };
});
const conjugateEnd = family('roots', (r) => [nz(r, -8, 8)], (b) => ({
  q: t`Find $${lim('inf')} \left(\sqrt{x^2 ${sg(b)}x} - x\right)$.`, a: num(fr(b, 2)),
  h: [t`This is $\infty - \infty$, which can be anything. Turn it into a quotient.`, t`Multiply by $\frac{\sqrt{x^2 ${sg(b)}x} + x}{\sqrt{x^2 ${sg(b)}x} + x}$.`],
  s: [[t`\frac{(x^2 ${sg(b)}x) - x^2}{\sqrt{x^2 ${sg(b)}x} + x} = \frac{${b}x}{\sqrt{x^2 ${sg(b)}x} + x}`, 'The conjugate removes the difference.'], [t`\frac{${b}}{\sqrt{1 ${sg(b)}\cdot\frac{1}{x}} + 1}`, 'Divide top and bottom by $x$, which is positive.'], [t`\to \frac{${b}}{2} = ${tx(fr(b, 2))}`, 'Take the limit.']], check: ['limit', `sqrt(x^2 + (${b})x) - x`, 'inf'],
}));
const asymptoteIdeas = one('poles', {
  q: t`$f(x) = \frac{(x - 2)(x + 1)}{(x - 2)(x - 3)}$. Which description of its vertical asymptotes is right, and why?`,
  a: pick(t`Only $x = 3$. At $x = 2$ the factor cancels, so the limit there is finite`, t`$x = 2$ and $x = 3$, because both make the denominator zero`, t`Only $x = 2$, because it makes both parts zero`, t`None, because the function is a quotient of polynomials`),
  h: ['A zero denominator is a warning, not a verdict. Find the limit at each candidate.', t`At $x = 2$, cancel first: $f(x) = \frac{x + 1}{x - 3}$ for $x \ne 2$.`],
  s: [[t`\lim_{x \to 2} f(x) = \frac{3}{-1} = -3`, 'Finite, so there is a hole at 2.'], [t`\lim_{x \to 3^+} f(x) = \infty`, 'The top tends to 4 and the bottom to 0, so there is a wall at 3.']],
});

// ------------------------------------------------------------------ continuity

const repair = family('repair', (r): [number, number] => { for (;;) { const a = nz(r, -5, 6), b = r.int(-6, 6); if (a !== b) return [a, b]; } }, (a, b) => {
  const top = poly([1, -a - b, a * b]);
  return {
    q: t`What value of $f(${a})$ makes $f(x) = \frac{${tx(top)}}{${poly([1, -a])}}$ continuous at $x = ${a}$?`, a: num(a - b),
    h: ['Continuity asks for the value to equal the limit.', t`Factor the top: one factor is $${root(a)}$.`],
    s: [[t`\frac{@c{${root(a)}}${root(b)}}{@c{${poly([1, -a])}}} = ${poly([1, -b])}`, 'Cancel, since $x$ only approaches the point.'], [t`f(${a}) = ${a - b}`, 'Fill the hole with the limit.']], check: ['limit', `(${top})/(${root(a)})`, `${a}`],
  };
});
const glue = family('repair', (r) => [nz(r, -3, 4), r.int(1, 4), r.int(-5, 5)], (a, m, b) => {
  const v = fr(m * a + b, a * a);
  return {
    q: t`Find $k$ so that $f(x) = ${cases([t`kx^2`, t`x \le ${a}`], [poly([m, b]), t`x > ${a}`])}$ is continuous everywhere.`, a: num(v),
    h: ['Each piece is continuous by itself. Only the seam matters.', t`At $x = ${a}$ the left piece gives $${a * a}k$ and the right piece tends to $${m * a + b}$.`],
    s: [[t`${a * a}k = ${m * a + b}`, 'The pieces must meet.'], [t`k = ${tx(v)}`, 'Solve.']], check: ['zeros', `${a * a}x - (${m * a + b})`],
  };
});
const KINDS = ['removable', 'jump', 'infinite'] as const;
const classify = family('classify', (r): [number, number, number] => [r.int(0, 2), nz(r, -4, 5), r.int(6, 9)], (k, a, b) => {
  const rule = [t`\frac{${tx(poly([1, -a - b, a * b]))}}{${poly([1, -a])}}`, t`\frac{|${poly([1, -a])}|}{${poly([1, -a])}} + ${b}`, t`\frac{${poly([1, b])}}{${poly([1, -a])}}`][k]!;
  const name = (i: number) => ['Removable: the limit exists', 'Jump: the one-sided limits differ', 'Infinite: the outputs grow without bound'][i]!;
  return {
    q: t`What kind of discontinuity does $f(x) = ${rule}$ have at $x = ${a}$?`, a: pick(name(k), ...[0, 1, 2].filter((i) => i !== k).map(name), 'None: it is continuous there'),
    h: ['Find the limit from each side.', [t`The top is zero at $x = ${a}$ too. Factor it.`, t`The quotient $\frac{|u|}{u}$ is either 1 or $-1$.`, t`At $x = ${a}$ the top is $${a + b}$ and the bottom is 0.`][k]!],
    s: [[[t`${lim(a)} f(x) = ${a - b}`, t`${lim(a, '-')} f = ${b - 1}, \quad ${lim(a, '+')} f = ${b + 1}`, t`${lim(a, '+')} f(x) = \infty`][k]!, `So it is ${KINDS[k]}.`]],
  };
});
const where = family('where', (r): [number, number] => { const a = r.int(-6, 3); return [a, a + r.int(1, 6)]; }, (a, b) => ({
  q: t`On what set is $f(x) = \frac{\sqrt{${poly([1, -a])}}}{${poly([1, -b])}}$ continuous? Use interval notation.`, a: iv(`[${a}, ${b}) U (${b}, inf)`),
  h: ['Functions built from roots and quotients are continuous wherever they are defined.', t`You need $${poly([1, -a])} \ge 0$ and $${poly([1, -b])} \ne 0$.`],
  s: [[t`x \ge ${a}`, 'The root needs a nonnegative input.'], [t`x \ne ${b}`, 'The denominator must not be zero.'], [t`[${a}, ${b}) \cup (${b}, \infty)`, 'Combine both conditions.']], check: ['where', (x) => x >= a && x !== b],
}));
const ivt = family('ivt', (r): [number, number] => { for (;;) { const p = r.int(1, 4), n = r.int(1, 3); if (n ** 3 + p * n !== 0) return [p, n]; } }, (p, n) => {
  const lo = n ** 3 + p * n, hi = (n + 1) ** 3 + p * (n + 1);
  const c = Math.floor((lo + hi) / 2);
  const f = poly([1, 0, p, -c]);
  const opt = (k: number) => t`$[${k}, ${k + 1}]$`;
  return {
    q: t`The polynomial $f(x) = ${tx(f)}$ is continuous. On which interval does the Intermediate Value Theorem guarantee a root?`, a: pick(opt(n), opt(n - 1), opt(n + 1), opt(n + 2)),
    h: ['Look for a sign change.', t`Compute $f$ at whole numbers, starting with $f(${n - 1})$.`],
    s: [[t`f(${n}) = ${lo - c} < 0, \quad f(${n + 1}) = ${hi - c} > 0`, 'The signs differ.'], [t`f(c) = 0 \text{ for some } c \in (${n}, ${n + 1})`, 'A continuous function cannot get from negative to positive without crossing zero.']],
    check: () => lo - c < 0 && hi - c > 0 && (n - 1) ** 3 + p * (n - 1) - c < 0,
  };
});
const ivtProof = one('ivt', {
  q: t`Prove that $\cos x = x$ has a solution in $[0, 1]$. Put the steps in order.`,
  a: proof([t`Let $g(x) = \cos x - x$.`, t`$g$ is continuous on $[0, 1]$, as a difference of continuous functions.`, t`$g(0) = 1 > 0$ and $g(1) = \cos 1 - 1 < 0$.`, t`By the Intermediate Value Theorem, $g(c) = 0$ for some $c$ in $(0, 1)$.`, t`Then $\cos c = c$.`],
    [t`Since $g(0) \ne g(1)$, $g$ has a root.`, t`Solving $\cos x = x$ algebraically gives $x = \cos^{-1} x$.`]),
  h: ['Turn “two things are equal” into “one thing is zero”.', t`Define $g(x) = \cos x - x$, then check the hypotheses of the theorem before using it.`],
  s: [[t`g(x) = \cos x - x`, 'A root of $g$ is a solution.'], [t`g(0) = 1 > 0 > \cos 1 - 1 = g(1)`, 'Continuity and a sign change.'], [t`g(c) = 0 \Rightarrow \cos c = c`, 'The theorem gives the root. Different end values alone would not: zero must lie between them.']],
});

// --------------------------------------------------------------- epsilon-delta

const linear = family('linear', (r) => [nz(r, -6, 6), r.int(-5, 5), r.int(-3, 4), r.pick([1, 2, 3, 5]), r.pick([1, 10, 100])], (m, b, a, p, q) => {
  const e = String(p / q);
  return {
    q: t`$${lim(a)} (${poly([m, b])}) = ${m * a + b}$. For $\varepsilon = ${e}$, what is the largest $\delta$ that works?`, a: num(fr(p, q * Math.abs(m))),
    h: ['Write the output error in terms of the input distance.', t`$|(${poly([m, b])}) - ${m * a + b < 0 ? `(${m * a + b})` : m * a + b}| = ${Math.abs(m)}\,|${poly([1, -a])}|$.`],
    s: [[t`${Math.abs(m)}|${poly([1, -a])}| < ${e}`, 'The error must stay below epsilon.'], [t`|${poly([1, -a])}| < \frac{${e}}{${Math.abs(m)}}`, 'Divide by the size of the slope.'], [t`\delta = ${tx(fr(p, q * Math.abs(m)))}`, 'Anything larger lets the graph escape.']],
    check: () => { const d = p / (q * Math.abs(m)); const err = (h: number) => Math.abs(m * h); return err(d * 0.999) < p / q && err(d * 1.001) > p / q; },
  };
});
const divisor = family('linear', (r) => [nz(r, -9, 9), r.int(1, 8), r.int(1, 6)], (m, b, a) => ({
  q: t`To prove $${lim(a)} (${poly([m, b])}) = ${m * a + b}$ we choose $\delta = \frac{\varepsilon}{k}$. What is the smallest $k$ that works for every $\varepsilon$?`, a: num(Math.abs(m)),
  h: ['How much does this function stretch a small input change?', t`$|f(x) - L| = ${Math.abs(m)}\,|${poly([1, -a])}|$.`],
  s: [[t`|f(x) - L| = ${Math.abs(m)}|${poly([1, -a])}| < ${Math.abs(m)}\delta`, 'The slope is the stretch factor.'], [t`${Math.abs(m)}\delta \le \varepsilon \iff \delta \le \frac{\varepsilon}{${Math.abs(m)}}`, 'So divide by the size of the slope.']], check: ['same', `abs(${m})`],
}));
const square = family('curved', (r): [number, number] => { const a = r.int(1, 5); return [a, r.int(1, Math.min(2 * a - 1, 9))]; }, (a, e) => {
  const up = a * a + e;
  return {
    q: t`$${lim(a)} x^2 = ${a * a}$. For $\varepsilon = ${e}$, what is the largest $\delta$ that works? Give an exact value.`, a: num(`sqrt(${up}) - ${a}`),
    h: ['The parabola escapes the band on one side sooner than the other. Which side is steeper?', t`Solve $x^2 = ${up}$ and $x^2 = ${a * a - e}$, then take the smaller distance from ${a}.`],
    s: [[t`${a * a - e} < x^2 < ${up}`, 'Stay inside the band.'], [t`\sqrt{${a * a - e}} < x < \sqrt{${up}}`, 'Take roots, since $x$ is positive here.'], [t`\delta = \min(${a} - \sqrt{${a * a - e}},\; \sqrt{${up}} - ${a}) = \sqrt{${up}} - ${a}`, 'The curve is steeper on the right, so the right side is the tighter limit.']],
    check: () => { const d = Math.sqrt(up) - a; const ok = (h: number) => Math.abs((a + h) ** 2 - a * a) < e; return ok(d * 0.999) && ok(-d * 0.999) && !ok(d * 1.001); },
  };
});
const rooted = family('curved', (r): [number, number] => { const s = r.int(2, 6); return [s, r.int(1, s - 1)]; }, (s, e) => ({
  q: t`$${lim(s * s)} \sqrt{x} = ${s}$. For $\varepsilon = ${e}$, what is the largest $\delta$ that works?`, a: num(s * s - (s - e) ** 2),
  h: ['Find the inputs where the root leaves the band.', t`Solve $\sqrt{x} = ${s - e}$ and $\sqrt{x} = ${s + e}$.`],
  s: [[t`${s - e} < \sqrt{x} < ${s + e} \iff ${(s - e) ** 2} < x < ${(s + e) ** 2}`, 'Square everything.'], [t`\delta = \min(${s * s - (s - e) ** 2},\; ${(s + e) ** 2 - s * s}) = ${s * s - (s - e) ** 2}`, 'Take the smaller distance. The root is steeper on the left.']],
  check: () => { const d = s * s - (s - e) ** 2; const ok = (h: number) => Math.abs(Math.sqrt(s * s + h) - s) < e; return ok(-d * 0.999) && ok(d * 0.999) && !ok(-d * 1.001); },
}));
const meaning = bank('meaning', [
  { q: t`In the definition of $\lim_{x \to a} f(x) = L$, which is chosen first?`, a: pick(t`$\varepsilon$, and then $\delta$ may depend on it`, t`$\delta$, and then $\varepsilon$ may depend on it`, 'Both at once, independently', t`$x$, and then both`),
    h: ['Think of the game: who issues the challenge?', t`The definition starts “for every $\varepsilon > 0$ there is a $\delta > 0$”.`], s: [[t`\forall \varepsilon > 0\; \exists \delta > 0`, 'The order of the words is the order of the moves.']] },
  { q: t`A certain $\delta$ works for a given $\varepsilon$. Which other $\delta$ must work for the same $\varepsilon$?`, a: pick(t`Every smaller positive $\delta$`, t`Every larger $\delta$`, t`Only $\delta = \varepsilon$`, 'No other value'),
    h: ['A smaller cyan band lies inside the bigger one.', 'If every input in the wide band behaves, what about inputs in a narrower band?'], s: [[t`|x - a| < \delta' < \delta`, 'Any input this close was already covered.']] },
  { q: t`What does it take to show that $\lim_{x \to a} f(x) = L$ is false?`, a: pick(t`One $\varepsilon$ for which no $\delta$ works`, t`One $\delta$ that fails for some $\varepsilon$`, t`Every $\varepsilon$ must fail`, t`A point where $f(x) = L$`),
    h: ['Negate “for every … there is …”.', t`The opposite of “every $\varepsilon$ has a $\delta$” is “some $\varepsilon$ has none”.`], s: [[t`\exists \varepsilon > 0\; \forall \delta > 0:\; \text{some } x \text{ escapes}`, 'A single unbeatable challenge is enough.']] },
]);
const linearProof = one('linear', {
  q: t`Prove that $\lim_{x \to 2} (3x - 1) = 5$. Put the steps in order.`,
  a: proof([t`Let $\varepsilon > 0$ be given.`, t`Choose $\delta = \frac{\varepsilon}{3}$.`, t`Suppose $0 < |x - 2| < \delta$.`, t`Then $|(3x - 1) - 5| = 3|x - 2|$.`, t`This is less than $3\delta = \varepsilon$.`],
    [t`Let $\delta > 0$ be given.`, t`Choose $\varepsilon = 3\delta$.`]),
  h: ['The challenge comes first, then your reply, then the check.', t`Start with “Let $\varepsilon > 0$ be given”. The two extra cards have the roles reversed.`],
  s: [[t`\varepsilon > 0`, 'Accept any challenge.'], [t`\delta = \tfrac{\varepsilon}{3}`, 'Answer it.'], [t`|(3x - 1) - 5| = 3|x - 2| < 3\delta = \varepsilon`, 'Verify that the answer works.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'intuitive-limits': {
    families: { table, sides, moved, match, absolute, ideas: readIdeas },
    tiers: [
      [table(2, 3, 5), table(-1, -2, 4), moved(1, 2, 0, 9), sides(1, 2, 1, -1, 4, 2)],
      [sides(2, 1, 3, 3, -2, 0), sides(2, 1, 3, 3, -2, 2), absolute(0, 1, 1), absolute(3, 2, 2), moved(-2, 1, 3, 12), match(2, 3, 4)],
      [match(3, 4, -3), sides(-1, -2, 1, 3, 5, 2), readIdeas(0)],
    ],
  },
  'limit-laws': {
    families: { direct, laws, factor, cubes, conjugate, conjugateFlip, reciprocal, quotient },
    tiers: [
      [direct(2, 1, 3, 1), laws(3, 2, 2, 1), factor(2, -3, 1), quotient(3, 1)],
      [factor(-1, 4, 2), cubes(2), conjugate(2, 3), conjugateFlip(3, 1), reciprocal(2, 1), direct(-1, 3, -2, 2)],
      [conjugate(5, -2), reciprocal(-3, 4), cancelIdeas],
    ],
  },
  squeeze: {
    families: { bounds, wiggle, sine, sines, tangent, cosine },
    tiers: [
      [bounds(0, 4, 1), sine(5, 1), wiggle(1, 1, 'cos', 0), sine(3, 2)],
      [bounds(2, 6, 3), sines(4, 7), tangent(3, 5), wiggle(2, 3, 'sin', 5), cosine(1, 1), sine(7, 4)],
      [cosine(3, 2), sines(9, 6), squeezeProof],
    ],
  },
  infinity: {
    families: { pole, ends, horizontal, root: rootEnd, conjugate: conjugateEnd },
    tiers: [
      [pole(2, 3, 1, 1), pole(2, 3, 1, 0), ends(0, 4, 2, 1, 5), ends(1, 5, 3, -2, 1)],
      [pole(-1, -4, 2, 1), horizontal(3, 2, -5, 1), ends(2, -2, 5, 3, 4), rootEnd(3, 2, 1, 4, 1), rootEnd(3, 2, 1, 4, 0), ends(0, -5, 4, 0, 3)],
      [conjugateEnd(6), rootEnd(2, 7, 5, -1, 0), asymptoteIdeas],
    ],
  },
  continuity: {
    families: { repair, glue, classify, where, ivt },
    tiers: [
      [classify(0, 2, 6), classify(1, 3, 6), repair(3, -3), where(1, 4)],
      [classify(2, -2, 7), glue(2, 3, 2), repair(-2, 5), ivt(1, 1), where(-3, 0), glue(-1, 2, 7)],
      [ivt(2, 2), glue(3, 1, -5), ivtProof],
    ],
  },
  'epsilon-delta': {
    families: { linear, divisor, square, rooted, meaning },
    tiers: [
      [linear(2, 1, 1, 1, 10), linear(5, -3, 2, 1, 1), meaning(0), divisor(4, 1, 3)],
      [linear(-3, 4, 1, 3, 10), meaning(1), rooted(3, 1), square(2, 1), divisor(-7, 2, 1), linear(4, 0, -2, 1, 100)],
      [square(3, 2), meaning(2), linearProof],
    ],
  },
};
