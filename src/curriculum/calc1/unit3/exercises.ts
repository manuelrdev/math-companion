import { bank, co, eqn, ex, family, fr, num, nz, one, pick, poly, proof, sg, t, tx, type ExerciseSet } from '../../authoring';

const P = (c: number[], v = 'x') => tx(poly(c, v));
const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);
const lead = (n: number) => (n === 1 ? '' : n === -1 ? '-' : `${n}`);

// ----------------------------------------------------------------- chain rule

const power = family('power', (r) => [nz(r, -5, 5), nz(r, -4, 4), r.int(3, 7), r.int(1, 2)], (a, b, n, k) => {
  const u = k === 1 ? poly([a, b]) : poly([a, 0, b]), du = k === 1 ? `${a}` : `${2 * a}x`, G = `${k === 1 ? a * n : `${2 * a * n}x`}(${u})^${n - 1}`;
  return { q: t`Find $f'(x)$ for $f(x) = (${tx(u)})^{${n}}$.`, a: ex(G, { domain: { x: [-0.6, 0.6] } }), h: [t`Outer function: $u^{${n}}$. Inner function: $u = ${tx(u)}$.`, t`$u' = ${tx(du)}$.`], s: [[t`${n}(${tx(u)})^{${n - 1}} \cdot ${a > 0 && k === 1 ? a : `(${tx(du)})`}`, 'Outer derivative times inner derivative.'], [t`= ${tx(G)}`, 'Collect the factors.']], check: ['deriv', `(${u})^${n}`] };
});
const root = family('power', (r) => [r.int(1, 6), r.int(1, 12)], (a, b) => {
  const G = `${a === 1 ? 'x' : `${a}x`}/sqrt(${poly([a, 0, b])})`;
  return { q: t`Find $f'(x)$ for $f(x) = \sqrt{${P([a, 0, b])}}$.`, a: ex(G), h: ['A root is the power $\\frac{1}{2}$.', t`$\frac{1}{2\sqrt{u}} \cdot u'$ with $u' = ${2 * a}x$.`], s: [[t`\frac{${2 * a}x}{2\sqrt{${P([a, 0, b])}}} = ${tx(G)}`, 'Cancel 2.']], check: ['deriv', `sqrt(${poly([a, 0, b])})`] };
});
const outer = family('outer', (r) => [r.pick(['sin', 'cos', 'exp', 'ln'] as const), r.int(2, 6), r.int(2, 3), nz(r, -5, 5)], (f, a, n, m) => {
  const u = f === 'ln' ? `x^2 + ${a}` : `${a}x${n === 2 ? '^2' : ''}`, du = f === 'ln' ? '2x' : n === 2 ? `${2 * a}x` : `${a}`, F = f === 'exp' ? `${lead(m)}e^(${u})` : `${lead(m)}${f}(${u})`;
  const k = f === 'ln' ? 2 * m : (n === 2 ? 2 * a : a) * m, xk = f === 'ln' || n === 2 ? 'x' : '', G = f === 'sin' ? `${lead(k)}${xk}cos(${u})` : f === 'cos' ? `${lead(-k)}${xk}sin(${u})` : f === 'exp' ? `${lead(k)}${xk}e^(${u})` : `${k}x/(${u})`;
  return { q: t`Find $f'(x)$ for $f(x) = ${tx(F)}$.`, a: ex(G, { domain: { x: f === 'exp' ? [-1, 1] : [-3, 3] } }), h: [t`The inside is $u = ${tx(u)}$, with $u' = ${tx(du)}$.`, { sin: t`$(\sin u)' = \cos u \cdot u'$.`, cos: t`$(\cos u)' = -\sin u \cdot u'$.`, exp: t`$(e^u)' = e^u \cdot u'$.`, ln: t`$(\ln u)' = \frac{u'}{u}$.` }[f]], s: [[t`f'(x) = ${tx(G)}`, 'The inside stays as it is, and its derivative becomes a factor.']], check: ['deriv', F] };
});
const table = family('table', (r) => [r.int(1, 5), r.int(2, 7), nz(r, -6, 6), nz(r, -5, 5), nz(r, -7, 7)], (a, b, dg0, df, wrong) => ({
  q: t`$g(${a}) = ${b}$, $g'(${a}) = ${dg0}$, $f'(${b}) = ${df}$${a === b ? '' : t`, $f'(${a}) = ${wrong}$`}. Find $(f \circ g)'(${a})$.`, a: num(df * dg0), h: [t`$(f \circ g)'(${a}) = f'(g(${a})) \cdot g'(${a})$.`, t`At which point do you need $f'$? At $g(${a}) = ${b}$.`], s: [[t`f'(${b}) \cdot g'(${a}) = ${df} \cdot ${paren(dg0)} = ${df * dg0}`, a === b ? 'The outer derivative is taken at the inner value.' : t`The value $f'(${a})$ is not needed.`]],
  check: () => { const G = (x: number) => b + dg0 * (x - a), F = (u: number) => df * (u - b) + (u - b) ** 2; return Math.abs((F(G(a + 1e-5)) - F(G(a - 1e-5))) / 2e-5 - df * dg0) < 1e-4; },
}));
const productChain = family('nested', (r) => [r.int(1, 3), nz(r, -4, 4)], (n, k) => {
  const xn = n === 1 ? 'x' : `x^${n}`, dn = n === 1 ? '1' : n === 2 ? '2x' : `${n}x^2`, e = `e^(${lead(k)}x)`, F = `${xn}*${e}`, G = `(${dn} ${k < 0 ? '-' : '+'} ${co(Math.abs(k))}${xn})*${e}`;
  return { q: t`Find $f'(x)$ for $f(x) = ${tx(xn)}e^{${lead(k)}x}$.`, a: ex(G, { domain: { x: [-1.5, 1.5] } }), h: ['Product rule first. The chain rule comes in for the second factor.', t`$(e^{${lead(k)}x})' = ${lead(k)}e^{${lead(k)}x}$.`], s: [[t`${n === 1 ? '' : tx(dn)}e^{${lead(k)}x} ${k < 0 ? '-' : '+'} ${co(Math.abs(k))}${tx(xn)}e^{${lead(k)}x}`, 'One factor at a time.'], [t`= ${tx(G)}`, 'Factor out the exponential.']], check: ['deriv', F] };
});
const trigPower = family('nested', (r) => [r.int(2, 5), r.int(2, 6), r.pick(['sin', 'cos'] as const)], (n, a, f) => {
  const c = f === 'sin' ? n * a : -n * a, o = f === 'sin' ? 'cos' : 'sin', G = `${c}${f}(${a}x)${n === 2 ? '' : `^${n - 1}`}*${o}(${a}x)`;
  return { q: `Find $f'(x)$ for $f(x) = \\${f}^{${n}}(${a}x)$.`, a: ex(G), h: ['Three layers: a power, a trig function and a linear function.', `Work from the outside: $${n}\\${f}${n === 2 ? '' : `^{${n - 1}}`}(${a}x) \\cdot (\\dots)'$.`], s: [[`${n}\\${f}${n === 2 ? '' : `^{${n - 1}}`}(${a}x) \\cdot ${f === 'sin' ? '' : '(-'}\\${o}(${a}x)${f === 'sin' ? '' : ')'} \\cdot ${a}`, 'One factor for each layer.'], [`= ${c}\\${f}${n === 2 ? '' : `^{${n - 1}}`}(${a}x)\\${o}(${a}x)`, 'Collect the numbers.']], check: ['deriv', `${f}(${a}x)^${n}`] };
});
const evenOdd = one('nested', {
  q: t`$f$ is differentiable and even. What kind of function is $f'$?`, a: pick(t`Odd, because differentiating $f(-x) = f(x)$ gives $-f'(-x) = f'(x)$`, t`Even, because $f'(-x) = f'(x)$`, 'Constant', 'Neither even nor odd in general'), h: ['Differentiate both sides of the condition for an even function.', 'The left side needs the chain rule with inner function $-x$.'], s: [[t`f'(-x) \cdot (-1) = f'(x)`, 'So $f\'(-x) = -f\'(x)$. Example: $x^2$ is even and $2x$ is odd.']],
});

// ------------------------------------------------------------------- implicit

const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]] as const;
const circle = family('slope', (r) => [r.int(0, 3), r.int(0, 1), r.pick([1, -1]), r.pick([1, -1])], (i, sw, s1, s2) => {
  const [p, q, h] = TRI[i]!, x = s1 * (sw ? q : p), y = s2 * (sw ? p : q);
  return { q: t`Find the slope of $x^2 + y^2 = ${h * h}$ at $(${x}, ${y})$.`, a: num(fr(-x, y)), h: ['Differentiate both sides with respect to $x$.', t`$2x + 2y\frac{dy}{dx} = 0$.`], s: [[t`\frac{dy}{dx} = -\frac{x}{y} = ${tx(fr(-x, y))}`, 'Solve, then put in the point. The tangent is perpendicular to the radius.']], check: () => { const f = (u: number) => Math.sign(y) * Math.sqrt(h * h - u * u); return Math.abs((f(x + 1e-5) - f(x - 1e-5)) / 2e-5 + x / y) < 1e-5; } };
});
const conicTerms = (a: number, b: number, c: number) => `${lead(a)}x^2${b ? ` ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}xy` : ''}${c ? ` ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}y^2` : ''}`;
const conic = family('slope', (r): [number, number, number, number, number] => { for (;;) { const v = [r.int(1, 3), nz(r, -3, 3), nz(r, -3, 3), nz(r, -3, 3), nz(r, -3, 3)] as [number, number, number, number, number], [, b, c, x, y] = v; if (b * x + 2 * c * y !== 0) return v; } }, (a, b, c, x, y) => {
  const d = a * x * x + b * x * y + c * y * y, n = -(2 * a * x + b * y), m = b * x + 2 * c * y;
  return { q: t`Find the slope of $${conicTerms(a, b, c)} = ${d}$ at $(${x}, ${y})$.`, a: num(fr(n, m)), h: ['The mixed term needs the product rule.', t`$${2 * a}x ${sg(b)}\left(y + x\frac{dy}{dx}\right) ${sg(2 * c)}y\frac{dy}{dx} = 0$.`], s: [[t`${2 * a * x + b * y} ${sg(m)}\,\frac{dy}{dx} = 0`, t`Put in $x = ${x}$ and $y = ${y}$. This is allowed after differentiating.`], [t`\frac{dy}{dx} = ${tx(fr(n, m))}`, 'Solve.']],
    check: () => { const F = (u: number, v: number) => a * u * u + b * u * v + c * v * v - d, h = 1e-6; return Math.abs(-((F(x + h, y) - F(x - h, y)) / (F(x, y + h) - F(x, y - h))) - n / m) < 1e-4; } };
});
const formula = family('formula', (r) => [r.int(2, 5), r.int(2, 5), r.int(1, 6), r.int(1, 6), r.int(5, 40)], (n, m, a, b, c) => {
  const xp = n === 2 ? 'x' : `x^${n - 1}`, yp = m === 2 ? 'y' : `y^${m - 1}`, [N, M] = fr(a * n, b * m).split('/') as [string, string?], G = `-${N}${xp}/(${M ?? 1}${yp})`;
  return { q: t`Find $\frac{dy}{dx}$ for $${lead(a)}x^${n} + ${lead(b)}y^${m} = ${c}$, in terms of $x$ and $y$.`, a: ex(G, { variables: ['x', 'y'], domain: { x: [0.5, 3], y: [0.5, 3] } }), h: ['Differentiate term by term.', t`$${a * n}${tx(xp)} + ${b * m}${tx(yp)}\frac{dy}{dx} = 0$.`], s: [[t`${b * m}${tx(yp)}\frac{dy}{dx} = -${a * n}${tx(xp)}`, 'Only one term contains the unknown rate.'], [t`\frac{dy}{dx} = -\frac{${N === '1' ? '' : N}${tx(xp)}}{${M ?? ''}${tx(yp)}}`, 'Divide and reduce.']],
    check: () => { const [x, y] = [1.3, 1.7], F = (u: number, v: number) => a * u ** n + b * v ** m, h = 1e-6, s = -(F(x + h, y) - F(x - h, y)) / (F(x, y + h) - F(x, y - h)); return Math.abs(s + (a * n * x ** (n - 1)) / (b * m * y ** (m - 1))) < 1e-5; } };
});
const tangentLine = family('tangent', (r) => [nz(r, -5, 5), nz(r, -5, 5)], (x, y) => {
  const c = x * y;
  return { q: t`Find the tangent line to $xy = ${c}$ at $(${x}, ${y})$.`, a: eqn(`${lead(y)}x ${x < 0 ? '-' : '+'} ${co(Math.abs(x))}y = ${2 * c}`), h: ['Product rule on the left side.', t`$y + x\frac{dy}{dx} = 0$.`], s: [[t`\frac{dy}{dx} = -\frac{y}{x} = ${tx(fr(-y, x))}`, 'Slope at the point.'], [t`y = ${y} ${fr(-y, x).startsWith('-') ? '-' : '+'} ${tx(fr(Math.abs(y), Math.abs(x)))}(x ${sg(-x)})`, t`Multiplied by $${x}$ and sorted: $${lead(y)}x ${x < 0 ? '-' : '+'} ${co(Math.abs(x))}y = ${2 * c}$.`]], check: () => { const L = (u: number) => (2 * c - y * u) / x, h = 1e-4; return Math.abs(L(x) - y) < 1e-9 && Math.abs((L(x + h) - c / (x + h)) / h) < 1e-2; } };
});
const radiusProof = one('tangent', {
  q: t`Show that every tangent of the circle $x^2 + y^2 = r^2$ is perpendicular to the radius (at points with $x, y \ne 0$). Put the steps in order.`, a: proof([t`Differentiate: $2x + 2y\frac{dy}{dx} = 0$.`, t`Solve: the tangent has slope $-\frac{x}{y}$.`, t`The radius from $(0, 0)$ to $(x, y)$ has slope $\frac{y}{x}$.`, t`The product of the slopes is $-1$, so the lines are perpendicular.`], [t`Differentiate: $2x + 2y = 2r$.`, t`The slopes are equal, so the lines are parallel.`]),
  h: ['Find both slopes.', t`$r$ is a constant, so $(r^2)' = 0$.`], s: [[t`-\frac{x}{y} \cdot \frac{y}{x} = -1`, 'At the four points on the axes one slope is infinite, and the statement is clear from the picture.']],
});

// ---------------------------------------------------------------- logarithmic

const VAR: [string, string, string, [number, number], string][] = [
  ['x^x', 'x^x*(ln(x)+1)', 'x\\ln x', [0.3, 2.5], '\\ln x + 1'], ['x^(2x)', 'x^(2x)*(2ln(x)+2)', '2x\\ln x', [0.3, 2], '2\\ln x + 2'], ['x^(x^2)', 'x^(x^2)*(2x*ln(x)+x)', 'x^2\\ln x', [0.3, 1.8], '2x\\ln x + x'], ['x^(1/x)', 'x^(1/x)*(1-ln(x))/x^2', '\\frac{\\ln x}{x}', [0.4, 4], '\\frac{1 - \\ln x}{x^2}'],
  ['x^(sin(x))', 'x^(sin(x))*(cos(x)*ln(x)+sin(x)/x)', '\\sin x\\ln x', [0.3, 3], '\\cos x\\ln x + \\frac{\\sin x}{x}'], ['(x^2+1)^x', '(x^2+1)^x*(ln(x^2+1)+2x^2/(x^2+1))', 'x\\ln(x^2+1)', [-1.5, 1.5], '\\ln(x^2+1) + \\frac{2x^2}{x^2+1}'],
];
const variable = bank('variable', VAR.map(([F, G, l, d, dl]) => ({ q: `Find $f'(x)$ for $f(x) = ${tx(F)}$.`, a: ex(G, { domain: { x: d } }), h: ['The variable is in the exponent and in the base. Take the logarithm.', `$\\ln f(x) = ${l}$.`], s: [[`\\frac{f'}{f} = ${dl}`, 'Differentiate both sides.'], [`f'(x) = ${tx(F)}\\left(${dl}\\right)`, 'Multiply by $f(x)$.']], check: ['deriv', F] as const })));
const longProduct = family('product', (r) => [r.int(1, 4), r.int(1, 3), r.int(1, 3), r.int(1, 3), r.int(1, 2), r.int(2, 3)], (p, q, s, a, b, c) => {
  const E = (n: number) => (n === 1 ? '' : `^${n}`), F = `(x+${a})${E(p)}*(x+${b + 1})${E(q)}/(x+${c})${E(s)}`, f0 = [a ** p * (b + 1) ** q, c ** s] as const, L = [p * (b + 1) * c + q * a * c - s * a * (b + 1), a * (b + 1) * c] as const;
  return { q: t`Find $f'(0)$ for $f(x) = \frac{(x+${a})${p === 1 ? '' : `^${p}`}(x+${b + 1})${q === 1 ? '' : `^${q}`}}{(x+${c})${s === 1 ? '' : `^${s}`}}$.`, a: num(fr(f0[0] * L[0], f0[1] * L[1])), h: ['Differentiate the logarithm instead of the fraction.', t`$\frac{f'}{f} = \frac{${p}}{x+${a}} + \frac{${q}}{x+${b + 1}} - \frac{${s}}{x+${c}}$.`], s: [[t`\frac{f'(0)}{f(0)} = \frac{${p}}{${a}} + \frac{${q}}{${b + 1}} - \frac{${s}}{${c}} = ${tx(fr(L[0], L[1]))}`, 'Put in 0.'], [t`f(0) = ${tx(fr(f0[0], f0[1]))} \Rightarrow f'(0) = ${tx(fr(f0[0] * L[0], f0[1] * L[1]))}`, 'Multiply.']], check: ['deriv', F, '0'] };
});
const relative = family('product', (r) => [r.int(2, 9), r.int(2, 9), r.int(0, 1)], (p, q, div) => ({
  q: div ? t`A quantity $A$ grows by ${p} % per year and $B$ by ${q} % per year, both continuously. By what percentage per year does $\frac{A}{B}$ grow?` : t`The price of a product grows by ${p} % per year and the number sold by ${q} % per year, both continuously. By what percentage per year does the revenue grow?`, a: num(div ? p - q : p + q), h: ['A growth rate in percent is $\\frac{f\'}{f}$, the derivative of $\\ln f$.', div ? t`$\ln\frac{A}{B} = \ln A - \ln B$.` : t`$\ln(PQ) = \ln P + \ln Q$.`], s: [[t`${p} ${div ? '-' : '+'} ${q} = ${div ? p - q : p + q}`, div ? 'Rates of a quotient subtract.' : 'Rates of a product add.']], check: () => { const f = (t0: number) => (div ? (p - q) : (p + q)) * t0 / 100, h = 1e-6; return Math.abs((Math.exp(f(h)) - 1) / h * 100 - (div ? p - q : p + q)) < 1e-3; },
}));
const WHICH: [string, string, string, string][] = [
  [t`x^\pi`, 'Power rule', t`\pi x^{\pi - 1}`, 'The exponent is constant.'], [t`\pi^x`, 'Exponential rule', t`\pi^x\ln\pi`, 'The base is constant.'], [t`x^x`, 'Logarithmic differentiation', t`x^x(\ln x + 1)`, 'Base and exponent both change.'], [t`\pi^\pi`, 'None: it is a constant', '0', 'There is no variable at all.'], [t`(\cos x)^x`, 'Logarithmic differentiation', t`(\cos x)^x(\ln\cos x - x\tan x)`, 'Base and exponent both change.'], [t`e^{3}x`, 'Power rule', 'e^3', 'The factor $e^3$ is just a number.'],
];
const RULES = ['Power rule', 'Exponential rule', 'Logarithmic differentiation', 'None: it is a constant'];
const which = bank('choose', WHICH.map(([f, a, d, why]) => ({ q: `Which rule differentiates $${f}$?`, a: pick(a, ...RULES.filter((x) => x !== a)), h: ['Where is the variable: in the base, in the exponent, or in both?', 'A constant base or a constant exponent makes life easy.'], s: [[`\\left(${f}\\right)' = ${d}`, why]] })));
const powerReal = one('variable', {
  q: t`Use logarithmic differentiation to prove $(x^r)' = rx^{r-1}$ for every real $r$ and $x > 0$. Put the steps in order.`, a: proof([t`Let $y = x^r$ with $x > 0$, so $\ln y = r\ln x$.`, t`Differentiate both sides: $\frac{y'}{y} = \frac{r}{x}$.`, t`Multiply by $y$: $y' = \frac{r}{x} \cdot x^r$.`, t`Combine the powers: $y' = rx^{r-1}$.`], [t`Expand $(x+h)^r$ into $r + 1$ terms.`, t`Differentiate both sides: $\frac{1}{y} = \frac{r}{x}$.`]),
  h: ['Expanding a bracket works only for whole exponents.', 'Take logarithms.'], s: [[t`y' = \frac{r}{x} \cdot x^r = rx^{r-1}`, 'So the power rule also holds for exponents like $\\pi$ or $-\\frac{1}{2}$.']],
});

// ------------------------------------------------------------------- inverses

const value = family('value', (r) => [r.int(1, 3), r.int(1, 6), r.int(-5, 5), r.int(-2, 2)], (a, b, c, k) => {
  const y = a * k ** 3 + b * k + c, m = 3 * a * k * k + b;
  return { q: t`$f(x) = ${P([a, 0, b, c])}$ has an inverse. Find $(f^{-1})'(${y})$.`, a: num(fr(1, m)), h: [t`Which $x$ gives $f(x) = ${y}$? Try small whole numbers.`, t`$f(${k}) = ${y}$ and $f'(x) = ${P([3 * a, 0, b])}$.`], s: [[t`f(${k}) = ${y} \Rightarrow f^{-1}(${y}) = ${k}`, 'Find the partner point first.'], [t`(f^{-1})'(${y}) = \frac{1}{f'(${k})} = ${tx(fr(1, m))}`, 'Reciprocal slope.']], check: () => { const F = (x: number) => a * x ** 3 + b * x + c, h = 1e-5; return Math.abs((2 * h) / (F(k + h) - F(k - h)) - 1 / m) < 1e-6; } };
});
const invTrig = family('trig', (r) => [r.pick(['arctan', 'arcsin', 'arccos'] as const), r.int(2, 9)], (f, a) => {
  const G = f === 'arctan' ? `${a}/(1+${a * a}x^2)` : `${f === 'arccos' ? '-' : ''}${a}/sqrt(1-${a * a}x^2)`;
  return { q: `Find $f'(x)$ for $f(x) = \\${f}(${a}x)$.`, a: ex(G, { domain: { x: f === 'arctan' ? [-2, 2] : [-0.9 / a, 0.9 / a] } }), h: ['Standard derivative, then the chain rule.', f === 'arctan' ? t`$(\arctan u)' = \frac{u'}{1 + u^2}$.` : `$(\\${f} u)' = ${f === 'arccos' ? '-' : ''}\\frac{u'}{\\sqrt{1 - u^2}}$.`], s: [[`f'(x) = ${tx(G)}`, `Do not forget to square the ${a}.`]], check: ['deriv', `${f}(${a}x)`] };
});
const MIX: [string, string, [number, number], string, string, string][] = [
  ['x*arctan(x)', 'arctan(x) + x/(1+x^2)', [-3, 3], t`Product rule.`, t`1 \cdot \arctan x + x \cdot \frac{1}{1 + x^2}`, 'One factor at a time.'], ['arctan(x^2)', '2x/(1+x^4)', [-2, 2], t`$u = x^2$, so $u^2 = x^4$.`, t`\frac{2x}{1 + (x^2)^2}`, 'Chain rule.'], ['e^(arctan(x))', 'e^(arctan(x))/(1+x^2)', [-3, 3], 'The outer function is the exponential.', t`e^{\arctan x} \cdot \frac{1}{1 + x^2}`, 'The exponential stays, times the inner derivative.'],
  ['arcsin(x) + arccos(x)', '0', [-0.9, 0.9], 'Add the two standard derivatives.', t`\frac{1}{\sqrt{1-x^2}} - \frac{1}{\sqrt{1-x^2}} = 0`, t`So the sum is constant. It is $\frac{\pi}{2}$.`], ['arcsin(sqrt(x))', '1/(2sqrt(x)*sqrt(1-x))', [0.1, 0.9], t`$u = \sqrt{x}$, so $u^2 = x$.`, t`\frac{1}{\sqrt{1 - x}} \cdot \frac{1}{2\sqrt{x}}`, 'Chain rule.'], ['ln(arctan(x))', '1/((1+x^2)*arctan(x))', [0.3, 4], t`$(\ln u)' = \frac{u'}{u}$.`, t`\frac{1}{\arctan x} \cdot \frac{1}{1 + x^2}`, 'Chain rule.'],
];
const mixed = bank('mixed', MIX.map(([F, G, d, h, st, why]) => ({ q: `Find $f'(x)$ for $f(x) = ${tx(F)}$.`, a: ex(G, { domain: { x: d } }), h: ['Which rule comes first?', h], s: [[st, why]], check: ['deriv', F] as const })));
const invTable = family('value', (r) => [r.int(1, 6), r.int(7, 12), nz(r, -9, 9)], (a, b, m) => ({
  q: t`$f$ is invertible with $f(${a}) = ${b}$ and $f'(${a}) = ${tx(fr(m, 4))}$. Find $(f^{-1})'(${b})$.`, a: num(fr(4, m)), h: [t`$f^{-1}(${b}) = ${a}$.`, 'Take the reciprocal of the slope at the partner point.'], s: [[t`(f^{-1})'(${b}) = \frac{1}{f'(${a})} = ${tx(fr(4, m))}`, 'Rise and run trade places.']], check: ['same', `1/(${m}/4)`],
}));
const arctanProof = one('trig', {
  q: t`Derive $(\arctan x)' = \frac{1}{1 + x^2}$. Put the steps in order.`, a: proof([t`Let $y = \arctan x$, so $\tan y = x$.`, t`Differentiate with respect to $x$: $\sec^2 y \cdot y' = 1$.`, t`Solve: $y' = \frac{1}{\sec^2 y}$.`, t`Use $\sec^2 y = 1 + \tan^2 y$.`, t`Replace $\tan y$ by $x$: $y' = \frac{1}{1 + x^2}$.`], [t`Write $\arctan x = \frac{\arcsin x}{\arccos x}$.`, t`Differentiate: $\sec^2 y = 1$.`]),
  h: ['Get rid of the inverse function first.', 'Implicit differentiation, then Pythagoras.'], s: [[t`y' = \frac{1}{1 + \tan^2 y} = \frac{1}{1 + x^2}`, 'A trigonometric function has an algebraic derivative.']],
});

// ------------------------------------------------------- linear approximation

const rootE = family('estimate', (r) => [r.int(3, 12), r.pick([-3, -2, -1, 1, 2, 3])], (s, d) => ({
  q: t`Estimate $\sqrt{${s * s + d}}$ with the tangent at $a = ${s * s}$. Give the estimate as a fraction or decimal.`, a: num(fr(2 * s * s + d, 2 * s)), h: [t`$f(x) = \sqrt{x}$ and $f'(${s * s}) = \frac{1}{${2 * s}}$.`, t`The step is $${d}$.`], s: [[t`${s} ${d < 0 ? '-' : '+'} \frac{${Math.abs(d)}}{${2 * s}} = ${tx(fr(2 * s * s + d, 2 * s))} \approx ${(s + d / (2 * s)).toFixed(4)}`, t`The true value is about ${Math.sqrt(s * s + d).toFixed(4)}.`]], check: ['same', `${s} + ${paren(d)}/(2*${s})`],
}));
const cube = family('estimate', (r) => [r.int(2, 6), r.pick([-2, -1, 1, 2])], (s, d) => ({
  q: t`Estimate $\sqrt[3]{${s ** 3 + d}}$ with the tangent at $a = ${s ** 3}$.`, a: num(fr(3 * s ** 3 + d, 3 * s * s)), h: [t`$f'(x) = \frac{1}{3}x^{-2/3}$.`, t`$f'(${s ** 3}) = \frac{1}{${3 * s * s}}$.`], s: [[t`${s} ${d < 0 ? '-' : '+'} \frac{${Math.abs(d)}}{${3 * s * s}} = ${tx(fr(3 * s ** 3 + d, 3 * s * s))}`, t`The true value is about ${Math.cbrt(s ** 3 + d).toFixed(4)}.`]], check: ['same', `${s} + ${paren(d)}/(3*${s}^2)`],
}));
const LIN: [string, string, string, string, string][] = [
  ['e^x', '0', '1 + x', t`f(0) = 1, \; f'(0) = 1`, 'Useful for small $x$.'], ['ln(1+x)', '0', 'x', t`f(0) = 0, \; f'(0) = 1`, 'So $\\ln 1.05 \\approx 0.05$.'], ['sin(x)', '0', 'x', t`f(0) = 0, \; f'(0) = 1`, 'The small-angle rule of physics.'], ['cos(x)', '0', '1', t`f(0) = 1, \; f'(0) = 0`, 'A level tangent.'], ['1/(1-x)', '0', '1 + x', t`f(0) = 1, \; f'(0) = 1`, t`So $\frac{1}{0.98} \approx 1.02$.`],
  ['ln(x)', '1', 'x - 1', t`f(1) = 0, \; f'(1) = 1`, 'The same line, moved.'], ['arctan(x)', '1', 'pi/4 + (x-1)/2', t`f(1) = \tfrac{\pi}{4}, \; f'(1) = \tfrac{1}{2}`, t`$\frac{1}{1 + 1^2} = \frac{1}{2}$.`], ['1/x', '2', '1 - x/4', t`f(2) = \tfrac{1}{2}, \; f'(2) = -\tfrac{1}{4}`, t`$\frac{1}{2} - \frac{1}{4}(x - 2)$.`],
];
const linearize = bank('linearize', LIN.map(([F, a, L, st, why]) => ({ q: `Find the linearization $L(x)$ of $f(x) = ${tx(F)}$ at $a = ${a}$.`, a: ex(L), h: ['It is the tangent line.', `$L(x) = f(${a}) + f'(${a})(x - ${a})$.`], s: [[st, 'Height and slope.'], [`L(x) = ${tx(L)}`, why]] })));
const binomial = family('linearize', (r) => [nz(r, -6, 6), r.int(2, 5), nz(r, -4, 4)], (p, q, c) => ({
  q: t`Find the linearization of $f(x) = (1 ${c < 0 ? '-' : '+'} ${co(Math.abs(c))}x)^{${p}/${q}}$ at 0.`, a: ex(`1 + (${fr(p * c, q)})x`), h: [t`There is a pattern: $(1 + u)^k \approx 1 + ku$.`, t`$k = ${tx(fr(p, q))}$ and $u = ${co(c)}x$.`], s: [[t`f(0) = 1, \quad f'(0) = ${tx(fr(p, q))} \cdot ${paren(c)} = ${tx(fr(p * c, q))}`, 'Chain rule at 0.'], [t`L(x) = 1 ${p * c < 0 ? '-' : '+'} ${tx(`${fr(Math.abs(p * c), q)}x`)}`, 'Height plus slope times step.']], check: () => { const f = (x: number) => (1 + c * x) ** (p / q), h = 1e-5; return Math.abs((f(h) - f(-h)) / (2 * h) - (p * c) / q) < 1e-5; },
}));
const errorIn = family('differential', (r) => [r.int(0, 2), r.int(3, 15), r.pick([1, 2, 5])], (k, s, e) => {
  const [name, f, d, v] = ([[t`the area of a square with side ${s} cm`, 's^2', t`2s\,ds`, fr(2 * s * e, 10)], [t`the volume of a cube with side ${s} cm`, 's^3', t`3s^2\,ds`, fr(3 * s * s * e, 10)], [t`the surface of a cube with side ${s} cm`, '6s^2', t`12s\,ds`, fr(12 * s * e, 10)]] as const)[k]!;
  return { q: `The side was measured with a possible error of ${e / 10} cm. Estimate with differentials the possible error of ${name} (number only).`, a: num(v), h: [`The formula is $${f}$.`, `The differential is $${d}$.`], s: [[`${d} = ${tx(v)}`, `Put in $s = ${s}$ and $ds = ${e / 10}$.`]], check: () => { const F = [(x: number) => x * x, (x: number) => x ** 3, (x: number) => 6 * x * x][k]!, h = 1e-5, [n, m] = v.split('/').map(Number) as [number, number?]; return Math.abs(((F(s + h) - F(s - h)) / (2 * h)) * (e / 10) - n / (m ?? 1)) < 1e-6; } };
});
const percent = family('differential', (r) => [r.int(2, 6), r.int(1, 4), r.int(0, 1)], (n, e, i) => ({
  q: `A quantity $Q$ is proportional to ${i ? `$\\frac{1}{x^${n}}$` : `$x^${n}$`}. The value of $x$ grows by ${e} %. Estimate the change of $Q$ in percent${i ? ' (negative for a decrease)' : ''}.`, a: num(i ? -n * e : n * e), h: ['Compare $\\frac{dQ}{Q}$ with $\\frac{dx}{x}$.', t`$\frac{dQ}{Q} = ${i ? -n : n}\frac{dx}{x}$.`], s: [[t`${i ? -n : n} \cdot ${e}\,\% = ${i ? -n * e : n * e}\,\%`, 'The exponent multiplies the relative change.']], check: () => { const h = 1e-6; return Math.abs((((1 + h) ** (i ? -n : n) - 1) / h) * e - (i ? -n * e : n * e)) < 1e-3; },
}));
const over = one('estimate', {
  q: t`You estimate $\sqrt{26}$ with the tangent at 25. Is the estimate too large or too small, and why?`, a: pick(t`Too large, because the graph of $\sqrt{x}$ bends down, below all its tangents`, t`Too small, because $26 > 25$`, 'Exact, because 26 is close to 25', t`Too small, because $\sqrt{x}$ increases`), h: ['Where does the curve lie compared with its tangent?', t`$f''(x) = -\frac{1}{4}x^{-3/2} < 0$.`], s: [[t`\left(5 + \tfrac{1}{10}\right)^2 = 26.01 > 26`, 'The square confirms it: the estimate 5.1 is slightly too large. The bend decides, not the direction of the step.']],
});

// -------------------------------------------------------------- related rates

const ladderF = family('pythagoras', (r) => [r.int(0, 3), r.int(0, 1), r.int(1, 6)], (i, sw, v) => {
  const [p, q, L] = TRI[i]!, x = sw ? q : p, y = sw ? p : q;
  return { q: t`A ${L} m ladder leans against a wall. Its foot slides away at ${v} m/s. Find $\frac{dy}{dt}$ for the height $y$ of the top when the foot is ${x} m from the wall.`, a: num(fr(-x * v, y)), h: [t`$x^2 + y^2 = ${L * L}$ at every moment.`, t`At this moment $y = ${y}$.`], s: [[t`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`, 'Differentiate with respect to time.'], [t`\frac{dy}{dt} = -\frac{x}{y} \cdot \frac{dx}{dt} = -\frac{${x}}{${y}} \cdot ${v} = ${tx(fr(-x * v, y))}`, 'Negative: the top moves down.']], check: () => { const f = (t0: number) => Math.sqrt(L * L - (x + v * t0) ** 2), h = 1e-6; return Math.abs((f(h) - f(-h)) / (2 * h) + (x * v) / y) < 1e-5; } };
});
const cars = family('pythagoras', (r) => [r.int(0, 3), r.int(2, 9), r.int(2, 9), r.int(0, 1)], (i, a, b, away) => {
  const [p, q, h0] = TRI[i]!, s = away ? 1 : -1;
  return { q: t`Two roads cross at a right angle. Car A is ${p} km from the crossing and drives ${away ? 'away from' : 'toward'} it at ${a * 10} km/h. Car B is ${q} km from it and drives away at ${b * 10} km/h. How fast does the distance between the cars change, in km/h?`, a: num(fr(s * p * a * 10 + q * b * 10, h0)), h: [t`$z^2 = x^2 + y^2$. Now $z = ${h0}$.`, `The rate of $x$ is ${away ? 'positive' : 'negative'}, because that distance ${away ? 'grows' : 'shrinks'}.`], s: [[t`z\frac{dz}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt}`, 'Differentiate and divide by 2.'], [t`\frac{dz}{dt} = \frac{${p} \cdot ${paren(s * a * 10)} + ${q} \cdot ${b * 10}}{${h0}} = ${tx(fr(s * p * a * 10 + q * b * 10, h0))}`, 'Put in the numbers of the moment.']], check: () => { const f = (u: number) => Math.hypot(p + s * a * 10 * u, q + b * 10 * u), h = 1e-7; return Math.abs((f(h) - f(-h)) / (2 * h) - (s * p * a * 10 + q * b * 10) / h0) < 1e-3; } };
});
const sphere = family('volume', (r) => [r.int(1, 10), r.int(1, 12), r.int(0, 1)], (R, k, back) => {
  const v = `${fr(k, R * R)}`, [n, d] = v.split('/') as [string, string?];
  return back ? { q: t`The radius of a balloon grows at ${k} cm/s. How fast does its volume grow when the radius is ${R} cm? Give the exact value.`, a: num(`${4 * R * R * k}pi`), h: [t`$V = \frac{4}{3}\pi r^3$.`, t`$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$.`], s: [[t`4\pi \cdot ${R * R} \cdot ${k} = ${4 * R * R * k}\pi`, 'Surface times speed.']], check: ['same', `4*pi*${R}^2*${k}`] }
    : { q: t`Air flows into a balloon at $${4 * k}$ cm³/s. How fast does the radius grow when it is ${R} cm? Give the exact value.`, a: num(`${n}/(${d ? d : ''}pi)`), h: [t`$V = \frac{4}{3}\pi r^3$.`, t`$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$.`], s: [[t`${4 * k} = 4\pi \cdot ${R * R} \cdot \frac{dr}{dt}`, 'Put in the numbers after differentiating.'], [t`\frac{dr}{dt} = \frac{${n}}{${d ?? ''}\pi}`, 'Solve.']], check: ['same', `${4 * k}/(4*pi*${R}^2)`] };
});
const cone = family('volume', (r) => [r.int(1, 4), r.int(2, 6), r.int(1, 9)], (R, m, q) => {
  // At depth m the water surface has radius 1.
  const H = m * R;
  return { q: t`A tank is an inverted cone with radius ${R} m at the top and height ${H} m. Water flows in at ${q} m³/min. How fast does the level rise when the water is ${m} m deep? Give the exact value.`, a: num(`${q}/pi`), h: [t`Similar triangles: $\frac{r}{h} = \frac{${R}}{${H}}$, so $r = \frac{h}{${m}}$.`, t`$V = \frac{1}{3}\pi r^2h = \frac{\pi}{${3 * m * m}}h^3$.`], s: [[t`\frac{dV}{dt} = \frac{\pi}{${m * m}}h^2\,\frac{dh}{dt}`, 'Only one variable is left before differentiating.'], [t`h = ${m}: \; ${q} = \pi\,\frac{dh}{dt} \Rightarrow \frac{dh}{dt} = \frac{${q}}{\pi}`, t`Here the water surface has radius 1 m, so its area is $\pi$ m².`]], check: () => { const h = (V: number) => Math.cbrt((3 * m * m * V) / Math.PI), V0 = (Math.PI * m) / 3, e = 1e-6; return Math.abs((h(V0 + q * e) - h(V0 - q * e)) / (2 * e) - q / Math.PI) < 1e-4; } };
});
const shadow = family('similar', (r) => [r.int(3, 8), r.int(1, 5)], (H, v) => ({
  q: t`A person 2 m tall walks away from a ${H} m high lamp at ${v} m/s. How fast does the length of the shadow grow, in m/s?`, a: num(fr(2 * v, H - 2)), h: [t`Let $x$ be the distance from the lamp and $s$ the length of the shadow. Look for similar triangles.`, t`$\frac{${H}}{x + s} = \frac{2}{s}$.`], s: [[t`${H}s = 2x + 2s \Rightarrow s = ${tx(fr(2, H - 2))}x`, 'Solve before differentiating.'], [t`\frac{ds}{dt} = ${tx(fr(2, H - 2))} \cdot ${v} = ${tx(fr(2 * v, H - 2))}`, 'It does not depend on where the person is.']], check: () => { const s = (x: number) => (2 * x) / (H - 2); return Math.abs(s(3 + v) - s(3) - (2 * v) / (H - 2)) < 1e-9; },
}));
const rateIdea = one('volume', {
  q: t`A cube of ice melts so that its volume shrinks at a rate proportional to its surface: $\frac{dV}{dt} = -k \cdot 6s^2$. How does the side length $s$ change?`, a: pick(t`At the constant rate $-2k$`, 'Faster and faster', 'Slower and slower', t`At a rate proportional to $s$`), h: [t`$V = s^3$. Differentiate with respect to time.`, t`$3s^2\frac{ds}{dt} = -6ks^2$.`], s: [[t`\frac{ds}{dt} = -\frac{6ks^2}{3s^2} = -2k`, 'The factor $s^2$ cancels. Each face moves inward at the same steady speed, whatever the size.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'chain-rule': { families: { power, root, outer, table, productChain, trigPower }, tiers: [
    [power(3, 1, 5, 1), outer('sin', 4, 3, 1), power(1, 2, 4, 2), outer('exp', 3, 3, 2)],
    [root(1, 9), outer('cos', 2, 2, 3), table(2, 5, 3, -4, 6), productChain(1, 2), outer('ln', 5, 2, 1), trigPower(3, 2, 'sin')],
    [productChain(2, -3), trigPower(4, 5, 'cos'), evenOdd]] },
  implicit: { families: { circle, conic, formula, tangentLine }, tiers: [
    [circle(0, 0, 1, 1), formula(3, 3, 1, 1, 9), tangentLine(2, 3), circle(1, 0, -1, 1)],
    [conic(1, 1, 1, 1, 2), formula(2, 4, 3, 1, 10), circle(2, 1, 1, -1), conic(2, -1, 1, 1, 2), tangentLine(-1, 4), formula(5, 2, 2, 5, 30)],
    [conic(1, 3, -2, 2, 1), formula(4, 3, 3, 4, 20), radiusProof]] },
  logarithmic: { families: { variable, longProduct, relative, which }, tiers: [
    [which(0), which(1), relative(3, 5, 0), variable(0)],
    [variable(1), longProduct(2, 1, 1, 1, 1, 2), which(3), variable(3), relative(7, 4, 1), longProduct(3, 2, 1, 1, 1, 3)],
    [variable(4), longProduct(4, 1, 3, 2, 2, 2), powerReal]] },
  'inverse-derivatives': { families: { value, table: invTable, trig: invTrig, mixed }, tiers: [
    [invTable(2, 7, 3), invTrig('arctan', 3), value(1, 1, 0, 1), invTrig('arcsin', 2)],
    [value(1, 2, -1, 2), mixed(0), invTrig('arccos', 5), mixed(1), value(2, 3, 4, -1), mixed(3)],
    [mixed(4), value(3, 1, 2, -2), arctanProof]] },
  'linear-approximation': { families: { root: rootE, cube, linearize, binomial, errorIn, percent }, tiers: [
    [rootE(4, 1), linearize(0), percent(2, 3, 0), rootE(10, -1)],
    [cube(2, 1), linearize(6), binomial(1, 2, 3), errorIn(1, 10, 1), percent(3, 2, 1), linearize(7)],
    [cube(3, -2), binomial(-2, 3, -3), over]] },
  'related-rates': { families: { ladder: ladderF, cars, sphere, cone, shadow }, tiers: [
    [ladderF(0, 0, 1), sphere(3, 2, 1), ladderF(1, 0, 2), sphere(2, 6, 0)],
    [cars(0, 6, 8, 1), shadow(5, 1), ladderF(3, 1, 3), cone(3, 2, 2), sphere(5, 10, 0), cars(1, 5, 6, 0)],
    [cone(2, 3, 5), shadow(6, 3), rateIdea]] },
};
