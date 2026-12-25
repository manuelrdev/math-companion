import { bank, ex, family, fr, num, one, pick, proof, set, t, tx, val, type ExerciseSet } from '../../authoring';
import { exact, INSIDE, quadrant, rad, SPECIAL, type TrigName } from '../values';

const D = Math.PI / 180;
const FN: TrigName[] = ['sin', 'cos', 'tan', 'csc', 'sec', 'cot'];
const f = (n: TrigName, x: number) => ({ sin: Math.sin(x), cos: Math.cos(x), tan: Math.tan(x), cot: Math.cos(x) / Math.sin(x), sec: 1 / Math.cos(x), csc: 1 / Math.sin(x) })[n];
const Q = ['I', 'II', 'III', 'IV'] as const;
const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]] as const;
/** Coordinates (x, y, r) with integer sides in the given quadrant. */
const point = (i: number, sw: number, q: number): [number, number, number] => { const [a, b, r] = TRI[i]!, x = sw ? b : a, y = sw ? a : b; return [q === 2 || q === 3 ? -x : x, q >= 3 ? -y : y, r]; };
const of = (n: TrigName, x: number, y: number, r: number) => ({ sin: fr(y, r), cos: fr(x, r), tan: fr(y, x), csc: fr(r, y), sec: fr(r, x), cot: fr(x, y) })[n];

// ---------------------------------------------------------------- unit circle

const pythagorean = family('pythagorean', (r) => [r.int(0, 4), r.int(0, 1), r.int(1, 4), r.int(0, 1)], (i, sw, q, k) => {
  const [x, y, R] = point(i, sw, q), given = k ? 'sin' : 'cos', want = k ? 'cos' : 'sin';
  return { q: `The angle $\\theta$ is in quadrant ${Q[q - 1]!} and $\\${given}\\theta = ${tx(of(given, x, y, R))}$. Find $\\${want}\\theta$.`, a: num(of(want, x, y, R)), h: [t`Use $\sin^2\theta + \cos^2\theta = 1$.`, `In quadrant ${Q[q - 1]!} the ${want === 'sin' ? 'sine' : 'cosine'} is ${(k ? x : y) > 0 ? 'positive' : 'negative'}.`],
    s: [[`\\${want}^2\\theta = 1 - \\left(${tx(of(given, x, y, R))}\\right)^2 = ${tx(fr((k ? x : y) ** 2, R * R))}`, 'Solve the identity for the unknown square.'], [`\\${want}\\theta = ${tx(of(want, x, y, R))}`, 'The quadrant fixes the sign of the root.']], check: () => x * x + y * y === R * R };
});
const terminal = family('terminal', (r) => [r.int(0, 4), r.int(0, 1), r.int(1, 4), r.int(0, 2)], (i, sw, q, k) => {
  const [x, y, R] = point(i, sw, q), n = FN[k]!;
  return { q: `The point $(${x}, ${y})$ lies on the terminal side of $\\theta$. Find $\\${n}\\theta$.`, a: num(of(n, x, y, R)), h: ['Find the distance of the point from the origin.', t`$r = \sqrt{${x * x} + ${y * y}} = ${R}$.`], s: [[t`r = ${R}`, 'Pythagoras. A distance is positive.'], [`\\${n}\\theta = ${tx(of(n, x, y, R))}`, ['Vertical coordinate over $r$.', 'Horizontal coordinate over $r$.', 'Vertical over horizontal.'][k]!]], check: () => Math.abs(f(n, Math.atan2(y, x)) - [y / R, x / R, y / x][k]!) < 1e-9 };
});
const onCircle = family('coords', (r) => [r.int(0, 4), r.int(0, 1), r.int(1, 4)], (i, sw, q) => {
  const [x, y, R] = point(i, sw, q);
  return { q: t`The point $\left(${tx(fr(x, R))}, y\right)$ is on the unit circle, ${q <= 2 ? 'above' : 'below'} the horizontal axis. Find $y$.`, a: num(fr(y, R)), h: [t`Points of the unit circle satisfy $x^2 + y^2 = 1$.`, t`$y^2 = ${tx(fr(y * y, R * R))}$.`], s: [[t`y^2 = 1 - ${tx(fr(x * x, R * R))} = ${tx(fr(y * y, R * R))}`, 'Put in the known coordinate.'], [t`y = ${tx(fr(y, R))}`, `The point is ${q <= 2 ? 'above' : 'below'} the axis.`]], check: ['same', `${y < 0 ? '-' : ''}sqrt(1 - (${x}/${R})^2)`] };
});
const quarter = family('coords', (r) => [r.int(-4, 8), r.int(0, 1)], (k, w) => {
  const a = 90 * k, n = w ? 'cos' : 'sin', v = exact(n, a)!;
  return { q: `Find $\\${n} ${tx(rad(a))}$${a === 0 ? '' : ' (radians)'}.`, a: num(v), h: ['Where on the circle is this point?', t`It is at $(${exact('cos', a)!}, ${exact('sin', a)!})$.`], s: [[`\\${n} ${tx(rad(a))} = ${v}`, w ? 'The horizontal coordinate.' : 'The vertical coordinate.']], check: () => Math.abs(f(n, a * D) - Number(v)) < 1e-9 };
});
const identityProof = one('pythagorean', {
  q: t`Prove that $\sin^2\theta + \cos^2\theta = 1$ for every angle, not only for acute ones. Put the steps in order.`, a: proof([t`By definition, $P = (\cos\theta, \sin\theta)$ lies on the circle with radius 1 around the origin.`, t`So the distance from $P$ to the origin is 1.`, t`By the distance formula, $\sqrt{(\cos\theta)^2 + (\sin\theta)^2} = 1$.`, t`Square both sides.`], [t`In a right triangle with acute angle $\theta$, the legs are $\sin\theta$ and $\cos\theta$.`, t`Test the claim at $0^\circ$, $90^\circ$ and $180^\circ$.`]),
  h: ['A proof with a triangle works only for acute angles.', 'Start from the definition with coordinates.'], s: [[t`\cos^2\theta + \sin^2\theta = |OP|^2 = 1`, 'The distance formula works in every quadrant. Checking examples proves nothing about the other angles.']],
});

// ---------------------------------------------------------------------- signs

const POS: Record<TrigName, number[]> = { sin: [1, 2], csc: [1, 2], cos: [1, 4], sec: [1, 4], tan: [1, 3], cot: [1, 3] };
const quadrantFrom = family('quadrant', (r): [number, number, number] => { for (;;) { const a = r.int(0, 5), b = r.int(0, 5); if (POS[FN[a]!] !== POS[FN[b]!] && POS[FN[a]!].join() !== POS[FN[b]!].join()) return [a, b, r.int(1, 4)]; } }, (i, j, q) => {
  const [a, b] = [FN[i]!, FN[j]!], s = (n: TrigName) => (POS[n].includes(q) ? '>' : '<');
  return { q: `In which quadrant is $\\theta$ if $\\${a}\\theta ${s(a)} 0$ and $\\${b}\\theta ${s(b)} 0$?`, a: pick(`Quadrant ${Q[q - 1]!}`, ...Q.filter((_, k) => k !== q - 1).map((n) => `Quadrant ${n}`)), h: ['Handle one condition at a time.', `$\\${a}\\theta > 0$ in quadrants ${POS[a].map((k) => Q[k - 1]!).join(' and ')}.`], s: [[`\\${a}\\theta ${s(a)} 0, \\quad \\${b}\\theta ${s(b)} 0`, `$\\${b}\\theta > 0$ in quadrants ${POS[b].map((k) => Q[k - 1]!).join(' and ')}. Only quadrant ${Q[q - 1]!} fits both conditions.`]] };
});
const signOf = family('sign', (r): [number, number] => { for (;;) { const a = r.int(91, 700); if (a % 90) return [r.int(0, 5), a]; } }, (i, a) => {
  const n = FN[i]!, q = quadrant(a), pos = POS[n].includes(q);
  return { q: `Is $\\${n} ${a}^\\circ$ positive, negative or zero?`, a: pick(pos ? 'Positive' : 'Negative', pos ? 'Negative' : 'Positive', 'Zero'), h: ['Find the quadrant.', `$${a}^\\circ$ ends in quadrant ${Q[q - 1]!}.`], s: [[`\\${n} ${a}^\\circ ${pos ? '>' : '<'} 0`, `In quadrant ${Q[q - 1]!} the point has ${q === 1 || q === 4 ? 'positive' : 'negative'} horizontal and ${q <= 2 ? 'positive' : 'negative'} vertical coordinate.`]], check: () => f(n, a * D) > 0 === pos };
});
const evenOdd = family('evenOdd', (r) => [r.int(0, 5), r.pick([1, 2, 3, 4, 6]), r.pick([5, 7]), r.int(0, 1)], (i, a, b, neg) => {
  const n = FN[i]!, even = n === 'cos' || n === 'sec', v = `${neg ? '-' : ''}${a}/${b}`, w = `${(neg === 1) === even ? '-' : ''}${a}/${b}`, big = n === 'csc' || n === 'sec' ? [`${neg ? '-' : ''}${b}/${a > 4 ? 4 : a}`, `${(neg === 1) === even ? '-' : ''}${b}/${a > 4 ? 4 : a}`] : [v, w];
  return { q: `Given $\\${n}\\theta = ${tx(big[0]!)}$, find $\\${n}(-\\theta)$.`, a: num(big[1]!), h: [t`$-\theta$ is the mirror image in the horizontal axis.`, 'The horizontal coordinate stays, the vertical one changes sign.'], s: [[`\\${n}(-\\theta) = ${even ? '' : '-'}\\${n}\\theta = ${tx(big[1]!)}`, even ? 'It depends only on the cosine, which is even.' : 'It contains the sine once, so it is odd.']] };
});
const shift = family('evenOdd', (r) => [r.int(0, 3), r.int(0, 1), r.int(1, 8), r.int(1, 9)], (k, w, a, b0) => {
  const b = b0 + a, n = w ? 'cos' : 'sin', arg = [t`180^\circ - \theta`, t`180^\circ + \theta`, t`360^\circ - \theta`, t`\theta + 360^\circ`][k]!, s = (w ? [-1, -1, 1, 1] : [1, -1, -1, 1])[k]!, v = fr(s * a, b);
  return { q: `Given $\\${n}\\theta = ${tx(fr(a, b))}$, find $\\${n}(${arg})$.`, a: num(v), h: ['Draw $P$ and its image on the unit circle.', ['It is a reflection in the vertical axis.', 'It is a half turn.', 'It is a reflection in the horizontal axis.', 'It is a full turn.'][k]!], s: [[`\\${n}(${arg}) = ${s < 0 ? '-' : ''}\\${n}\\theta = ${tx(v)}`, `The ${w ? 'horizontal' : 'vertical'} coordinate ${s < 0 ? 'changes sign' : 'stays the same'}.`]], check: () => { const th = w ? Math.acos(a / b) : Math.asin(a / b), z = [Math.PI - th, Math.PI + th, -th, th][k]!; return Math.abs((w ? Math.cos(z) : Math.sin(z)) - (s * a) / b) < 1e-9; } };
});
const signIdea = one('sign', {
  q: t`An angle satisfies $\sin\theta \cos\theta < 0$. What can you say about $\tan\theta$?`, a: pick(t`$\tan\theta < 0$, because $\tan\theta$ has the same sign as $\sin\theta\cos\theta$`, t`$\tan\theta > 0$, because one factor is negative`, t`Nothing, because the quadrant is not known`, t`$\tan\theta$ is undefined`),
  h: ['Compare a product and a quotient of the same two numbers.', t`$\tan\theta = \frac{\sin\theta\cos\theta}{\cos^2\theta}$.`], s: [[t`\tan\theta = \frac{\sin\theta \cos\theta}{\cos^2\theta}`, 'The denominator is positive, so both sides have the same sign. The angle is in quadrant II or IV.']],
});

// -------------------------------------------------------------- six functions

const all = family('all', (r): [number, number, number, number, number] => { for (;;) { const a = r.int(0, 5), b = r.int(0, 5); if (a !== b) return [r.int(0, 4), r.int(0, 1), r.int(1, 4), a, b]; } }, (i, sw, q, a, b) => {
  const [x, y, R] = point(i, sw, q), [g, w] = [FN[a]!, FN[b]!];
  return { q: `$\\theta$ is in quadrant ${Q[q - 1]!} and $\\${g}\\theta = ${tx(of(g, x, y, R))}$. Find $\\${w}\\theta$.`, a: num(of(w, x, y, R)), h: ['Find a point on the terminal side that fits.', t`$x = ${x}$, $y = ${y}$, $r = ${R}$.`], s: [[t`(x, y) = (${x}, ${y}), \; r = ${R}`, `The signs come from quadrant ${Q[q - 1]!}.`], [`\\${w}\\theta = ${tx(of(w, x, y, R))}`, 'Read it from the coordinates.']], check: () => Math.abs(f(g, Math.atan2(y, x)) - ({ sin: y / R, cos: x / R, tan: y / x, csc: R / y, sec: R / x, cot: x / y })[g]) < 1e-9 };
});
const undef = family('undefined', (r) => [r.int(2, 5), r.int(0, 3)], (i, k) => {
  const n = FN[i]!, vert = n === 'tan' || n === 'sec', bad = vert ? [90, 270] : [0, 180], good = vert ? [0, 180] : [90, 270], w = bad[k % 2]!;
  return { q: `At which of these angles is $\\${n}\\theta$ undefined?`, a: pick(`$${w}^\\circ$`, `$${good[0]!}^\\circ$`, `$${good[1]!}^\\circ$`, `$${k < 2 ? 45 : 60}^\\circ$`), h: ['Write it with sine and cosine.', `The denominator is $\\${vert ? 'cos' : 'sin'}\\theta$.`], s: [[`\\${vert ? 'cos' : 'sin'} ${w}^\\circ = 0`, 'Division by zero, so there is no value.']], check: () => Math.abs(Math[vert ? 'cos' : 'sin'](w * D)) < 1e-9 };
});
const identity = family('identity', (r) => [r.int(2, 9), r.int(0, 1), r.int(0, 1)], (m, k, w) => {
  const [g, n] = k ? ['cot', 'csc'] : ['tan', 'sec'];
  return w ? { q: `$\\${g}\\theta = ${m}$. Find $\\${n}^2\\theta$.`, a: num(m * m + 1), h: ['Which Pythagorean identity contains both?', `$1 + \\${g}^2\\theta = \\${n}^2\\theta$.`], s: [[`\\${n}^2\\theta = 1 + ${m}^2 = ${m * m + 1}`, 'No need to find the angle.']], check: () => { const x = k ? Math.atan(1 / m) : Math.atan(m); return Math.abs(f(n as TrigName, x) ** 2 - m * m - 1) < 1e-6; } }
    : { q: `$\\theta$ is acute and $\\${n}\\theta = ${m}$. Find $\\${g}\\theta$ exactly.`, a: ex(`sqrt(${m * m - 1})`, { variables: [] }), h: ['Which Pythagorean identity contains both?', `$\\${g}^2\\theta = \\${n}^2\\theta - 1$.`], s: [[`\\${g}\\theta = \\sqrt{${m}^2 - 1} = \\sqrt{${m * m - 1}}`, 'Positive, because the angle is acute.']], check: () => { const x = k ? Math.asin(1 / m) : Math.acos(1 / m); return Math.abs(f(g as TrigName, x) - Math.sqrt(m * m - 1)) < 1e-6; } };
});
const SIMPLE: [string, string, string[], string, string][] = [
  [t`\tan\theta\cos\theta`, t`\sin\theta`, [t`\cos\theta`, t`\sec\theta`, '1'], t`\frac{\sin\theta}{\cos\theta} \cdot \cos\theta = \sin\theta`, 'The cosine cancels.'], [t`\cot\theta\sin\theta`, t`\cos\theta`, [t`\sin\theta`, t`\csc\theta`, '1'], t`\frac{\cos\theta}{\sin\theta} \cdot \sin\theta = \cos\theta`, 'The sine cancels.'],
  [t`\sec\theta\cot\theta`, t`\csc\theta`, [t`\sin\theta`, t`\tan\theta`, t`\cos\theta`], t`\frac{1}{\cos\theta} \cdot \frac{\cos\theta}{\sin\theta} = \frac{1}{\sin\theta}`, 'The cosine cancels.'], [t`\csc\theta\tan\theta`, t`\sec\theta`, [t`\cos\theta`, t`\cot\theta`, t`\sin\theta`], t`\frac{1}{\sin\theta} \cdot \frac{\sin\theta}{\cos\theta} = \frac{1}{\cos\theta}`, 'The sine cancels.'],
  [t`\sec^2\theta - \tan^2\theta`, '1', [t`\cos^2\theta`, '0', t`-1`], t`1 + \tan^2\theta = \sec^2\theta`, 'Subtract the squared tangent.'], [t`\sin\theta\csc\theta`, '1', [t`\sin^2\theta`, '0', t`\tan\theta`], t`\sin\theta \cdot \frac{1}{\sin\theta} = 1`, 'Reciprocals.'],
];
const simplify = bank('identity', SIMPLE.map(([q, a, w, st, why]) => ({ q: `Simplify $${q}$.`, a: pick(`$${a}$`, ...w.map((x) => `$${x}$`)), h: ['Write everything with sine and cosine.', 'Then cancel.'], s: [[st, why]] })));
const secIdea = one('undefined', {
  q: t`Why is there no angle with $\sec\theta = \frac{1}{2}$?`, a: pick(t`It would need $\cos\theta = 2$, but $|\cos\theta| \le 1$`, t`Because $\sec 60^\circ = 2$`, t`Because $\sec\theta$ is always positive`, t`There is one: $\theta = 60^\circ$`), h: ['Turn it into a statement about the cosine.', t`$\cos\theta = \frac{1}{\sec\theta}$.`], s: [[t`\sec\theta = \tfrac{1}{2} \Rightarrow \cos\theta = 2`, t`Impossible on the unit circle. So $|\sec\theta| \ge 1$ always: in the picture it reaches from the center to a point outside or on the circle.`]],
});

// --------------------------------------------------------------- exact values

const name = (n: TrigName, a: number, r: boolean) => `\\${n} ${r ? tx(rad(a)) : `${a}^\\circ`}`;
const valueSteps = (n: TrigName, a: number, v: string): [string, string][] => { const ref = Math.min(((a % 180) + 180) % 180, 180 - (((a % 180) + 180) % 180)); return [[`${name(n, a, false)} = ${v.startsWith('-') ? '-' : ''}\\${n} ${ref}^\\circ = ${tx(v)}`, `Reference angle ${ref}°, quadrant ${Q[quadrant(a) - 1]!}.`]]; };
const sincos = family('sincos', (r) => [r.pick(INSIDE.filter((d) => d > 90)), r.int(0, 1)], (a, w) => {
  const n = FN[w]!, v = exact(n, a)!;
  return { q: `Find the exact value of $${name(n, a, false)}$.`, a: val(v), h: ['Find the reference angle and the quadrant.', `Quadrant ${Q[quadrant(a) - 1]!}: the ${w ? 'cosine' : 'sine'} is ${v.startsWith('-') ? 'negative' : 'positive'}.`], s: valueSteps(n, a, v), check: ['same', `${n}(${a}*pi/180)`] };
});
const others = family('others', (r) => [r.pick(INSIDE.filter((d) => d > 90)), r.int(2, 5)], (a, w) => {
  const n = FN[w]!, v = exact(n, a)!;
  return { q: `Find the exact value of $${name(n, a, false)}$.`, a: val(v, 'rationalized'), h: ['Start from sine and cosine.', t`$\sin ${a}^\circ = ${tx(exact('sin', a)!)}$ and $\cos ${a}^\circ = ${tx(exact('cos', a)!)}$.`], s: valueSteps(n, a, v), check: ['same', { tan: `tan(${a}*pi/180)`, cot: `1/tan(${a}*pi/180)`, sec: `1/cos(${a}*pi/180)`, csc: `1/sin(${a}*pi/180)`, sin: '0', cos: '0' }[n]] };
});
const radians = family('sincos', (r) => [r.pick(INSIDE), r.int(-2, 2), r.int(0, 2)], (a0, k, w) => {
  const a = a0 + 360 * k, n = FN[w]!, v = exact(n, a)!;
  return { q: `Find the exact value of $${name(n, a, true).replace(/ (-.*)$/, '\\left($1\\right)')}$.`, a: val(v), h: ['Remove full turns, then find the reference angle.', t`It is coterminal with $${tx(rad(a0))}$, which is $${a0}^\circ$.`], s: [[t`${tx(rad(a))} \to ${tx(rad(a0))}`, 'Same point on the circle.'], ...valueSteps(n, a0, v)], check: ['same', `${n}((${a})*pi/180)`] };
});
const reverse = family('reverse', (r) => [r.pick(INSIDE), r.int(0, 2)], (a, w) => {
  const n = FN[w]!, v = exact(n, a)!, sol = SPECIAL.filter((d) => exact(n, d) === v).map(String);
  return { q: `Find all $\\theta$ with $0^\\circ \\le \\theta < 360^\\circ$ and $\\${n}\\theta = ${tx(v)}$. Give the numbers of degrees.`, a: set(sol), h: ['First find the reference angle, without the sign.', `Then choose the quadrants where the ${['sine', 'cosine', 'tangent'][w]!} is ${v.startsWith('-') ? 'negative' : 'positive'}.`], s: [[t`\theta = ${sol[0]!}^\circ \text{ or } ${sol[1]!}^\circ`, `One solution in each of two quadrants: ${sol.map((d) => Q[quadrant(Number(d)) - 1]!).join(' and ')}.`]], check: () => sol.length === 2 && sol.every((d) => Math.abs(f(n, Number(d) * D) - f(n, a * D)) < 1e-9) };
});
const expression = family('expression', (r) => [r.pick([120, 150, 210, 240, 300, 330]), r.pick([30, 60, 120, 150, 210, 330])], (a, b) => {
  const ns = exact('sin', a)!, nc = exact('cos', b)!, same = ns.includes('sqrt') === nc.includes('sqrt'), sgn = (s: string) => (s.startsWith('-') ? -1 : 1), p = sgn(ns) * sgn(nc) < 0 ? '-' : '', v = same ? `${p}${ns.includes('sqrt') ? '3/4' : '1/4'}` : `${p}sqrt(3)/4`;
  return { q: t`Evaluate $\sin ${a}^\circ \cdot \cos ${b}^\circ$ exactly.`, a: val(v), h: ['Find both values first.', t`$\sin ${a}^\circ = ${tx(ns)}$.`], s: [[t`\left(${tx(ns)}\right)\left(${tx(nc)}\right) = ${tx(v)}`, 'Multiply. Watch the signs.']], check: ['same', `sin(${a}*pi/180)*cos(${b}*pi/180)`] };
});
const sumIdea = one('expression', {
  q: t`Find $\cos 1^\circ + \cos 2^\circ + \cos 3^\circ + \dots + \cos 179^\circ$ without a calculator.`, a: pick(t`$0$, because $\cos(180^\circ - \theta) = -\cos\theta$ pairs the terms`, t`$1$, because $\cos 90^\circ = 1$`, t`$179 \cdot \cos 90^\circ + 1$`, t`$-1$, because more terms are negative`),
  h: ['Pair the first term with the last one.', t`$\cos 179^\circ = -\cos 1^\circ$.`], s: [[t`\cos\theta + \cos(180^\circ - \theta) = 0`, 'Mirror images in the vertical axis have opposite horizontal coordinates.'], [t`\cos 90^\circ = 0`, 'Only the middle term has no partner, and it is 0.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'unit-circle': { families: { pythagorean, terminal, onCircle, quarter }, tiers: [
    [quarter(1, 0), terminal(0, 0, 1, 0), onCircle(0, 0, 1), quarter(2, 1)],
    [pythagorean(0, 0, 2, 0), terminal(1, 0, 3, 2), onCircle(2, 1, 4), pythagorean(3, 1, 4, 1), quarter(-3, 0), terminal(2, 1, 2, 1)],
    [pythagorean(4, 0, 3, 1), terminal(3, 0, 4, 0), identityProof]] },
  signs: { families: { quadrant: quadrantFrom, sign: signOf, evenOdd, shift }, tiers: [
    [signOf(0, 200), signOf(1, 300), quadrantFrom(0, 1, 2), evenOdd(0, 3, 5, 0)],
    [quadrantFrom(2, 0, 3), signOf(4, 590), shift(0, 1, 2, 1), evenOdd(4, 3, 7, 0), shift(1, 0, 1, 2), quadrantFrom(5, 4, 4)],
    [shift(2, 0, 3, 5), signOf(3, 460), signIdea]] },
  'six-functions': { families: { all, undef, identity, simplify }, tiers: [
    [all(0, 0, 1, 0, 3), all(0, 0, 1, 1, 4), undef(2, 0), simplify(0)],
    [all(1, 0, 2, 0, 2), all(2, 1, 3, 2, 4), identity(2, 0, 1), simplify(2), undef(5, 3), identity(3, 0, 0)],
    [all(3, 0, 4, 5, 3), simplify(4), secIdea]] },
  'exact-values': { families: { sincos, others, radians, reverse, expression }, tiers: [
    [sincos(150, 0), sincos(120, 1), others(135, 2), sincos(210, 0)],
    [others(240, 2), radians(300, 0, 1), reverse(30, 0), others(330, 4), radians(225, -1, 0), reverse(120, 1)],
    [reverse(150, 2), expression(240, 150), sumIdea]] },
};
