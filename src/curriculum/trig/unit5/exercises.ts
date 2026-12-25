import { bank, eqn, ex, family, fr, num, nz, one, pick, proof, sg, t, tup, tx, type ExerciseSet } from '../../authoring';
import { exact, rad, SPECIAL } from '../values';

const D = Math.PI / 180;
const deg = (d: number) => t`${d}^\circ`;
const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]] as const;

// -------------------------------------------------------------- law of sines

const side = family('side', (r) => [r.int(25, 80), r.int(30, 85), r.int(5, 30)], (A, B, a) => {
  const v = (a * Math.sin(B * D)) / Math.sin(A * D);
  return { q: t`In a triangle, $A = ${deg(A)}$, $B = ${deg(B)}$ and $a = ${a}$. Find $b$ to two decimal places.`, a: num(v.toFixed(2), 0.01), h: ['You know a side and its opposite angle.', t`$\frac{b}{\sin ${deg(B)}} = \frac{${a}}{\sin ${deg(A)}}$.`], s: [[t`b = \frac{${a}\sin ${deg(B)}}{\sin ${deg(A)}} \approx ${v.toFixed(2)}`, `The ${B > A ? 'larger' : B < A ? 'smaller' : 'equal'} angle faces the ${B > A ? 'longer' : B < A ? 'shorter' : 'equal'} side.`]], check: () => { const C = Math.PI - (A + B) * D, c = (a * Math.sin(C)) / Math.sin(A * D); return Math.abs(v * v - (a * a + c * c - 2 * a * c * Math.cos(B * D))) < 1e-6; } };
});
const exactSide = family('side', (r) => [r.int(2, 12), r.int(0, 3)], (n, k) => {
  const [A, B, v] = ([[30, 45, `${n}sqrt(2)`], [30, 90, `${2 * n}`], [45, 30, `${n}sqrt(2)/2`], [30, 60, `${n}sqrt(3)`]] as const)[k]!;
  return { q: t`In a triangle, $A = ${deg(A)}$, $B = ${deg(B)}$ and $a = ${n}$. Find $b$ exactly.`, a: num(v), h: ['Use the law of sines with exact values.', t`$\sin ${deg(A)} = ${tx(exact('sin', A)!)}$ and $\sin ${deg(B)} = ${tx(exact('sin', B)!)}$.`], s: [[t`b = ${n} \cdot \frac{\sin ${deg(B)}}{\sin ${deg(A)}} = ${tx(v)}`, 'Divide the exact values.']], check: ['same', `${n}*sin(${B}*pi/180)/sin(${A}*pi/180)`] };
});
const countTri = family('ambiguous', (r): [number, number, number] => { for (;;) { const b = r.int(6, 14), A = r.pick([30, 35, 40, 50, 65]), a = r.int(2, 18), h = b * Math.sin(A * D); if (Math.abs(a - h) > 0.4 && a !== b) return [a, b, A]; } }, (a, b, A) => {
  const h = b * Math.sin(A * D), n = a < h ? 0 : a < b ? 2 : 1, N = ['None', 'One', 'Two'];
  return { q: t`How many triangles have $A = ${deg(A)}$, $b = ${b}$ and $a = ${a}$?`, a: pick(N[n]!, ...N.filter((_, i) => i !== n), 'Infinitely many'), h: ['Compare $a$ with the height $b\\sin A$ and with $b$.', t`$h = ${b}\sin ${deg(A)} \approx ${h.toFixed(2)}$.`], s: [[n === 0 ? t`${a} < ${h.toFixed(2)}` : n === 2 ? t`${h.toFixed(2)} < ${a} < ${b}` : t`${a} > ${b}`, ['Side $a$ is too short to reach the ground line.', 'Only one meeting point lies on the right side of $A$.', 'Side $a$ reaches the ground line twice.'][n]!]],
    check: () => { let c = 0; for (let B = 0.05; B < 180 - A; B += 0.1) { const f = (x: number) => a * Math.sin(x * D) - b * Math.sin(A * D); if (f(B) < 0 !== f(B + 0.1) < 0 && B + 0.1 < 180 - A) c++; } return c === n; } };
});
const secondAngle = family('ambiguous', (r): [number, number, number] => { for (;;) { const b = r.int(6, 14), A = r.pick([25, 30, 35, 40, 50]), a = r.int(4, b - 1); if (a > b * Math.sin(A * D) + 0.4) return [a, b, A]; } }, (a, b, A) => {
  const B = Math.asin((b * Math.sin(A * D)) / a) / D;
  return { q: t`Two triangles have $A = ${deg(A)}$, $b = ${b}$, $a = ${a}$. Find the obtuse angle $B$ in degrees, to one decimal place.`, a: num((180 - B).toFixed(1), 0.1), h: ['Find $\\sin B$ first.', t`The acute solution is $B \approx ${B.toFixed(1)}^\circ$.`], s: [[t`\sin B = \frac{${b}\sin ${deg(A)}}{${a}} \approx ${Math.sin(B * D).toFixed(4)}`, 'Law of sines.'], [t`B = 180^\circ - ${B.toFixed(1)}^\circ = ${(180 - B).toFixed(1)}^\circ`, 'Both angles have the same sine.']], check: () => Math.abs(b / Math.sin((180 - B) * D) - a / Math.sin(A * D)) < 1e-9 && 180 - B + A < 180 };
});
const area = family('area', (r) => [r.int(3, 14), r.int(3, 14), r.pick([30, 45, 60, 120, 135, 150])], (a, b, C) => {
  const sn = exact('sin', C)!, root = /sqrt\(\d\)/.exec(sn)?.[0] ?? '', v = `${fr(a * b, 4).replace(/^(\d+)/, (m) => (root ? `${m === '1' ? '' : m}${root}` : m))}`;
  return { q: t`Find the exact area of a triangle with sides ${a} and ${b} and the angle $${deg(C)}$ between them.`, a: num(v), h: ['There is a formula with two sides and the angle between them.', t`$\frac{1}{2}ab\sin C$.`], s: [[t`\tfrac{1}{2} \cdot ${a} \cdot ${b} \cdot ${tx(sn)} = ${tx(v)}`, t`$b\sin C$ is the height over side $a$.`]], check: ['same', `${a}*${b}*sin(${C}*pi/180)/2`] };
});
const sinesProof = one('side', {
  q: t`Derive $\frac{a}{\sin A} = \frac{b}{\sin B}$ for an acute triangle. Put the steps in order.`, a: proof([t`Draw the height $h$ from $C$ to side $c$.`, t`In the left right triangle, $h = b\sin A$.`, t`In the right one, $h = a\sin B$.`, t`So $b\sin A = a\sin B$.`, t`Divide by $\sin A\sin B$.`], [t`In the left right triangle, $h = b\cos A$.`, t`Divide by $h$.`]),
  h: ['Find one length that belongs to both parts of the triangle.', 'The height does.'], s: [[t`b\sin A = h = a\sin B`, 'One height, written twice. In an obtuse triangle the height falls outside, but $\\sin(180^\\circ - A) = \\sin A$ saves the argument.']],
});

// ------------------------------------------------------------ law of cosines

const NICE: [number, number, number, number][] = [[3, 8, 60, 7], [5, 8, 60, 7], [7, 15, 60, 13], [8, 15, 60, 13], [5, 21, 60, 19], [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19], [6, 10, 120, 14], [6, 16, 60, 14]];
const nice = family('side', (r) => [r.int(0, NICE.length - 1), r.int(0, 1)], (i, sw) => {
  const [p, q, C, c] = NICE[i]!, [a, b] = sw ? [q, p] : [p, q];
  return { q: t`In a triangle, $a = ${a}$, $b = ${b}$ and $C = ${deg(C)}$. Find $c$.`, a: num(c), h: ['You know two sides and the angle between them.', t`$\cos ${deg(C)} = ${C === 60 ? t`\frac{1}{2}` : t`-\frac{1}{2}`}$.`], s: [[t`c^2 = ${a * a} + ${b * b} ${C === 60 ? '-' : '+'} ${a * b} = ${c * c}`, t`$2ab\cos C = ${C === 60 ? '' : '-'}${a * b}$.`], [t`c = ${c}`, 'A length is positive.']], check: ['same', `sqrt(${a}^2+${b}^2-2*${a}*${b}*cos(${C}*pi/180))`] };
});
const sideC = family('side', (r) => [r.int(4, 15), r.int(4, 15), r.pick([25, 35, 40, 50, 70, 80, 100, 110, 140])], (a, b, C) => {
  const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(C * D));
  return { q: t`In a triangle, $a = ${a}$, $b = ${b}$ and $C = ${deg(C)}$. Find $c$ to two decimal places.`, a: num(c.toFixed(2), 0.01), h: ['Law of cosines.', t`$c^2 = ${a * a} + ${b * b} - ${2 * a * b}\cos ${deg(C)}$.`], s: [[t`c^2 \approx ${(c * c).toFixed(3)}`, C > 90 ? 'The cosine is negative, so the correction adds.' : 'Compute the product before you subtract.'], [t`c \approx ${c.toFixed(2)}`, 'Take the root.']], check: () => Math.abs(Math.hypot(b * Math.cos(C * D) - a, b * Math.sin(C * D)) - c) < 1e-9 };
});
const angle = family('angle', (r): [number, number, number] => { for (;;) { const a = r.int(3, 14), b = r.int(3, 14), c = r.int(3, 20); if (c < a + b - 0.5 && a < b + c - 0.5 && b < a + c - 0.5) return [a, b, c]; } }, (a, b, c) => {
  const C = Math.acos((a * a + b * b - c * c) / (2 * a * b)) / D, n = a * a + b * b - c * c;
  return { q: t`A triangle has sides $a = ${a}$, $b = ${b}$, $c = ${c}$. Find the angle $C$ in degrees, to one decimal place.`, a: num(C.toFixed(1), 0.1), h: ['Solve the law of cosines for the cosine.', t`$\cos C = \frac{${a * a} + ${b * b} - ${c * c}}{${2 * a * b}}$.`], s: [[t`\cos C = \frac{${n}}{${2 * a * b}} \approx ${(n / (2 * a * b)).toFixed(4)}`, `${n < 0 ? 'Negative, so the angle is obtuse.' : n === 0 ? 'Zero: a right angle.' : 'Positive, so the angle is acute.'}`], [t`C \approx ${C.toFixed(1)}^\circ`, 'Inverse cosine.']], check: () => Math.abs(a * a + b * b - 2 * a * b * Math.cos(C * D) - c * c) < 1e-6 };
});
const cosine = family('angle', (r): [number, number, number] => { for (;;) { const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 14); if (c < a + b && a < b + c && b < a + c) return [a, b, c]; } }, (a, b, c) => ({
  q: t`A triangle has sides ${a}, ${b} and ${c}. Find the exact cosine of the angle opposite the side ${c}.`, a: num(fr(a * a + b * b - c * c, 2 * a * b)), h: ['Call the opposite side $c$.', t`$\cos C = \frac{a^2 + b^2 - c^2}{2ab}$.`], s: [[t`\frac{${a * a} + ${b * b} - ${c * c}}{2 \cdot ${a} \cdot ${b}} = ${tx(fr(a * a + b * b - c * c, 2 * a * b))}`, 'Substitute.']], check: ['same', `(${a}^2+${b}^2-${c}^2)/(2*${a}*${b})`],
}));
const HERON: [number, number, number, number][] = [[13, 14, 15, 84], [5, 5, 6, 12], [5, 5, 8, 12], [7, 15, 20, 42], [9, 10, 17, 36], [10, 13, 13, 60], [11, 13, 20, 66], [8, 29, 35, 84], [4, 13, 15, 24], [3, 25, 26, 36]];
const heron = family('angle', (r) => [r.int(0, HERON.length - 1), r.int(1, 2)], (i, m) => {
  const [a, b, c, S] = HERON[i]!, s = (m * (a + b + c)) / 2;
  return { q: t`Find the area of a triangle with sides ${m * a}, ${m * b} and ${m * c}.`, a: num(m * m * S), h: ['Heron’s formula needs half of the perimeter.', t`$s = ${s}$.`], s: [[t`\sqrt{${s} \cdot ${s - m * a} \cdot ${s - m * b} \cdot ${s - m * c}} = ${m * m * S}`, t`$\sqrt{s(s - a)(s - b)(s - c)}$.`]], check: ['same', `sqrt(${s}*${s - m * a}*${s - m * b}*${s - m * c})`] };
});
const CHOOSE: [string, string, string, string][] = [
  ['two angles and one side', 'Law of sines', 'Law of cosines', 'The third angle follows, so a side and its opposite angle are known.'], ['three sides', 'Law of cosines', 'Law of sines', 'No angle is known, so the law of sines has nothing to start with.'],
  ['two sides and the angle between them', 'Law of cosines', 'Law of sines', 'No complete pair of a side and its opposite angle is known.'], ['two sides and the angle opposite one of them', 'Law of sines, with a check for a second triangle', 'Law of cosines, always with one solution', 'A pair is known, but this is the ambiguous case.'],
];
const choose = bank('choose', CHOOSE.map(([k, a, w, why]) => ({ q: `You know ${k} of a triangle. What do you use first?`, a: pick(a, w, 'Pythagoras', 'The angles alone are enough'), h: ['Do you know a side together with its opposite angle?', 'If yes, the law of sines can start.'], s: [[a.startsWith('Law of s') ? t`\frac{a}{\sin A} = \frac{b}{\sin B}` : t`c^2 = a^2 + b^2 - 2ab\cos C`, why]] })));
const cosIdea = one('choose', {
  q: t`A triangle has sides 6, 7 and 10. Without finding any angle: is it acute, right or obtuse?`, a: pick(t`Obtuse, because $10^2 > 6^2 + 7^2$`, t`Acute, because $10 < 6 + 7$`, t`Right, because $6 + 7 > 10$`, 'You cannot tell without the angles'),
  h: ['The largest angle faces the longest side.', t`What is the sign of $a^2 + b^2 - c^2$?`], s: [[t`36 + 49 - 100 = -15 < 0`, 'So the cosine of the largest angle is negative, and that angle is obtuse.']],
});

// -------------------------------------------------------------------- polar

/** m times an exact value such as sqrt(3)/2. */
function times(m: number, v: string): string {
  if (v === '0') return '0';
  const root = /sqrt\(\d\)/.exec(v)?.[0] ?? '', [n, d] = fr(v.startsWith('-') ? -m : m, v.endsWith('/2') ? 2 : 1).split('/') as [string, string?];
  return `${root ? (n === '1' ? '' : n === '-1' ? '-' : n) + root : n}${d ? `/${d}` : ''}`;
}
const toRect = family('points', (r) => [r.int(2, 10), r.pick(SPECIAL)], (R, d) => {
  const [x, y] = [times(R, exact('cos', d)!), times(R, exact('sin', d)!)];
  return { q: t`Convert the polar point $\left(${R}, ${tx(rad(d))}\right)$ to rectangular coordinates, exactly.`, a: tup(x, y), h: [t`$x = r\cos\theta$ and $y = r\sin\theta$.`, t`$\cos ${tx(rad(d))} = ${tx(exact('cos', d)!)}$.`], s: [[t`x = ${R} \cdot ${exact('cos', d)!.startsWith('-') ? t`\left(${tx(exact('cos', d)!)}\right)` : tx(exact('cos', d)!)} = ${tx(x)}`, 'Horizontal part.'], [t`y = ${R} \cdot ${exact('sin', d)!.startsWith('-') ? t`\left(${tx(exact('sin', d)!)}\right)` : tx(exact('sin', d)!)} = ${tx(y)}`, 'Vertical part.']], check: () => { const val = (v: string) => { const m = /^(-?)(\d*)(?:sqrt\((\d)\))?(?:\/(\d))?$/.exec(v)!; return (m[1] ? -1 : 1) * Number(m[2] || 1) * Math.sqrt(Number(m[3] ?? 1)) / Number(m[4] ?? 1); }; return Math.abs((x === '0' ? 0 : val(x)) - R * Math.cos(d * D)) < 1e-9 && Math.abs((y === '0' ? 0 : val(y)) - R * Math.sin(d * D)) < 1e-9; } };
});
const toPolar = family('points', (r) => [r.int(1, 7), r.pick([45, 135, 225, 315, 90, 180, 270])], (m, d) => {
  const q = d % 90 !== 0, x = q ? m * Math.sign(Math.cos(d * D)) : m * Math.round(Math.cos(d * D)), y = q ? m * Math.sign(Math.sin(d * D)) : m * Math.round(Math.sin(d * D)), R = q ? `${m === 1 ? '' : m}sqrt(2)` : `${m}`;
  return { q: t`Write the point $(${x}, ${y})$ in polar coordinates $(r, \theta)$ with $r > 0$ and $0 \le \theta < 2\pi$.`, a: tup(R, rad(d)), h: ['First the distance, then the direction.', t`$r = \sqrt{${x * x} + ${y * y}}$. ${q ? 'Check the quadrant.' : 'The point lies on an axis.'}`], s: [[t`r = ${tx(R)}`, 'Distance from the pole.'], [t`\theta = ${tx(rad(d))}`, q ? t`The arctangent of $${y / x}$ alone does not decide the quadrant. The signs do.` : 'Read the direction from a sketch.']], check: () => Math.abs(Math.hypot(x, y) * Math.cos(d * D) - x) < 1e-9 && Math.abs(Math.hypot(x, y) * Math.sin(d * D) - y) < 1e-9 };
});
const equation = family('equations', (r) => [nz(r, -6, 6), r.int(0, 1)], (a, w) => {
  const f = w ? 'sin' : 'cos', v = w ? 'y' : 'x', [L, R] = ['x^2 + y^2', `${2 * a}${v}`];
  return { q: `Write $r = ${2 * a}\\${f}\\theta$ as an equation in $x$ and $y$.`, a: eqn(`${L} = ${R}`), h: ['Multiply both sides by $r$.', `$r^2 = x^2 + y^2$ and $r\\${f}\\theta = ${v}$.`], s: [[`r^2 = ${2 * a}r\\${f}\\theta`, 'Now both sides can be replaced.'], [`x^2 + y^2 = ${tx(R)}`, `A circle with radius ${Math.abs(a)} through the pole. Its center is $${w ? `(0, ${a})` : `(${a}, 0)`}$.`]], check: () => [0.3, 1.1, 2].every((th) => { const q = 2 * a * Math[f](th), x = q * Math.cos(th), y = q * Math.sin(th); return Math.abs(x * x + y * y - 2 * a * (w ? y : x)) < 1e-9; }) };
});
const lineP = family('equations', (r) => [nz(r, -5, 5), r.int(1, 6), nz(r, -9, 9)], (a, b, c) => ({
  q: t`The line $${a === 1 ? '' : a === -1 ? '-' : a}x + ${b === 1 ? '' : b}y = ${c}$ has the polar equation $r = \frac{${c}}{\dots}$. Find the denominator as a function of $\theta$ (type t for θ).`, a: ex(`${a}cos(t) + ${b}sin(t)`, { variables: ['t'] }), h: [t`Replace $x$ by $r\cos\theta$ and $y$ by $r\sin\theta$.`, 'Factor out $r$.'], s: [[t`r(${a === 1 ? '' : a === -1 ? '-' : a}\cos\theta + ${b === 1 ? '' : b}\sin\theta) = ${c}`, 'Then divide by the bracket.']], check: () => { const th = 0.9, q = c / (a * Math.cos(th) + b * Math.sin(th)); return Math.abs(a * q * Math.cos(th) + b * q * Math.sin(th) - c) < 1e-9; },
}));
const petals = family('curves', (r) => [r.int(2, 9), r.int(2, 7), r.int(0, 1)], (n, A, w) => ({
  q: `How many petals does the rose $r = ${A}\\${w ? 'sin' : 'cos'} ${n}\\theta$ have?`, a: num(n % 2 ? n : 2 * n), h: ['It depends on whether the factor of $\\theta$ is even or odd.', 'What do the parts with negative $r$ draw?'], s: [[n % 2 ? t`n = ${n} \text{ odd} \Rightarrow ${n} \text{ petals}` : t`n = ${n} \text{ even} \Rightarrow 2 \cdot ${n} = ${2 * n} \text{ petals}`, n % 2 ? 'The negative parts retrace the same petals.' : 'The negative parts draw new petals.']], check: () => { const tips = new Set<string>(); for (let k = 0; k < 2 * n; k++) { const th = ((w ? 90 : 0) + 180 * k) / n, q = Math.round(Math[w ? 'sin' : 'cos'](n * th * D)), a = (((q < 0 ? th + 180 : th) % 360) + 360) % 360; tips.add((Math.round(a * 1000) / 1000 % 360).toFixed(2)); } return tips.size === (n % 2 ? n : 2 * n); },
}));
const CURVES: [string, string, string[], string][] = [
  [t`$r = 4$`, 'A circle around the pole', ['A line through the pole', 'A spiral', 'A rose'], 'Every direction has the same distance.'], [t`$\theta = \frac{\pi}{3}$`, 'A line through the pole', ['A circle', 'A point', 'A spiral'], 'One direction, every distance, also negative ones.'],
  [t`$r = 2 + 2\cos\theta$`, 'A cardioid', ['A circle around the pole', 'A rose with 2 petals', 'A line'], 'The distance goes from 4 down to 0 and back once per turn.'], [t`$r = 0.3\theta$`, 'A spiral', ['A circle', 'A line', 'A cardioid'], 'The distance grows with every turn.'], [t`$r = 5\sin\theta$`, 'A circle through the pole', ['A circle around the pole', 'A rose with 5 petals', 'A line'], t`$x^2 + y^2 = 5y$.`],
];
const curves = bank('curves', CURVES.map(([q, a, w, why]) => ({ q: `What kind of curve is ${q}?`, a: pick(a, ...w), h: ['Let the arm turn. What happens to its length?', 'Try a few directions.'], s: [[q.replaceAll('$', ''), why]] })));
const polarIdea = one('points', {
  q: t`Which of these is a different point from the others?`, a: pick(t`$\left(2, \frac{4\pi}{3}\right)$`, t`$\left(2, \frac{\pi}{3}\right)$`, t`$\left(-2, \frac{4\pi}{3}\right)$`, t`$\left(2, -\frac{5\pi}{3}\right)$`), h: ['A full turn changes nothing. Half a turn together with a sign change of $r$ changes nothing either.', t`Bring each one to $r = 2$ and $0 \le \theta < 2\pi$.`], s: [[t`\left(-2, \tfrac{4\pi}{3}\right) = \left(2, \tfrac{\pi}{3}\right) = \left(2, -\tfrac{5\pi}{3}\right)`, t`$\left(2, \frac{4\pi}{3}\right)$ lies on the opposite side of the pole.`]],
});

// ---------------------------------------------------------------- de Moivre

const cplx = (a: number, b: number) => `${a === 0 ? '' : a}${b === 0 ? '' : `${b < 0 ? (a ? ' - ' : '-') : a ? ' + ' : ''}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`}` || '0';
const form = family('form', (r) => [r.int(1, 9), r.pick([45, 135, 225, 315, 90, 180, 270])], (m, d) => {
  const q = d % 90 !== 0, a = m * (q ? Math.sign(Math.cos(d * D)) : Math.round(Math.cos(d * D))), b = m * (q ? Math.sign(Math.sin(d * D)) : Math.round(Math.sin(d * D))), R = q ? `${m === 1 ? '' : m}sqrt(2)` : `${m}`;
  return { q: t`Write $z = ${cplx(a, b)}$ as $r(\cos\theta + i\sin\theta)$ with $0^\circ \le \theta < 360^\circ$. Give $(r, \theta)$ with $\theta$ in degrees.`, a: tup(R, d), h: ['Plot the number as a point.', t`$r = \sqrt{${a * a} + ${b * b}}$.`], s: [[t`r = ${tx(R)}, \quad \theta = ${d}^\circ`, 'Length and direction of the point.']], check: () => Math.abs(Math.hypot(a, b) * Math.cos(d * D) - a) < 1e-9 && Math.abs(Math.hypot(a, b) * Math.sin(d * D) - b) < 1e-9 };
});
const mul = (a: number, b: number, n: number): [number, number] => { let [x, y] = [1, 0]; for (let i = 0; i < n; i++) [x, y] = [x * a - y * b, x * b + y * a]; return [x, y]; };
const power = family('power', (r) => [r.pick([1, -1]), r.pick([1, -1]), r.int(3, 12)], (a, b, n) => {
  const d = (Math.atan2(b, a) / D + 360) % 360, [x, y] = mul(a, b, n), tot = (d * n) % 360;
  return { q: t`Compute $(${cplx(a, b)})^{${n}}$. Give the result $a + bi$ as $(a, b)$.`, a: tup(x, y), h: ['Write the base in trigonometric form.', t`$r = \sqrt{2}$ and $\theta = ${d}^\circ$.`], s: [[t`(\sqrt{2})^{${n}} = ${n % 2 ? `${2 ** ((n - 1) / 2)}\\sqrt{2}` : 2 ** (n / 2)}, \quad ${n} \cdot ${d}^\circ = ${d * n}^\circ \to ${tot}^\circ`, 'Power of the length, multiple of the angle.'], [t`${cplx(x, y)}`, 'Back to rectangular form.']], check: () => Math.abs(Math.SQRT2 ** n * Math.cos(n * d * D) - x) < 1e-6 && Math.abs(Math.SQRT2 ** n * Math.sin(n * d * D) - y) < 1e-6 };
});
const productZ = family('power', (r) => [r.int(2, 7), r.int(2, 7), r.int(2, 17) * 10, r.int(2, 17) * 10, r.int(0, 1)], (r1, r2, a, b, div) => {
  const R = div ? fr(r1, r2) : `${r1 * r2}`, th = (((div ? a - b : a + b) % 360) + 360) % 360;
  return { q: t`$z$ has length ${r1} and angle $${a}^\circ$, $w$ has length ${r2} and angle $${b}^\circ$. Find length and angle ($0^\circ \le \theta < 360^\circ$) of $${div ? t`\frac{z}{w}` : 'zw'}$, as $(r, \theta)$.`, a: tup(R, th), h: [div ? 'Divide the lengths. What happens to the angles?' : 'Multiply the lengths. What happens to the angles?', div ? 'Subtract them.' : 'Add them.'], s: [[t`r = ${tx(R)}, \quad \theta = ${a}^\circ ${div ? '-' : '+'} ${b}^\circ${(div ? a - b : a + b) === th ? '' : t` = ${div ? a - b : a + b}^\circ \to`}${(div ? a - b : a + b) === th ? ' =' : ''} ${th}^\circ`, div ? 'Division undoes multiplication.' : 'Lengths multiply, angles add.']], check: () => Math.abs(Math.cos((div ? a - b : a + b) * D) - Math.cos(th * D)) < 1e-9 };
});
const roots = family('roots', (r): [number, number, number] => { const n = r.int(3, 6), q = r.int(1, 3); return [n, q, r.pick([0, 60, 90, 120, 180, 240, 270].filter((d) => d % n === 0))]; }, (n, q, d) => ({
  q: t`$z$ has length ${q ** n} and angle $${d}^\circ$. Its $${n}$-th roots lie on a circle. Give the radius of that circle and the smallest positive angle of a root, in degrees, as $(r, \theta)$.`, a: tup(q, d === 0 ? 360 / n : d / n), h: ['The length of a root is the root of the length.', t`The angles are $\frac{${d}^\circ + 360^\circ k}{${n}}$.`], s: [[t`\sqrt[${n}]{${q ** n}} = ${q}`, 'Radius of the circle.'], [t`${Array.from({ length: n }, (_, k) => `${(d + 360 * k) / n}^\\circ`).join(', \\; ')}`, `The roots are ${360 / n}° apart. ${d === 0 ? 'Angle 0° is not positive, so the next one counts.' : 'The first one is the smallest.'}`]], check: () => { const th = d === 0 ? 360 / n : d / n; return Math.abs(Math.cos(n * th * D) - Math.cos(d * D)) < 1e-9 && Math.abs(Math.sin(n * th * D) - Math.sin(d * D)) < 1e-9; },
}));
const unityIdea = one('roots', {
  q: t`Let $w = \cos\frac{2\pi}{5} + i\sin\frac{2\pi}{5}$. What is $1 + w + w^2 + w^3 + w^4$?`, a: pick(t`$0$, because $w^5 = 1$ and $w \ne 1$ in $\frac{w^5 - 1}{w - 1}$`, t`$5$, because each term has length 1`, t`$1$, because the other four cancel`, t`$w^{10}$, by adding exponents`), h: ['This is a geometric sum.', t`De Moivre gives $w^5$.`], s: [[t`w^5 = \cos 2\pi + i\sin 2\pi = 1`, 'Five equal steps make a full turn.'], [t`1 + w + \dots + w^4 = \frac{w^5 - 1}{w - 1} = 0`, 'In the picture: five arrows to the corners of a regular pentagon balance each other.']],
});

// ------------------------------------------------------------------ vectors

const v2 = (a: number, b: number) => t`\langle ${a}, ${b} \rangle`;
const combine = family('add', (r) => [r.int(-6, 6), nz(r, -6, 6), nz(r, -6, 6), r.int(-6, 6), r.int(2, 5), nz(r, -4, 4)], (a, b, c, d, m, n) => ({
  q: t`Let $\vec u = ${v2(a, b)}$ and $\vec v = ${v2(c, d)}$. Find $${m}\vec u ${n < 0 ? '-' : '+'} ${Math.abs(n) === 1 ? '' : Math.abs(n)}\vec v$.`, a: tup(m * a + n * c, m * b + n * d), h: ['Work on each component separately.', t`First component: $${m} \cdot ${a < 0 ? `(${a})` : a} ${n < 0 ? '-' : '+'} ${Math.abs(n)} \cdot ${c < 0 ? `(${c})` : c}$.`], s: [[t`${v2(m * a, m * b)} + ${v2(n * c, n * d)} = ${v2(m * a + n * c, m * b + n * d)}`, 'Scale first, then add.']], check: () => (m * a + n * c) ** 2 + (m * b + n * d) ** 2 === m * m * (a * a + b * b) + n * n * (c * c + d * d) + 2 * m * n * (a * c + b * d),
}));
const unitV = family('length', (r) => [r.int(0, 3), r.int(0, 1), r.pick([1, -1]), r.pick([1, -1]), r.int(1, 3)], (i, sw, s1, s2, m) => {
  const [p, q, h] = TRI[i]!, x = s1 * m * (sw ? q : p), y = s2 * m * (sw ? p : q);
  return { q: t`Find the unit vector in the direction of $${v2(x, y)}$.`, a: tup(fr(x, m * h), fr(y, m * h)), h: ['Find the length first.', t`$\sqrt{${x * x} + ${y * y}} = ${m * h}$.`], s: [[t`\frac{1}{${m * h}}${v2(x, y)}`, 'Divide by the length. The result has length 1.']], check: () => Math.abs((x / (m * h)) ** 2 + (y / (m * h)) ** 2 - 1) < 1e-12 };
});
const lengthV = family('length', (r) => [r.int(0, 3), r.int(1, 4), r.pick([1, -1]), r.int(-5, 5), r.int(-5, 5)], (i, m, s, a, b) => {
  const [p, q, h] = TRI[i]!;
  return { q: t`Find the length of the vector from $(${a}, ${b})$ to $(${a + s * m * p}, ${b + m * q})$.`, a: num(m * h), h: ['Subtract the starting point from the end point.', t`The vector is $${v2(s * m * p, m * q)}$.`], s: [[t`\sqrt{${(m * p) ** 2} + ${(m * q) ** 2}} = ${m * h}`, 'Pythagoras.']], check: ['same', `sqrt(${(m * p) ** 2}+${(m * q) ** 2})`] };
});
const dot = family('dot', (r) => [nz(r, -7, 7), r.int(-7, 7), r.int(-7, 7), nz(r, -7, 7)], (a, b, c, d) => ({
  q: t`Find $${v2(a, b)} \cdot ${v2(c, d)}$.`, a: num(a * c + b * d), h: ['Multiply matching components and add.', 'The result is a number.'], s: [[t`${a} \cdot ${c < 0 ? `(${c})` : c} + ${b < 0 ? `(${b})` : b} \cdot ${d < 0 ? `(${d})` : d} = ${a * c + b * d}`, a * c + b * d === 0 ? 'Zero: the vectors are perpendicular.' : a * c + b * d > 0 ? 'Positive: the angle is acute.' : 'Negative: the angle is obtuse.']], check: () => { const [u, v] = [Math.hypot(a, b), Math.hypot(c, d)]; return Math.abs(u * v * Math.cos(Math.atan2(d, c) - Math.atan2(b, a)) - a * c - b * d) < 1e-9; },
}));
const angleV = family('dot', (r): [number, number, number, number] => { for (;;) { const v = [r.int(-6, 6), r.int(-6, 6), r.int(-6, 6), r.int(-6, 6)] as [number, number, number, number]; if (v[0] * v[3] - v[1] * v[2] !== 0) return v; } }, (a, b, c, d) => {
  const k = a * c + b * d, th = Math.acos(k / (Math.hypot(a, b) * Math.hypot(c, d))) / D;
  return { q: t`Find the angle between $${v2(a, b)}$ and $${v2(c, d)}$ in degrees, to one decimal place.`, a: num(th.toFixed(1), 0.1), h: ['The dot product contains the angle.', t`$\cos\theta = \frac{${k}}{\sqrt{${a * a + b * b}}\sqrt{${c * c + d * d}}}$.`], s: [[t`\cos\theta \approx ${(k / (Math.hypot(a, b) * Math.hypot(c, d))).toFixed(4)}`, t`The dot product is ${k}.`], [t`\theta \approx ${th.toFixed(1)}^\circ`, 'Inverse cosine.']], check: () => { const w = Math.abs(Math.atan2(d, c) - Math.atan2(b, a)) / D; return Math.abs(Math.min(w, 360 - w) - th) < 1e-6; } };
});
const project = family('project', (r): [number, number, number, number] => { for (;;) { const v = [nz(r, -4, 4), nz(r, -4, 4), r.int(-7, 7), r.int(-7, 7)] as [number, number, number, number]; if (v[0] * v[2] + v[1] * v[3] !== 0) return v; } }, (a, b, c, d) => {
  const k = a * c + b * d, n = a * a + b * b;
  return { q: t`Find the projection of $\vec v = ${v2(c, d)}$ on $\vec u = ${v2(a, b)}$.`, a: tup(fr(k * a, n), fr(k * b, n)), h: ['The shadow is a multiple of $\\vec u$.', t`$\vec u \cdot \vec v = ${k}$ and $|\vec u|^2 = ${n}$.`], s: [[t`\frac{${k}}{${n}}${v2(a, b)} = \left\langle ${tx(fr(k * a, n))}, ${tx(fr(k * b, n))} \right\rangle`, 'Dot product over squared length, times $\\vec u$.']], check: () => Math.abs((c - (k * a) / n) * a + (d - (k * b) / n) * b) < 1e-9 };
});
const perpendicular = family('dot', (r) => [nz(r, -6, 6), nz(r, -9, 9), nz(r, -6, 6)], (a, b, c) => ({
  q: t`For which $k$ is $${v2(a, b)}$ perpendicular to $\langle k, ${c} \rangle$?`, a: num(fr(-b * c, a)), h: ['Perpendicular vectors have dot product 0.', t`$${a}k ${sg(b * c)} = 0$.`], s: [[t`${a}k ${sg(b * c)} = 0 \Rightarrow k = ${tx(fr(-b * c, a))}`, 'Set the dot product to 0 and solve.']], check: ['same', `-(${b})*(${c})/(${a})`],
}));
const cauchy = one('dot', {
  q: t`Show that the diagonals of a rhombus are perpendicular. Its sides are $\vec u$ and $\vec v$ with $|\vec u| = |\vec v|$. Put the steps in order.`, a: proof([t`The diagonals are $\vec u + \vec v$ and $\vec u - \vec v$.`, t`Their dot product is $\vec u \cdot \vec u - \vec u \cdot \vec v + \vec v \cdot \vec u - \vec v \cdot \vec v$.`, t`The mixed terms cancel: $|\vec u|^2 - |\vec v|^2$.`, t`All sides are equal, so this is 0.`, t`Dot product 0 means perpendicular.`], [t`The diagonals have equal lengths.`, t`Since $\vec u \cdot \vec v = 0$, the sides are perpendicular.`]),
  h: ['Write both diagonals with the side vectors.', t`$\vec u \cdot \vec u = |\vec u|^2$.`], s: [[t`(\vec u + \vec v) \cdot (\vec u - \vec v) = |\vec u|^2 - |\vec v|^2 = 0`, 'The same algebra as $(a + b)(a - b) = a^2 - b^2$. No coordinates needed.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'law-of-sines': { families: { side, exactSide, countTri, secondAngle, area }, tiers: [
    [exactSide(5, 0), side(40, 65, 12), area(6, 8, 30), countTri(4, 10, 30)],
    [side(72, 38, 20), countTri(7, 9, 40), exactSide(6, 3), area(5, 9, 120), secondAngle(8, 11, 40), countTri(15, 12, 50)],
    [secondAngle(6, 9, 35), countTri(10, 13, 65), sinesProof]] },
  'law-of-cosines': { families: { side: nice, any: sideC, angle, cosine, heron, choose }, tiers: [
    [nice(0, 0), choose(1), cosine(4, 5, 6), nice(5, 0)],
    [sideC(7, 10, 40), angle(6, 8, 11), choose(3), sideC(5, 9, 110), nice(3, 1), heron(0, 1)],
    [angle(9, 13, 7), heron(4, 2), cosIdea]] },
  polar: { families: { toRect, toPolar, equation, line: lineP, petals, curves }, tiers: [
    [toRect(4, 60), toPolar(3, 45), curves(0), toRect(6, 90)],
    [toRect(8, 150), toPolar(2, 225), equation(3, 0), curves(2), petals(3, 2, 0), equation(-2, 1)],
    [lineP(2, 3, 6), petals(4, 5, 1), polarIdea]] },
  'de-moivre': { families: { form, power, product: productZ, roots }, tiers: [
    [form(2, 45), form(5, 90), productZ(2, 3, 40, 70, 0), power(1, 1, 4)],
    [form(3, 225), power(1, -1, 6), productZ(6, 2, 150, 40, 1), roots(3, 2, 90), power(-1, 1, 5), roots(4, 1, 180)],
    [power(1, 1, 11), roots(5, 2, 0), unityIdea]] },
  vectors: { families: { combine, unit: unitV, length: lengthV, dot, angle: angleV, project, perpendicular }, tiers: [
    [combine(1, 2, 3, -1, 2, 1), lengthV(0, 1, 1, 1, 1), dot(2, 3, 4, -1), unitV(0, 0, 1, 1, 1)],
    [combine(-2, 5, 4, 1, 3, -2), angleV(3, 1, 1, 2), perpendicular(2, 3, 4), project(2, 1, 3, 4), unitV(1, 0, -1, 1, 1), dot(5, -2, 2, 5)],
    [project(1, -3, 5, 2), angleV(-2, 3, 4, 1), cauchy]] },
};
