import { bank, co, eqn, ex, family, fr, num, nz, one, pick, poly, proof, set, sg, t, tup, tx, type ExerciseSet } from '../../authoring';
import { exact } from '../../trig/values';

const P = (c: number[], v = 'x') => tx(poly(c, v));
const at = (c: number[], x: number) => c.reduce((s, k) => s * x + k, 0);
const dpoly = (c: number[]) => c.slice(0, -1).map((k, i) => k * (c.length - 1 - i));
const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);
const POS = { domain: { x: [0.3, 5] as [number, number] } };

// ----------------------------------------------------------------- definition

const quotient = family('quotient', (r) => [nz(r, -5, 5), r.int(-6, 6), r.int(-9, 9)], (a, b, c) => ({
  q: t`Let $f(x) = ${P([a, b, c])}$. Simplify $\frac{f(x+h) - f(x)}{h}$ until no fraction is left.`, a: ex(`${poly([2 * a, b])} ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}h`, { variables: ['x', 'h'] }), h: ['Replace every $x$ by $(x + h)$ and expand.', t`The terms without $h$ cancel: $\frac{${2 * a}xh ${sg(a)}h^2 ${b ? `${sg(b)}h` : ''}}{h}$.`], s: [[t`${a}(x+h)^2 - ${paren(a)}x^2 = ${2 * a}xh ${sg(a)}h^2`, 'The squares cancel.'], [t`\frac{h(${2 * a}x ${sg(a)}h ${b ? sg(b) : ''})}{h} = ${P([2 * a, b])} ${sg(a)}h`, 'Factor out $h$ and cancel.']],
  check: () => { const x = 1.3, h = 0.4, g = (u: number) => at([a, b, c], u); return Math.abs((g(x + h) - g(x)) / h - (2 * a * x + b + a * h)) < 1e-9; },
}));
const derivDef = family('limit', (r) => [nz(r, -5, 5), r.int(-6, 6), r.int(-9, 9), r.int(-4, 4)], (a, b, c, k) => ({
  q: t`Use the definition to find $f'(${k})$ for $f(x) = ${P([a, b, c])}$.`, a: num(2 * a * k + b), h: [t`Compute $\frac{f(${k} + h) - f(${k})}{h}$ and simplify.`, t`You should reach $${2 * a * k + b} ${sg(a)}h$.`], s: [[t`\frac{f(${k}+h) - f(${k})}{h} = ${2 * a * k + b} ${sg(a)}h`, 'After expanding and canceling $h$.'], [t`f'(${k}) = ${2 * a * k + b}`, 'Let $h$ go to 0.']], check: ['deriv', poly([a, b, c]), String(k)],
}));
const recip = family('limit', (r): [number, number, number] => { for (;;) { const c = nz(r, -6, 6), k = r.int(-4, 5), a = r.int(-4, 4); if (k + a !== 0) return [c, a, k]; } }, (c, a, k) => ({
  q: t`Use the definition to find $f'(${k})$ for $f(x) = \frac{${c}}{x${a ? ` ${sg(a)}` : ''}}$.`, a: num(fr(-c, (k + a) ** 2)), h: ['Combine the two fractions in the numerator first.', t`$\frac{1}{h}\left(\frac{${c}}{${k + a}+h} - \frac{${c}}{${k + a}}\right) = \frac{${-c}}{${paren(k + a)}(${k + a}+h)}$.`], s: [[t`\frac{${c} \cdot ${paren(k + a)} - ${paren(c)}(${k + a}+h)}{h \cdot ${paren(k + a)}(${k + a}+h)} = \frac{${-c}}{${paren(k + a)}(${k + a}+h)}`, 'Common denominator. The factor $h$ cancels.'], [t`h \to 0: \; ${tx(fr(-c, (k + a) ** 2))}`, 'Now $h = 0$ is harmless.']], check: ['deriv', `${c}/(x + ${paren(a)})`, String(k)],
}));
const tangentLine = family('tangent', (r) => [nz(r, -3, 3), r.int(-5, 5), r.int(-6, 6), r.int(-3, 3)], (a, b, c, k) => {
  const y = at([a, b, c], k), m = 2 * a * k + b, L = poly([m, y - m * k]);
  return { q: t`Find the tangent line to $y = ${P([a, b, c])}$ at $x = ${k}$.`, a: eqn(`y = ${L}`), h: ['You need a point and a slope.', t`The point is $(${k}, ${y})$ and the slope is ${m}.`], s: [[t`f(${k}) = ${y}, \quad f'(${k}) = ${m}`, 'Height and slope.'], [t`y = ${y} ${sg(m)}(x ${sg(-k)}) = ${tx(L)}`, 'Point-slope form.']], check: () => { const g = (x: number) => at([a, b, c], x) - (m * x + y - m * k); return Math.abs(g(k)) < 1e-9 && Math.abs((g(k + 1e-5) - g(k - 1e-5)) / 2e-5) < 1e-6; } };
});
const HIDDEN: [string, string, string, string, string][] = [
  [t`\lim_{h \to 0}\frac{(2+h)^5 - 32}{h}`, '80', 'x^5', '2', t`f(x) = x^5, \; a = 2, \; f'(x) = 5x^4`], [t`\lim_{h \to 0}\frac{\sqrt{9+h} - 3}{h}`, '1/6', 'sqrt(x)', '9', t`f(x) = \sqrt{x}, \; a = 9, \; f'(x) = \frac{1}{2\sqrt{x}}`], [t`\lim_{x \to 1}\frac{x^{10} - 1}{x - 1}`, '10', 'x^10', '1', t`f(x) = x^{10}, \; a = 1, \; f'(x) = 10x^9`],
  [t`\lim_{h \to 0}\frac{\frac{1}{4+h} - \frac{1}{4}}{h}`, '-1/16', '1/x', '4', t`f(x) = \frac{1}{x}, \; a = 4, \; f'(x) = -\frac{1}{x^2}`], [t`\lim_{h \to 0}\frac{\cos(\pi + h) + 1}{h}`, '0', 'cos(x)', 'pi', t`f(x) = \cos x, \; a = \pi, \; \text{a level tangent at the bottom}`], [t`\lim_{h \to 0}\frac{(3+h)^3 - 27}{h}`, '27', 'x^3', '3', t`f(x) = x^3, \; a = 3, \; f'(x) = 3x^2`],
];
const hidden = bank('read', HIDDEN.map(([q, v, g, a, s]) => ({ q: `This limit is a derivative $f'(a)$. Find its value: $${q}$`, a: num(v), h: ['Which function, and at which point?', `$f(x) = ${tx(g)}$ at $a = ${tx(a)}$.`], s: [[s, 'Match the limit with the definition.']], check: ['deriv', g, a] as const })));
const evenIdea = one('read', {
  q: t`$f$ is differentiable and even: $f(-x) = f(x)$. What is $f'(0)$?`, a: pick('0', '1', t`It can be any number`, t`It does not exist`), h: ['Compare the slopes on both sides of 0.', t`$\frac{f(-h) - f(0)}{-h} = -\frac{f(h) - f(0)}{h}$.`], s: [[t`f'(0) = \lim_{h \to 0}\frac{f(-h) - f(0)}{-h} = -\lim_{h \to 0}\frac{f(h) - f(0)}{h} = -f'(0)`, 'Only 0 equals its own opposite. The picture: a mirror image can meet itself smoothly only with a level tangent.']],
});

// ----------------------------------------------------------- differentiability

const oneSided = family('onesided', (r) => [r.int(1, 6), nz(r, -6, 6), r.int(-4, 4), r.int(0, 1)], (m, k, b, right) => ({
  q: t`Let $f(x) = ${co(m)}|x ${sg(-k)}|${b ? ` ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}x` : ''}$. Find the slope just to the ${right ? 'right' : 'left'} of $x = ${k}$.`, a: num((right ? m : -m) + b), h: ['Write $f$ without absolute value on that side.', t`${right ? 'Right' : 'Left'} of ${k}, $|x ${sg(-k)}| = ${right ? '' : '-'}(x ${sg(-k)})$.`], s: [[t`${right ? m : -m} ${sg(b)} = ${(right ? m : -m) + b}`, t`The absolute value contributes slope $${right ? m : -m}$. The other side has $${right ? -m : m}$, so there is a corner.`]], check: () => { const g = (x: number) => m * Math.abs(x - k) + b * x, h = right ? 1e-3 : -1e-3; return Math.abs((g(k + h) - g(k)) / h - (right ? m : -m) - b) < 1e-6; },
}));
const join = family('fit', (r) => [nz(r, -3, 3), r.int(-4, 4), nz(r, -3, 3)], (a, c, k) => {
  const m = 2 * a * k, b = a * k * k + c - m * k;
  return { q: t`Find $m$ and $b$ so that $f(x) = \begin{cases} ${P([a, 0, c])} & x \le ${k} \\ mx + b & x > ${k} \end{cases}$ is differentiable at ${k}. Give $(m, b)$.`, a: tup(m, b), h: ['Match the slopes, and match the heights.', t`Slope of the left piece at ${k}: $${2 * a} \cdot ${paren(k)} = ${m}$.`], s: [[t`m = ${m}`, 'Equal slopes.'], [t`${m} \cdot ${paren(k)} + b = ${a * k * k + c} \Rightarrow b = ${b}`, 'Equal heights. The line is the tangent of the parabola.']], check: () => m * k + b === a * k * k + c && m === 2 * a * k };
});
const KINDS: [string, string, string[], string][] = [
  [t`$f(x) = |x - 3|$ at $x = 3$`, 'Corner', ['Vertical tangent', 'Jump', 'Smooth'], t`Slopes $-1$ and 1.`], [t`$f(x) = \sqrt[3]{x}$ at $x = 0$`, 'Vertical tangent', ['Corner', 'Jump', 'Smooth'], t`$\frac{\sqrt[3]{h}}{h} = \frac{1}{\sqrt[3]{h^2}} \to \infty$ from both sides.`], [t`$f(x) = \sqrt[3]{x^2}$ at $x = 0$`, 'Cusp', ['Corner', 'Jump', 'Smooth'], t`$\frac{1}{\sqrt[3]{h}}$ goes to $-\infty$ on the left and to $\infty$ on the right.`],
  [t`$f(x) = \begin{cases} 1 & x \ge 0 \\ -1 & x < 0 \end{cases}$ at $x = 0$`, 'Jump', ['Corner', 'Cusp', 'Smooth'], 'Not continuous, so not differentiable.'], [t`$f(x) = x|x|$ at $x = 0$`, 'Smooth', ['Corner', 'Cusp', 'Vertical tangent'], t`$\frac{h|h|}{h} = |h| \to 0$ from both sides, so $f'(0) = 0$.`], [t`$f(x) = |x^2 - 4|$ at $x = 2$`, 'Corner', ['Cusp', 'Smooth', 'Jump'], t`The slopes are $-4$ and 4.`],
];
const kinds = bank('classify', KINDS.map(([q, a, w, why]) => ({ q: `What happens with ${q}?`, a: pick(a, ...w), h: ['Look at the difference quotient from the left and from the right.', 'Equal limits: smooth. Different limits: corner. Infinite: cusp or vertical tangent.'], s: [[t`\frac{f(a+h) - f(a)}{h}`, why]] })));
const howMany = family('classify', (r) => [r.int(1, 9), r.int(0, 1)], (n, two) => ({
  q: two ? t`At how many points is $f(x) = |x^2 - ${n * n}|$ not differentiable?` : t`At how many points is $f(x) = |x^2 + ${n}|$ not differentiable?`, a: num(two ? 2 : 0), h: ['Where does the inside change its sign?', two ? t`At $x = \pm ${n}$.` : t`$x^2 + ${n}$ is always positive.`], s: [[two ? t`x^2 - ${n * n} = 0 \Rightarrow x = \pm ${n}` : t`|x^2 + ${n}| = x^2 + ${n}`, two ? 'The parabola crosses the axis there with nonzero slope. Folding it up makes two corners.' : 'The absolute value does nothing, so the function is a plain parabola.']],
}));
const diffCont = one('classify', {
  q: t`Prove: if $f'(a)$ exists, then $f$ is continuous at $a$. Put the steps in order.`, a: proof([t`For $h \ne 0$ write $f(a+h) - f(a) = \frac{f(a+h) - f(a)}{h} \cdot h$.`, t`Let $h \to 0$. The first factor tends to $f'(a)$, the second to 0.`, t`By the product law, $f(a+h) - f(a) \to f'(a) \cdot 0 = 0$.`, t`So $\lim_{h \to 0} f(a+h) = f(a)$, which is continuity at $a$.`], [t`Since $f$ is continuous, the quotient has a limit.`, t`Put $h = 0$ in the difference quotient.`]),
  h: ['Start from the difference that should go to 0.', 'Multiply and divide by $h$.'], s: [[t`\frac{f(a+h) - f(a)}{h} \cdot h \to f'(a) \cdot 0`, 'The derivative must be a finite number for this step. With an infinite slope the argument breaks.']],
});

// ----------------------------------------------------------------- power rule

const polyD = family('poly', (r) => [nz(r, -6, 6), r.int(-7, 7), r.int(-9, 9), r.int(-9, 9)], (a, b, c, d) => {
  const f = [a, b, c, d], g = poly(dpoly(f));
  return { q: t`Find $f'(x)$ for $f(x) = ${P(f)}$.`, a: ex(g), h: ['Work term by term.', t`$(${co(a)}x^3)' = ${3 * a}x^2$.`], s: [[t`f'(x) = ${tx(g)}`, d ? 'The constant disappears.' : 'Exponent down as a factor, exponent minus one.']], check: ['deriv', poly(f)] };
});
const powers = family('rewrite', (r) => [r.int(1, 8), r.int(2, 5), r.int(1, 9), r.int(0, 1)], (a, n, b, s) => {
  const F = `${a}/x^${n} ${s ? '-' : '+'} ${co(b)}sqrt(x)`, G = `-${a * n}/x^${n + 1} ${s ? '-' : '+'} ${b}/(2sqrt(x))`;
  return { q: t`Find $f'(x)$ for $f(x) = ${tx(F)}$.`, a: ex(G, POS), h: ['Rewrite both terms as powers of $x$.', t`$${co(a)}x^{-${n}} ${s ? '-' : '+'} ${co(b)}x^{1/2}$.`], s: [[t`f(x) = ${co(a)}x^{-${n}} ${s ? '-' : '+'} ${co(b)}x^{1/2}`, 'Now the power rule applies.'], [t`f'(x) = -${a * n}x^{-${n + 1}} ${s ? '-' : '+'} ${tx(fr(b, 2))}x^{-1/2}`, t`This is $${tx(G)}$.`]], check: ['deriv', F] };
});
const divide = family('rewrite', (r) => [nz(r, -5, 5), nz(r, -7, 7), nz(r, -9, 9)], (a, b, c) => {
  const G = `${a} ${c < 0 ? '+' : '-'} ${Math.abs(c)}/x^2`;
  return { q: t`Find $f'(x)$ for $f(x) = \frac{${P([a, b, c])}}{x}$ without the quotient rule.`, a: ex(G, POS), h: ['Divide each term by $x$ first.', t`$f(x) = ${P([a, b])} ${sg(c)}x^{-1}$.`], s: [[t`f(x) = ${P([a, b])} ${sg(c)}x^{-1}`, 'Three easy terms.'], [t`f'(x) = ${tx(G)}`, 'Power rule.']], check: ['deriv', `(${poly([a, b, c])})/x`] };
});
const horizontal = family('horizontal', (r): [number, number, number] => { for (;;) { const p = r.int(-5, 5), q = r.int(-5, 5); if (p < q && (p + q) % 2 === 0) return [p, q, r.int(-6, 6)]; } }, (p, q, c) => {
  const f = [1, (-3 * (p + q)) / 2, 3 * p * q, c];
  return { q: t`Where does $y = ${P(f)}$ have a horizontal tangent? Give all $x$.`, a: set([p, q]), h: ['Horizontal means slope 0.', t`$y' = ${P(dpoly(f))}$.`], s: [[t`${P(dpoly(f))} = 3(${P([1, -p - q, p * q])}) = 0`, 'Set the derivative to 0 and take out 3.'], [t`x = ${p}, \; x = ${q}`, 'Factor.']], check: ['zeros', poly(dpoly(f)), -10, 10] };
});
const slopeIs = family('horizontal', (r) => [nz(r, -4, 4), r.int(-6, 6), r.int(-5, 5), r.int(-9, 9)], (a, b, k, c) => ({
  q: t`At which $x$ does $y = ${P([a, b, c])}$ have slope ${2 * a * k + b}?`, a: num(k), h: ['Set the derivative equal to that slope.', t`$${P([2 * a, b])} = ${2 * a * k + b}$.`], s: [[t`${2 * a}x = ${2 * a * k} \Rightarrow x = ${k}`, 'Solve.']], check: ['zeros', `${poly([2 * a, b])} - ${paren(2 * a * k + b)}`, -20, 20],
}));
const powerProof = one('poly', {
  q: t`Prove $(x^n)' = nx^{n-1}$ for whole numbers $n \ge 2$. Put the steps in order.`, a: proof([t`Write the quotient $\frac{(x+h)^n - x^n}{h}$.`, t`Expand: $(x+h)^n = x^n + nx^{n-1}h + h^2 \cdot R$, where $R$ is a polynomial in $x$ and $h$.`, t`Subtract $x^n$ and divide by $h$: $nx^{n-1} + h \cdot R$.`, t`Let $h \to 0$. The second term vanishes.`], [t`Put $h = 0$ in the quotient.`, t`Expand: $(x+h)^n = x^n + h^n$.`]),
  h: ['Which terms of the expansion contain $h$ only once?', 'All other terms contain $h^2$.'], s: [[t`\frac{nx^{n-1}h + h^2R}{h} = nx^{n-1} + hR \to nx^{n-1}`, 'The middle terms are what makes the derivative. Dropping them would give 0.']],
});

// ---------------------------------------------------------- product, quotient

const product = family('product', (r) => [nz(r, -4, 4), nz(r, -7, 7), nz(r, -4, 4), nz(r, -7, 7)], (a, b, c, d) => {
  const u = poly([a, 0, b]), v = poly([c, d]), G = poly([3 * a * c, 2 * a * d, b * c]);
  return { q: t`Find $f'(x)$ for $f(x) = (${tx(u)})(${tx(v)})$ with the product rule.`, a: ex(G), h: [t`$u = ${tx(u)}$ and $v = ${tx(v)}$.`, t`$u' = ${2 * a}x$ and $v' = ${c}$.`], s: [[t`${2 * a}x(${tx(v)}) + (${tx(u)}) \cdot ${paren(c)}`, 'Differentiate one factor at a time.'], [t`= ${tx(G)}`, 'Multiply out. The unsimplified form is also right.']], check: ['deriv', `(${u})(${v})`] };
});
const quotientF = family('quotient', (r): [number, number, number, number] => { for (;;) { const v = [nz(r, -6, 6), r.int(-7, 7), nz(r, -4, 4), nz(r, -7, 7)] as [number, number, number, number]; if (v[0] * v[3] - v[1] * v[2] !== 0) return v; } }, (a, b, c, d) => {
  const det = a * d - b * c, G = `${det}/(${poly([c, d])})^2`, x0 = -d / c;
  return { q: t`Find $f'(x)$ for $f(x) = \frac{${P([a, b])}}{${P([c, d])}}$.`, a: ex(G, { domain: { x: [x0 + 0.5, x0 + 6] } }), h: ['Derivative of the top times the bottom, minus the top times the derivative of the bottom.', t`Numerator: $${a}(${P([c, d])}) - ${paren(c)}(${P([a, b])})$.`], s: [[t`\frac{${a}(${P([c, d])}) - ${paren(c)}(${P([a, b])})}{(${P([c, d])})^2}`, 'Quotient rule.'], [t`= ${tx(G)}`, 'The terms with $x$ cancel.']], check: ['deriv', `(${poly([a, b])})/(${poly([c, d])})`] };
});
const quotient2 = family('quotient', (r) => [nz(r, -6, 6), r.int(1, 9)], (a, k) => {
  const G = `${a}(${k} - x^2)/(x^2 + ${k})^2`;
  return { q: t`Find $f'(x)$ for $f(x) = \frac{${co(a)}x}{x^2 + ${k}}$.`, a: ex(G), h: [t`$u' = ${a}$ and $v' = 2x$.`, t`Numerator: $${a}(x^2 + ${k}) - ${paren(a)}x \cdot 2x$.`], s: [[t`\frac{${a}(x^2 + ${k}) - ${paren(2 * a)}x^2}{(x^2 + ${k})^2} = ${tx(G)}`, 'Combine the squares above. Leave the denominator as it is.']], check: ['deriv', `${a}x/(x^2+${k})`] };
});
const table = family('table', (r) => [nz(r, -5, 5), nz(r, -4, 4), nz(r, -5, 5), nz(r, -4, 4), r.int(0, 1), r.int(1, 5)], (u, v, du, dv, div, k) => ({
  q: t`$f(${k}) = ${u}$, $f'(${k}) = ${du}$, $g(${k}) = ${v}$, $g'(${k}) = ${dv}$. Find $${div ? t`\left(\frac{f}{g}\right)'` : '(fg)\''}(${k})$.`, a: num(div ? fr(du * v - u * dv, v * v) : du * v + u * dv), h: ['Write the rule with letters first.', div ? t`$\frac{f'g - fg'}{g^2}$.` : t`$f'g + fg'$.`], s: [[div ? t`\frac{${du} \cdot ${paren(v)} - ${paren(u)} \cdot ${paren(dv)}}{${v * v}} = ${tx(fr(du * v - u * dv, v * v))}` : t`${du} \cdot ${paren(v)} + ${paren(u)} \cdot ${paren(dv)} = ${du * v + u * dv}`, 'Values are enough. You do not need the formulas of $f$ and $g$.']],
  check: () => { const F = (x: number) => u + du * x, G = (x: number) => v + dv * x, H = (x: number) => (div ? F(x) / G(x) : F(x) * G(x)); return Math.abs((H(1e-5) - H(-1e-5)) / 2e-5 - (div ? (du * v - u * dv) / (v * v) : du * v + u * dv)) < 1e-5; },
}));
const productProof = one('product', {
  q: t`Prove the product rule. Put the steps in order.`, a: proof([t`Write the quotient $\frac{u(x+h)v(x+h) - u(x)v(x)}{h}$.`, t`Subtract and add $u(x)v(x+h)$ in the numerator.`, t`Group: $\frac{u(x+h) - u(x)}{h}\,v(x+h) + u(x)\,\frac{v(x+h) - v(x)}{h}$.`, t`Let $h \to 0$ and use that $v$ is continuous, so $v(x+h) \to v(x)$.`, t`The limit is $u'(x)v(x) + u(x)v'(x)$.`], [t`Split: $\frac{u(x+h) - u(x)}{h} \cdot \frac{v(x+h) - v(x)}{h}$.`, t`Cancel $u(x)$ with $u(x+h)$.`]),
  h: ['Change only one factor at a time.', 'That needs an extra term, added and subtracted.'], s: [[t`u(x+h)v(x+h) - @g{u(x)v(x+h)} + @g{u(x)v(x+h)} - u(x)v(x)`, 'The extra term cuts the change into the two strips of the picture.']],
});

// ----------------------------------------------------------------------- trig

const basic = family('basic', (r) => [nz(r, -7, 7), nz(r, -7, 7), nz(r, -6, 6)], (a, b, c) => {
  const F = `${co(a)}sin(x) ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}cos(x) ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}x`, G = `${co(a)}cos(x) ${b < 0 ? '+' : '-'} ${co(Math.abs(b))}sin(x) ${sg(c)}`;
  return { q: t`Find $f'(x)$ for $f(x) = ${tx(F)}$.`, a: ex(G), h: ['Term by term.', t`$(\cos x)' = -\sin x$.`], s: [[t`f'(x) = ${tx(G)}`, 'Watch the sign that comes from the cosine.']], check: ['deriv', F] };
});
const TRIGS: [string, string, string, [string, string][]][] = [
  ['tan(x) + sec(x)', 'sec(x)^2 + sec(x)tan(x)', t`$(\tan x)' = \sec^2 x$ and $(\sec x)' = \sec x\tan x$.`, [[t`\sec^2 x + \sec x\tan x`, 'Two standard derivatives.']]], ['3tan(x) - 2x', '3sec(x)^2 - 2', t`$(\tan x)' = \sec^2 x$.`, [[t`3\sec^2 x - 2`, 'Term by term.']]], ['5sec(x)', '5sec(x)tan(x)', t`$(\sec x)' = \sec x\tan x$.`, [[t`5\sec x\tan x`, 'The constant stays.']]],
  ['sin(x)cos(x)', 'cos(x)^2 - sin(x)^2', 'Product rule.', [[t`\cos x\cos x + \sin x(-\sin x) = \cos^2 x - \sin^2 x`, t`This equals $\cos 2x$.`]]], ['sin(x)/(1+cos(x))', '1/(1+cos(x))', 'Quotient rule, then Pythagoras.', [[t`\frac{\cos x(1 + \cos x) + \sin^2 x}{(1 + \cos x)^2} = \frac{\cos x + 1}{(1 + \cos x)^2}`, t`$\cos^2 x + \sin^2 x = 1$.`], [t`= \frac{1}{1 + \cos x}`, 'Cancel.']]],
];
const trigs = bank('basic', TRIGS.map(([F, G, hint, s]) => ({ q: `Find $f'(x)$ for $f(x) = ${tx(F)}$.`, a: ex(G, { domain: { x: [-1.2, 1.2] } }), h: ['Which rules do you need?', hint], s, check: ['deriv', F] as const })));
const productT = family('combine', (r) => [r.int(1, 4), r.pick(['sin', 'cos'] as const), nz(r, -5, 5)], (n, f, a) => {
  const xn = n === 1 ? 'x' : `x^${n}`, dn = n === 1 ? `${a}` : `${co(a * n)}x${n === 2 ? '' : `^${n - 1}`}`, s = f === 'sin', sign = (s ? a : -a), G = `${dn === '1' ? '' : dn === '-1' ? '-' : dn}${f}(x) ${sign < 0 ? '-' : '+'} ${co(Math.abs(a))}${xn}${s ? 'cos' : 'sin'}(x)`;
  return { q: `Find $f'(x)$ for $f(x) = ${tx(`${co(a)}${xn}${f}(x)`)}$.`, a: ex(G), h: ['Product rule.', `$(\\${f} x)' = ${s ? '\\cos x' : '-\\sin x'}$.`], s: [[`f'(x) = ${tx(G)}`, 'Derivative of the first times the second, plus the first times the derivative of the second.']], check: ['deriv', `${co(a)}${xn}${f}(x)`] };
});
const atPoint = family('basic', (r) => [r.pick(['sin', 'cos', 'tan'] as const), r.pick([0, 30, 45, 60, 120, 135, 150]), r.int(2, 6)], (f, d, a) => {
  const v = f === 'sin' ? exact('cos', d)! : f === 'cos' ? exact('sin', d)! : { 0: '1', 30: '4/3', 45: '2', 60: '4', 120: '4', 135: '2', 150: '4/3' }[d]!, x = d === 0 ? '0' : fr(d, 180).replace(/^1\b/, 'pi').replace(/^(\d+)(?=\/)/, '$1pi'), neg = f === 'cos', G = `${neg ? '-' : ''}${a}*(${v})`;
  return { q: `Find the slope of $y = ${a}\\${f} x$ at $x = ${tx(x)}$, exactly.`, a: num(G), h: ['Differentiate, then put in the value.', `$y' = ${neg ? '-' : ''}${a}${f === 'tan' ? '\\sec^2' : f === 'sin' ? '\\cos' : '\\sin'} x$.`], s: [[`y'\\left(${tx(x)}\\right) = ${neg ? '-' : ''}${a} \\cdot ${v.startsWith('-') ? `\\left(${tx(v)}\\right)` : tx(v)}`, f === 'tan' ? 'The square of the secant is never negative: the tangent always rises.' : 'An exact value from the unit circle.']], check: ['deriv', `${a}${f}(x)`, x] };
});
const higher = family('higher', (r) => [r.int(5, 99), r.pick(['sin', 'cos'] as const)], (n, f) => {
  const cyc = f === 'sin' ? [t`\sin x`, t`\cos x`, t`-\sin x`, t`-\cos x`] : [t`\cos x`, t`-\sin x`, t`-\cos x`, t`\sin x`], k = n % 4;
  return { q: `What is the ${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'} derivative of $\\${f} x$?`, a: pick(`$${cyc[k]!}$`, ...cyc.filter((_, i) => i !== k).map((c) => `$${c}$`)), h: ['Write the first four derivatives. What happens then?', `The pattern repeats after 4 steps. $${n} = 4 \\cdot ${Math.floor(n / 4)} + ${k}$.`], s: [[`${cyc.join(' \\to ')} \\to ${cyc[0]!}`, `Only the remainder ${k} matters.`]] };
});
const sineProof = one('basic', {
  q: t`Derive $(\sin x)' = \cos x$. Put the steps in order.`, a: proof([t`Write the quotient $\frac{\sin(x+h) - \sin x}{h}$.`, t`Use the sum formula: $\frac{\sin x\cos h + \cos x\sin h - \sin x}{h}$.`, t`Sort: $\sin x \cdot \frac{\cos h - 1}{h} + \cos x \cdot \frac{\sin h}{h}$.`, t`Use the special limits $\frac{\cos h - 1}{h} \to 0$ and $\frac{\sin h}{h} \to 1$.`, t`The limit is $\cos x$.`], [t`Write $\sin(x+h) = \sin x + \sin h$.`, t`Use L’Hôpital’s rule on $\frac{\sin h}{h}$.`]),
  h: ['Expand the sine of a sum.', 'Sort the terms by $\\sin x$ and $\\cos x$.'], s: [[t`\sin x \cdot 0 + \cos x \cdot 1 = \cos x`, 'L’Hôpital would be circular here, because it already uses the derivative of the sine.']],
});

// -------------------------------------------------------------- exp and log

const expD = family('exp', (r) => [nz(r, -7, 7), nz(r, -6, 6), r.int(2, 5)], (a, b, n) => {
  const F = `${co(a)}e^x ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}x^${n}`, G = `${co(a)}e^x ${b < 0 ? '-' : '+'} ${Math.abs(b * n)}x${n === 2 ? '' : `^${n - 1}`}`;
  return { q: t`Find $f'(x)$ for $f(x) = ${tx(F)}$.`, a: ex(G, { domain: { x: [-3, 3] } }), h: ['One term is an exponential, the other a power.', t`$(e^x)' = e^x$ and $(x^${n})' = ${n}x^{${n - 1}}$.`], s: [[t`f'(x) = ${tx(G)}`, 'Two different rules.']], check: ['deriv', F] };
});
const baseB = family('exp', (r) => [r.int(2, 10), nz(r, -5, 5)], (b, a) => ({
  q: t`Find $f'(x)$ for $f(x) = ${co(a) === '' ? '' : co(a) === '-' ? '-' : `${a} \\cdot `}${b}^x$.`, a: ex(`${a}*${b}^x*ln(${b})`, { domain: { x: [-2, 2] } }), h: ['The base is not $e$. Which factor appears?', t`$(${b}^x)' = ${b}^x\ln ${b}$.`], s: [[t`f'(x) = ${a === 1 ? '' : a === -1 ? '-' : `${a} \\cdot `}${b}^x\ln ${b}`, t`Because $${b}^x = e^{x\ln ${b}}$.`]], check: ['deriv', `${a}*${b}^x`],
}));
const logD = family('log', (r) => [nz(r, -8, 8), nz(r, -6, 6), r.int(2, 9)], (a, b, c) => {
  const F = `${co(a)}ln(${c}x) ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}x`, G = `${a}/x ${sg(b)}`;
  return { q: t`Find $f'(x)$ for $f(x) = ${co(a)}\ln(${c}x) ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}x$.`, a: ex(G, POS), h: ['Use a logarithm law first.', t`$\ln(${c}x) = \ln ${c} + \ln x$.`], s: [[t`f'(x) = ${tx(G)}`, t`$\ln ${c}$ is a constant, so its derivative is 0.`]], check: ['deriv', F] };
});
const logB = family('log', (r) => [r.int(2, 10), r.int(1, 6)], (b, a) => ({
  q: t`Find $f'(x)$ for $f(x) = ${co(a)}\log_{${b}} x$.`, a: ex(`${a}/(x*ln(${b}))`, POS), h: ['Change to the natural logarithm.', t`$\log_{${b}} x = \frac{\ln x}{\ln ${b}}$.`], s: [[t`f'(x) = \frac{${a}}{x\ln ${b}}`, t`The constant factor $\frac{1}{\ln ${b}}$ stays.`]], check: ['deriv', `${a}*ln(x)/ln(${b})`],
}));
const mixProduct = family('combine', (r) => [r.int(1, 4), r.int(0, 1)], (n, log) => {
  const xn = n === 1 ? 'x' : `x^${n}`, dn = n === 1 ? '1' : `${n}x${n === 2 ? '' : `^${n - 1}`}`, F = log ? `${xn}*ln(x)` : `${xn}*e^x`, G = log ? `${dn}*ln(x) + ${n === 1 ? '1' : `x${n === 2 ? '' : `^${n - 1}`}`}` : `(${xn} + ${dn})*e^x`;
  return { q: t`Find $f'(x)$ for $f(x) = ${log ? t`${tx(xn)}\ln x` : t`${tx(xn)}e^x`}$.`, a: ex(G, POS), h: ['Product rule.', log ? t`$x^${n} \cdot \frac{1}{x} = ${n === 1 ? '1' : tx(`x${n === 2 ? '' : `^${n - 1}`}`)}$.` : t`Factor out $e^x$ at the end.`], s: [[log ? t`${n === 1 ? '' : tx(dn)}\ln x + ${tx(xn)} \cdot \frac{1}{x}` : t`${n === 1 ? '' : tx(dn)}e^x + ${tx(xn)}e^x`, 'One factor at a time.'], [t`= ${tx(G)}`, 'Simplify.']], check: ['deriv', F] };
});
const tangentE = one('exp', { q: t`For which $a$ does the tangent to $y = e^x$ at $x = a$ pass through the origin?`, a: num(1), h: ['Write the tangent line at $a$.', t`$y = e^a + e^a(x - a)$. Put in $(0, 0)$.`], s: [[t`0 = e^a - ae^a = e^a(1 - a)`, t`$e^a$ is never 0.`], [t`a = 1`, t`The tangent is $y = ex$.`]], check: ['zeros', 'e^x - x*e^x', -5, 5] });
const whyE = one('exp', {
  q: t`A function satisfies $f'(x) = f(x)$ and $f(0) = 5$. What is $f$? (Hint: differentiate $\frac{f(x)}{e^x}$.)`, a: pick(t`$f(x) = 5e^x$, because $\frac{f(x)}{e^x}$ has derivative 0 and equals 5 at 0`, t`$f(x) = e^x + 4$, because $f(0) = 5$`, t`$f(x) = e^{5x}$, because of the factor 5`, 'There are many such functions'),
  h: ['Use the quotient rule.', t`$\frac{f'e^x - fe^x}{e^{2x}} = \frac{f' - f}{e^x}$.`], s: [[t`\left(\frac{f}{e^x}\right)' = \frac{f' - f}{e^x} = 0`, 'So the quotient is constant.'], [t`\frac{f(x)}{e^x} = \frac{f(0)}{e^0} = 5`, 'So there is exactly one such function.']],
});

export const exercises: Record<string, ExerciseSet> = {
  definition: { families: { quotient, derivDef, recip, tangentLine, hidden }, tiers: [
    [quotient(1, 0, 0), derivDef(1, 0, 0, 3), quotient(2, -3, 1), derivDef(1, 4, 0, -1)],
    [tangentLine(1, 0, 0, 2), quotient(-1, 5, 2), recip(1, 0, 2), hidden(0), derivDef(-2, 3, 1, 1), tangentLine(-1, 4, 1, 3)],
    [recip(3, 2, 1), hidden(3), evenIdea]] },
  differentiability: { families: { oneSided, join, howMany, kinds }, tiers: [
    [oneSided(1, 2, 0, 1), kinds(0), oneSided(3, -1, 0, 0), howMany(3, 1)],
    [oneSided(2, 1, 3, 0), kinds(1), join(1, 0, 1), kinds(4), howMany(5, 0), join(-1, 4, 2)],
    [join(2, -3, -1), kinds(2), diffCont]] },
  'power-rule': { families: { poly: polyD, powers, divide, horizontal, slope: slopeIs }, tiers: [
    [polyD(1, 0, 0, 5), polyD(2, -3, 4, 0), slopeIs(1, 0, 3, 0), polyD(-1, 6, 0, -8)],
    [powers(3, 2, 4, 0), divide(2, 5, 3), horizontal(-1, 1, 2), slopeIs(-2, 3, 1, 4), powers(1, 3, 6, 1), horizontal(1, 3, 0)],
    [divide(-3, 2, -4), horizontal(-2, 4, 5), powerProof]] },
  'product-quotient': { families: { product, quotient: quotientF, quotient2, table }, tiers: [
    [product(1, 1, 1, 2), quotientF(1, 0, 1, 1), table(2, 3, 1, 4, 0, 1), product(2, -1, 1, 3)],
    [quotientF(2, 3, 1, -4), table(6, 2, -1, 3, 1, 2), product(-1, 4, 2, -5), quotient2(1, 4), quotientF(3, -1, 2, 5), table(-3, 4, 2, -1, 0, 3)],
    [quotient2(-3, 5), table(5, -2, 3, 1, 1, 4), productProof]] },
  'trig-derivatives': { families: { basic, trigs, product: productT, atPoint, higher }, tiers: [
    [basic(2, 3, 1), atPoint('sin', 0, 3), trigs(1), basic(-1, 4, -5)],
    [productT(1, 'sin', 1), atPoint('cos', 30, 4), trigs(0), productT(2, 'cos', 3), higher(18, 'sin'), trigs(3)],
    [trigs(4), higher(47, 'cos'), sineProof]] },
  'exp-log-derivatives': { families: { exp: expD, baseB, log: logD, logB, product: mixProduct }, tiers: [
    [expD(3, 1, 2), logD(1, 2, 5), baseB(2, 1), expD(-1, 4, 3)],
    [mixProduct(1, 0), logB(10, 1), mixProduct(2, 1), logD(4, -3, 7), baseB(5, -2), mixProduct(3, 0)],
    [mixProduct(1, 1), tangentE, whyE]] },
};
