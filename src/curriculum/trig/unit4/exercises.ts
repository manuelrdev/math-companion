import { bank, ex, family, fr, num, nz, one, pick, proof, set, sg, t, tup, tx, val, type Draft, type ExerciseSet } from '../../authoring';
import { exact, quadrant, rad, SPECIAL, type TrigName } from '../values';

const D = Math.PI / 180;
const Q = ['I', 'II', 'III', 'IV'] as const;
const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]] as const;

// --------------------------------------------------- fundamental identities

const SIMPLE: [string, string, string[], [string, string][]][] = [
  [t`\frac{1 - \sin^2 x}{\cos x}`, t`\cos x`, [t`\sec x`, t`\sin x`, '1'], [[t`\frac{\cos^2 x}{\cos x} = \cos x`, t`$1 - \sin^2 x = \cos^2 x$.`]]], [t`\frac{\sec^2 x - 1}{\tan x}`, t`\tan x`, [t`\sec x`, t`\cot x`, '1'], [[t`\frac{\tan^2 x}{\tan x} = \tan x`, t`$\sec^2 x - 1 = \tan^2 x$.`]]],
  [t`\frac{\sec x}{\csc x}`, t`\tan x`, [t`\cot x`, '1', t`\sin x \cos x`], [[t`\frac{1/\cos x}{1/\sin x} = \frac{\sin x}{\cos x}`, 'Dividing by a fraction multiplies by its reciprocal.']]], [t`\sin x \cot x \sec x`, '1', [t`\sin x`, t`\tan x`, t`\cos^2 x`], [[t`\sin x \cdot \frac{\cos x}{\sin x} \cdot \frac{1}{\cos x} = 1`, 'Everything cancels.']]],
  [t`\cos x \tan x \csc x`, '1', [t`\cos x`, t`\cot x`, t`\sin^2 x`], [[t`\cos x \cdot \frac{\sin x}{\cos x} \cdot \frac{1}{\sin x} = 1`, 'Everything cancels.']]], [t`\frac{\csc^2 x - 1}{\cot x}`, t`\cot x`, [t`\tan x`, t`\csc x`, '1'], [[t`\frac{\cot^2 x}{\cot x} = \cot x`, t`$\csc^2 x - 1 = \cot^2 x$.`]]],
  [t`\sin^4 x - \cos^4 x`, t`\sin^2 x - \cos^2 x`, ['1', t`\sin^2 x + \cos^2 x`, t`(\sin x - \cos x)^4`], [[t`(\sin^2 x + \cos^2 x)(\sin^2 x - \cos^2 x)`, 'A difference of squares. The first factor is 1.']]], [t`\sec x - \sin x \tan x`, t`\cos x`, [t`\sin x`, t`\cot x`, t`\sec x`], [[t`\frac{1 - \sin^2 x}{\cos x} = \cos x`, 'Write both terms over $\\cos x$.']]],
];
const simplify = bank('simplify', SIMPLE.map(([q, a, w, s]) => ({ q: `Simplify $${q}$.`, a: pick(`$${a}$`, ...w.map((x) => `$${x}$`)), h: ['Write everything with sine and cosine, or look for a Pythagorean identity.', 'Then cancel what you can.'], s })));
const oneFunction = family('rewrite', (r): [number, number, number] => { const a = nz(r, -7, 7); let b = nz(r, -7, 7); if (b === a) b = a + 1 || 2; return [a, b, r.int(0, 1)]; }, (a, b, w) => {
  const [f, g] = w ? ['cos', 'sin'] : ['sin', 'cos'];
  return { q: `Write $${a === 1 ? '' : a === -1 ? '-' : a}\\${f}^2 x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}\\${g}^2 x$ in the form $A + B\\${g}^2 x$. Give $(A, B)$.`, a: tup(a, b - a), h: [`Replace $\\${f}^2 x$.`, `$\\${f}^2 x = 1 - \\${g}^2 x$.`], s: [[`${a}(1 - \\${g}^2 x) ${sg(b)}\\${g}^2 x = ${a} ${sg(b - a)}\\${g}^2 x`, 'Expand and combine the squares.']], check: () => { const x = 0.7, F = w ? Math.cos(x) : Math.sin(x), G = w ? Math.sin(x) : Math.cos(x); return Math.abs(a * F * F + b * G * G - (a + (b - a) * G * G)) < 1e-12; } };
});
const product = family('symmetric', (r) => [r.int(1, 6), r.int(5, 9), r.int(0, 1)], (n, d, minus) => {
  const v = minus ? fr(d * d - n * n, 2 * d * d) : fr(n * n - d * d, 2 * d * d);
  return { q: t`$\sin x ${minus ? '-' : '+'} \cos x = ${tx(fr(n, d))}$. Find $\sin x \cos x$.`, a: num(v), h: ['Square both sides.', t`$1 ${minus ? '-' : '+'} 2\sin x\cos x = ${tx(fr(n * n, d * d))}$.`], s: [[t`1 ${minus ? '-' : '+'} 2\sin x\cos x = ${tx(fr(n * n, d * d))}`, 'The two squares add to 1.'], [t`\sin x\cos x = ${tx(v)}`, 'Solve. You never needed $x$.']], check: ['same', minus ? `(1-(${n}/${d})^2)/2` : `((${n}/${d})^2-1)/2`] };
});
const substitute = family('rewrite', (r) => [r.int(2, 9), r.int(0, 2)], (a, k) => {
  const [root, sub, right, wrong, why] = ([[t`\sqrt{${a * a} - x^2}`, t`${a}\sin\theta`, t`${a}\cos\theta`, [t`${a} - ${a}\sin\theta`, t`${a * a}\cos\theta`, t`${a}\tan\theta`], t`$1 - \sin^2\theta = \cos^2\theta$`], [t`\sqrt{${a * a} + x^2}`, t`${a}\tan\theta`, t`${a}\sec\theta`, [t`${a} + ${a}\tan\theta`, t`${a * a}\sec\theta`, t`${a}\cot\theta`], t`$1 + \tan^2\theta = \sec^2\theta$`], [t`\sqrt{x^2 - ${a * a}}`, t`${a}\sec\theta`, t`${a}\tan\theta`, [t`${a}\sec\theta - ${a}`, t`${a * a}\tan\theta`, t`${a}\sin\theta`], t`$\sec^2\theta - 1 = \tan^2\theta$`]] as const)[k]!;
  return { q: `Put $x = ${sub}$ with acute $\\theta$ into $${root}$ and simplify.`, a: pick(`$${right}$`, ...wrong.map((w) => `$${w}$`)), h: [`Factor out ${a * a} under the root.`, `Use ${why}.`], s: [[`\\sqrt{${a * a}(\\dots)^2} = ${right}`, `Because ${why}. The angle is acute, so no absolute value is needed.`]] };
});
const absIdea = one('rewrite', {
  q: t`For which $x$ in $[0, 2\pi]$ is $\sqrt{1 - \cos^2 x} = \sin x$?`, a: pick(t`For $0 \le x \le \pi$ and $x = 2\pi$`, t`For all $x$`, t`Only for $0 \le x \le \frac{\pi}{2}$`, t`For $\pi \le x \le 2\pi$`), h: ['What is the root of a square?', t`$\sqrt{\sin^2 x} = |\sin x|$.`], s: [[t`|\sin x| = \sin x \iff \sin x \ge 0`, 'True on the upper half of the circle, and again at $2\\pi$, where both sides are 0. In between, the left side is $-\\sin x$.']],
});

// ----------------------------------------------------------------- verifying

const refute = family('refute', (r) => [r.int(0, 4)], (i) => {
  const [l, rr, x, a, b, why] = ([
    [t`\sin(x + \frac{\pi}{2})`, t`\sin x + 1`, t`\frac{\pi}{2}`, 0, 2, 'sin(pi/2+pi/2)'], [t`\cos 2x`, t`2\cos x`, '0', 1, 2, 'cos(0)'], [t`(\sin x + \cos x)^2`, '1', t`\frac{\pi}{4}`, 2, 1, '(sin(pi/4)+cos(pi/4))^2'], [t`\tan^2 x - 1`, t`\sec^2 x`, '0', -1, 1, 'tan(0)^2-1'], [t`\sin^2 x - \cos^2 x`, '1', '0', -1, 1, 'sin(0)^2-cos(0)^2'],
  ] as const)[i]!;
  return { q: `Someone claims $${l} = ${rr}$ for all $x$. Test it at $x = ${x}$: find the left side minus the right side.`, a: num(a - b), h: ['Compute both sides separately.', `The right side is ${b}.`], s: [[`${a} - ${b < 0 ? `(${b})` : b} = ${a - b}`, `Left ${a}, right ${b}. One counterexample is enough: it is not an identity.`]], check: ['same', `${why}-(${b})`] };
});
const combine = family('step', (r) => [r.int(1, 9), r.int(0, 3)], (k, m) => {
  const [f, g, plus] = ([['sin', 'sec', true], ['cos', 'csc', true], ['sin', 'sec', false], ['cos', 'csc', false]] as const)[m]!;
  return { q: `The identity $\\frac{${k}}{1 - \\${f} x} ${plus ? '+' : '-'} \\frac{${k}}{1 + \\${f} x} = A${plus ? '' : `\\${f} x`}\\${g}^2 x$ holds for one number $A$. Find it.`, a: num(2 * k), h: ['Use a common denominator.', `$(1 - \\${f} x)(1 + \\${f} x) = 1 - \\${f}^2 x$.`], s: [[`\\frac{${k}(1 + \\${f} x) ${plus ? '+' : '-'} ${k}(1 - \\${f} x)}{1 - \\${f}^2 x} = \\frac{${2 * k}${plus ? '' : `\\${f} x`}}{\\${f === 'sin' ? 'cos' : 'sin'}^2 x}`, 'Add the numerators.'], [`= ${2 * k}${plus ? '' : `\\${f} x`}\\${g}^2 x`, 'A reciprocal square.']],
    check: () => { const x = 0.7, F = Math[f](x), G = 1 / Math[f === 'sin' ? 'cos' : 'sin'](x); return Math.abs(k / (1 - F) + (plus ? 1 : -1) * (k / (1 + F)) - 2 * k * (plus ? 1 : F) * G * G) < 1e-9; } };
});
const NEXT: [string, string, string[], string, string][] = [
  [t`You want to simplify $\frac{\cos x}{1 - \sin x}$. Which step helps most?`, t`Multiply top and bottom by $1 + \sin x$`, [t`Split it into $\cos x - \frac{\cos x}{\sin x}$`, t`Cancel $\cos x$ with $\sin x$`, 'Square the fraction'], t`\frac{\cos x(1 + \sin x)}{\cos^2 x} = \frac{1 + \sin x}{\cos x}`, 'The conjugate turns the denominator into one square.'],
  [t`You want to simplify $\tan x + \cot x$. Which step helps most?`, 'Write both with sine and cosine and add the fractions', [t`Replace it by $\tan 2x$`, t`Cancel $\tan x$ with $\cot x$`, 'Square the sum'], t`\frac{\sin^2 x + \cos^2 x}{\sin x\cos x} = \sec x\csc x`, 'The common denominator brings out Pythagoras.'],
  [t`You want to simplify $\frac{\sin^2 x - 1}{\sin x + 1}$. Which step helps most?`, 'Factor the numerator', [t`Divide each term by $\sin x$`, t`Replace $\sin x + 1$ by $\cos x$`, 'Take the square root'], t`\frac{(\sin x - 1)(\sin x + 1)}{\sin x + 1} = \sin x - 1`, 'A difference of squares.'],
  [t`Which of these is a correct first step for $\cos^4 x - \sin^4 x$?`, t`$(\cos^2 x + \sin^2 x)(\cos^2 x - \sin^2 x)$`, [t`$(\cos x - \sin x)^4$`, t`$\cos^2 x \cdot \sin^2 x$`, t`$1$`], t`1 \cdot (\cos^2 x - \sin^2 x) = \cos 2x`, 'A difference of squares, and one factor is 1.'],
];
const next = bank('step', NEXT.map(([q, a, w, st, why]) => ({ q, a: pick(a, ...w), h: ['Aim at a Pythagorean identity.', 'Which step creates a square or a common factor?'], s: [[st, why]] })));
const PROOFS: Draft[] = [
  { q: t`Prove $\frac{\cos x}{1 - \sin x} = \sec x + \tan x$. Put the steps in order.`, a: proof([t`Start with the left side: $\frac{\cos x}{1 - \sin x}$.`, t`Multiply top and bottom by $1 + \sin x$: $\frac{\cos x(1 + \sin x)}{1 - \sin^2 x}$.`, t`Use Pythagoras below: $\frac{\cos x(1 + \sin x)}{\cos^2 x}$.`, t`Cancel $\cos x$: $\frac{1 + \sin x}{\cos x}$.`, t`Split the fraction: $\sec x + \tan x$.`], [t`Multiply both sides by $\cos x$ and compare.`, t`Split the denominator: $\frac{\cos x}{1} - \frac{\cos x}{\sin x}$.`]), h: ['Which factor makes the denominator a single square?', t`$(1 - \sin x)(1 + \sin x) = \cos^2 x$.`], s: [[t`\frac{\cos x(1 + \sin x)}{\cos^2 x} = \frac{1 + \sin x}{\cos x}`, 'Every step changes only the left side, so the chain of equalities is a proof.']] },
  { q: t`Prove $\tan x + \cot x = \sec x\csc x$. Put the steps in order.`, a: proof([t`Start with the left side: $\frac{\sin x}{\cos x} + \frac{\cos x}{\sin x}$.`, t`Common denominator: $\frac{\sin^2 x + \cos^2 x}{\sin x\cos x}$.`, t`Use Pythagoras above: $\frac{1}{\sin x\cos x}$.`, t`Split into reciprocals: $\sec x\csc x$.`], [t`Cancel: $\tan x \cdot \cot x = 1$.`, t`Add the fractions: $\frac{\sin x + \cos x}{\cos x + \sin x}$.`]), h: ['Write everything with sine and cosine.', 'Then use a common denominator.'], s: [[t`\frac{\sin^2 x + \cos^2 x}{\sin x\cos x} = \frac{1}{\sin x\cos x}`, 'Pythagoras does the main work.']] },
  { q: t`Prove $\frac{1 - \cos x}{\sin x} = \frac{\sin x}{1 + \cos x}$. Put the steps in order.`, a: proof([t`Start with the left side: $\frac{1 - \cos x}{\sin x}$.`, t`Multiply top and bottom by $1 + \cos x$: $\frac{1 - \cos^2 x}{\sin x(1 + \cos x)}$.`, t`Use Pythagoras above: $\frac{\sin^2 x}{\sin x(1 + \cos x)}$.`, t`Cancel $\sin x$: $\frac{\sin x}{1 + \cos x}$.`], [t`Cross-multiply and note that both sides are equal.`, t`Cancel $\cos x$ in the numerator with $\sin x$.`]), h: ['Create $1 + \\cos x$ in the denominator.', 'Multiply by the conjugate.'], s: [[t`\frac{\sin^2 x}{\sin x(1 + \cos x)} = \frac{\sin x}{1 + \cos x}`, 'Cross-multiplying would assume what you want to show.']] },
  { q: t`Prove $\sec^2 x - \tan^2 x\cos^2 x \cdot \sec^2 x = 1$. Put the steps in order.`, a: proof([t`Factor the left side: $\sec^2 x(1 - \tan^2 x\cos^2 x)$.`, t`Use $\tan x\cos x = \sin x$: $\sec^2 x(1 - \sin^2 x)$.`, t`Use Pythagoras: $\sec^2 x\cos^2 x$.`, t`The factors are reciprocals: the result is 1.`], [t`Replace $\sec^2 x - \tan^2 x$ by $\cos^2 x$.`, t`Divide both sides by $\sec^2 x$ and stop.`]), h: ['Both terms share a factor.', t`$\tan^2 x\cos^2 x = \sin^2 x$.`], s: [[t`\sec^2 x\cos^2 x = 1`, 'Factoring first keeps the expression short.']] },
];
const proofs = bank('prove', PROOFS);

// ------------------------------------------------------------ sum, difference

/** sin and cos of 15° and its relatives, with r6 = sqrt(6), r2 = sqrt(2). */
const NEW = [15, 75, 105, 165, 195, 255, 285, 345];
const signed = (v: number) => (v < 0 ? '-' : '');
const fifteen = (f: 'sin' | 'cos', d: number) => { const v = Math[f](d * D), big = Math.abs(v) > 0.5; return big ? `${signed(v)}(sqrt(6)+sqrt(2))/4` : v < 0 ? '(sqrt(2)-sqrt(6))/4' : '(sqrt(6)-sqrt(2))/4'; };
const SPLIT: Record<number, [number, number]> = { 15: [45, -30], 75: [45, 30], 105: [60, 45], 165: [120, 45], 195: [150, 45], 255: [210, 45], 285: [240, 45], 345: [300, 45] };
const exactValue = family('exact', (r) => [r.pick(NEW), r.pick(['sin', 'cos'] as const)], (d, f) => {
  const [a, b] = SPLIT[d]!, v = fifteen(f, d), B = Math.abs(b), op = b < 0 ? '-' : '+', [e, g, h, i] = [exact('sin', a)!, exact('cos', B)!, exact('cos', a)!, exact('sin', B)!];
  return { q: `Find the exact value of $\\${f} ${d}^\\circ$.`, a: ex(v, { variables: [] }), h: ['Write the angle as a sum or difference of special angles.', t`$${d}^\circ = ${a}^\circ ${op} ${B}^\circ$.`],
    s: [[f === 'sin' ? t`\sin ${a}^\circ\cos ${B}^\circ ${op} \cos ${a}^\circ\sin ${B}^\circ` : t`\cos ${a}^\circ\cos ${B}^\circ ${b < 0 ? '+' : '-'} \sin ${a}^\circ\sin ${B}^\circ`, `The formula for the ${f === 'sin' ? 'sine' : 'cosine'}.`], [f === 'sin' ? t`\left(${tx(e)}\right)\left(${tx(g)}\right) ${op} \left(${tx(h)}\right)\left(${tx(i)}\right) = ${tx(v)}` : t`\left(${tx(h)}\right)\left(${tx(g)}\right) ${b < 0 ? '+' : '-'} \left(${tx(e)}\right)\left(${tx(i)}\right) = ${tx(v)}`, 'Put in the known values.']], check: ['same', `${f}(${d}*pi/180)`] };
});
const given = family('given', (r) => [r.int(0, 3), r.int(0, 3), r.int(0, 1), r.int(0, 1), r.int(0, 3)], (i, j, s1, s2, k) => {
  const [p1, q1, h1] = TRI[i]!, [p2, q2, h2] = TRI[j]!, [a1, b1] = s1 ? [q1, p1] : [p1, q1], [a2, b2] = s2 ? [q2, p2] : [p2, q2];
  const v = [fr(a1 * b2 + b1 * a2, h1 * h2), fr(a1 * b2 - b1 * a2, h1 * h2), fr(b1 * b2 - a1 * a2, h1 * h2), fr(b1 * b2 + a1 * a2, h1 * h2)][k]!, name = [t`\sin(\alpha + \beta)`, t`\sin(\alpha - \beta)`, t`\cos(\alpha + \beta)`, t`\cos(\alpha - \beta)`][k]!;
  return { q: t`$\alpha$ and $\beta$ are acute with $\sin\alpha = ${tx(fr(a1, h1))}$ and $\sin\beta = ${tx(fr(a2, h2))}$. Find $${name}$.`, a: num(v), h: ['You also need both cosines.', t`$\cos\alpha = ${tx(fr(b1, h1))}$ and $\cos\beta = ${tx(fr(b2, h2))}$.`], s: [[[t`\sin\alpha\cos\beta + \cos\alpha\sin\beta`, t`\sin\alpha\cos\beta - \cos\alpha\sin\beta`, t`\cos\alpha\cos\beta - \sin\alpha\sin\beta`, t`\cos\alpha\cos\beta + \sin\alpha\sin\beta`][k]!, 'Choose the formula.'], [t`${name} = ${tx(v)}`, 'Put in the four fractions.']],
    check: ['same', `${k < 2 ? 'sin' : 'cos'}(arcsin(${a1}/${h1}) ${k % 2 ? '-' : '+'} arcsin(${a2}/${h2}))`] };
});
const collapse = family('collapse', (r): [number, number, number] => [r.pick([30, 45, 60, 90, 120, 150]), r.int(7, 25), r.int(0, 3)], (T, b, k) => {
  const a = k % 2 ? T + b : T - b, f = k < 2 ? 'sin' : 'cos', v = exact(f, T)!, op = [t`+`, t`-`, t`-`, t`+`][k]!;
  return { q: k < 2 ? t`Find the exact value of $\sin ${a}^\circ\cos ${b}^\circ ${op} \cos ${a}^\circ\sin ${b}^\circ$.` : t`Find the exact value of $\cos ${a}^\circ\cos ${b}^\circ ${op} \sin ${a}^\circ\sin ${b}^\circ$.`, a: val(v), h: ['This is one side of a formula you know.', `It is $\\${f}(${a}^\\circ ${k % 2 ? '-' : '+'} ${b}^\\circ)$.`], s: [[`\\${f}(${a}^\\circ ${k % 2 ? '-' : '+'} ${b}^\\circ) = \\${f} ${T}^\\circ = ${tx(v)}`, 'Read the formula from right to left.']],
    check: ['same', k < 2 ? `sin(${a}*pi/180)*cos(${b}*pi/180)${op}cos(${a}*pi/180)*sin(${b}*pi/180)` : `cos(${a}*pi/180)*cos(${b}*pi/180)${op}sin(${a}*pi/180)*sin(${b}*pi/180)`] };
});
const tangent = family('given', (r): [number, number, number] => { for (;;) { const a = nz(r, -5, 7), b = nz(r, -5, 7), s = r.pick([1, -1]); if (1 - s * a * b !== 0 && a + s * b !== 0) return [a, b, s]; } }, (a, b, s) => ({
  q: t`$\tan\alpha = ${a}$ and $\tan\beta = ${b}$. Find $\tan(\alpha ${s > 0 ? '+' : '-'} \beta)$.`, a: num(fr(a + s * b, 1 - s * a * b)), h: ['There is a formula with both tangents.', t`$\frac{\tan\alpha ${s > 0 ? '+' : '-'} \tan\beta}{1 ${s > 0 ? '-' : '+'} \tan\alpha\tan\beta}$.`], s: [[t`\frac{${a} ${sg(s * b)}}{1 ${sg(-s * a * b)}} = ${tx(fr(a + s * b, 1 - s * a * b))}`, 'Substitute.']], check: ['same', `tan(arctan(${a}) ${s > 0 ? '+' : '-'} arctan(${b}))`],
}));
const harmonic = one('collapse', {
  q: t`Why does $\sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right)$? Put the steps in order.`, a: proof([t`Expand the right side: $\sqrt{2}\left(\sin x\cos\frac{\pi}{4} + \cos x\sin\frac{\pi}{4}\right)$.`, t`Both exact values are $\frac{\sqrt{2}}{2}$: $\sqrt{2}\left(\frac{\sqrt{2}}{2}\sin x + \frac{\sqrt{2}}{2}\cos x\right)$.`, t`Multiply out: $\sqrt{2} \cdot \frac{\sqrt{2}}{2} = 1$.`, t`This leaves $\sin x + \cos x$.`], [t`Expand: $\sqrt{2}\left(\sin x + \sin\frac{\pi}{4}\right)$.`, t`Square both sides to get $1 = 2$.`]),
  h: ['Use the sum formula for the sine.', t`$\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$.`], s: [[t`\sqrt{2} \cdot \tfrac{\sqrt{2}}{2}(\sin x + \cos x) = \sin x + \cos x`, 'So the largest value of $\\sin x + \\cos x$ is $\\sqrt{2}$.']],
});

// -------------------------------------------------------------- double, half

const double = family('double', (r) => [r.int(0, 3), r.int(0, 1), r.int(1, 4), r.int(0, 2), r.int(0, 1)], (i, sw, q, k, c) => {
  const [p, l, h] = TRI[i]!, o0 = sw ? l : p, a0 = sw ? p : l, x = q === 2 || q === 3 ? -a0 : a0, y = q >= 3 ? -o0 : o0, S = fr(2 * x * y, h * h), C = fr(x * x - y * y, h * h), T = fr(2 * x * y, x * x - y * y);
  return { q: `$\\theta$ is in quadrant ${Q[q - 1]!} and $\\${c ? 'cos' : 'sin'}\\theta = ${tx(fr(c ? x : y, h))}$. Find $\\${['sin', 'cos', 'tan'][k]!} 2\\theta$.`, a: num([S, C, T][k]!), h: ['Find the other coordinate first.', t`$\sin\theta = ${tx(fr(y, h))}$, $\cos\theta = ${tx(fr(x, h))}$.`],
    s: [[[t`2\sin\theta\cos\theta = 2 \cdot \left(${tx(fr(y, h))}\right) \cdot \left(${tx(fr(x, h))}\right)`, t`\cos^2\theta - \sin^2\theta = ${tx(fr(x * x, h * h))} - ${tx(fr(y * y, h * h))}`, t`\frac{\sin 2\theta}{\cos 2\theta} = \frac{${2 * x * y}}{${x * x - y * y}}`][k]!, 'The double-angle formula.'], [`= ${tx([S, C, T][k]!)}`, 'Simplify.']], check: () => { const th = Math.atan2(y, x); return Math.abs(Math[(['sin', 'cos', 'tan'] as const)[k]!](2 * th) - [(2 * x * y) / (h * h), (x * x - y * y) / (h * h), (2 * x * y) / (x * x - y * y)][k]!) < 1e-9; } };
});
const half = family('half', (r): [number, number, number] => { for (;;) { const b = r.int(3, 9), a = r.int(1, b - 1); if (fr(a, b) === `${a}/${b}`) return [a, b, r.int(0, 1)]; } }, (a, b, k) => {
  // sin(θ/2) = a/b gives cos θ = 1 - 2a²/b².
  const c = fr(k ? 2 * a * a - b * b : b * b - 2 * a * a, b * b), f = k ? 'cos' : 'sin';
  return { q: `$0^\\circ < \\theta < 180^\\circ$ and $\\cos\\theta = ${tx(c)}$. Find $\\${f}\\frac{\\theta}{2}$.`, a: num(fr(a, b)), h: ['Use a half-angle formula.', `$\\${f}^2\\frac{\\theta}{2} = \\frac{1 ${k ? '+' : '-'} \\cos\\theta}{2}$.`], s: [[`\\${f}^2\\tfrac{\\theta}{2} = \\frac{1 ${k ? '+' : '-'} \\left(${tx(c)}\\right)}{2} = ${tx(fr(a * a, b * b))}`, 'Substitute.'], [`\\${f}\\tfrac{\\theta}{2} = ${tx(fr(a, b))}`, 'Positive, because $\\frac{\\theta}{2}$ is acute.']], check: ['same', `${f}(arccos(${c})/2)`] };
});
const halfExact = family('half', (r) => [r.pick([15, 22.5, 67.5, 75, 105, 112.5, 157.5, 165]), r.pick(['sin', 'cos'] as const)], (d, f) => {
  const dbl = 2 * d, c = exact('cos', dbl)!, v = Math[f](d * D), plus = f === 'cos', inner = c.replace('/2', ''), neg = inner.startsWith('-') !== !plus, sq = inner.replace('-', ''), canon = `${v < 0 ? '-' : ''}sqrt(2 ${neg ? '-' : '+'} ${sq})/2`, name = d % 1 ? `${Math.floor(d)}.5` : `${d}`;
  return { q: `Use a half-angle formula to find $\\${f} ${name}^\\circ$ exactly.`, a: ex(canon, { variables: [] }), h: [`${name}° is half of ${dbl}°.`, `$\\cos ${dbl}^\\circ = ${tx(c)}$.`], s: [[`\\${f}^2 ${name}^\\circ = \\frac{1 ${plus ? '+' : '-'} \\left(${tx(c)}\\right)}{2} = \\frac{2 ${neg ? '-' : '+'} ${tx(sq)}}{4}`, 'Multiply top and bottom by 2.'], [`\\${f} ${name}^\\circ = ${tx(canon)}`, `${v < 0 ? 'Negative' : 'Positive'}: ${name}° is in quadrant ${Q[quadrant(d) - 1]!}.`]], check: ['same', `${f}(${d}*pi/180)`] };
});
const power = family('power', (r) => [r.int(1, 6), r.pick([2, 4, 6, 8, 10]), r.int(0, 1)], (k, A, w) => {
  const f = w ? 'cos' : 'sin';
  return { q: `Write $${A}\\${f}^2(${k === 1 ? '' : k}x)$ in the form $a + b\\cos(cx)$ with $c > 0$. Give $(a, b, c)$.`, a: tup(A / 2, w ? A / 2 : -A / 2, 2 * k), h: [`$\\${f}^2 u = \\frac{1 ${w ? '+' : '-'} \\cos 2u}{2}$.`, `Here $u = ${k === 1 ? '' : k}x$, so $2u = ${2 * k}x$.`], s: [[`${A} \\cdot \\frac{1 ${w ? '+' : '-'} \\cos ${2 * k}x}{2} = ${A / 2} ${w ? '+' : '-'} ${A / 2 === 1 ? '' : A / 2}\\cos ${2 * k}x`, 'The square is gone, and the angle has doubled.']], check: () => { const x = 0.37, F = Math[f](k * x); return Math.abs(A * F * F - (A / 2 + (w ? A / 2 : -A / 2) * Math.cos(2 * k * x))) < 1e-12; } };
});
const triple = one('double', {
  q: t`Derive $\cos 3x = 4\cos^3 x - 3\cos x$. Put the steps in order.`, a: proof([t`Write $\cos 3x = \cos(2x + x) = \cos 2x\cos x - \sin 2x\sin x$.`, t`Insert the double angles: $(2\cos^2 x - 1)\cos x - 2\sin^2 x\cos x$.`, t`Replace $\sin^2 x$ by $1 - \cos^2 x$.`, t`Expand: $2\cos^3 x - \cos x - 2\cos x + 2\cos^3 x$.`, t`Combine: $4\cos^3 x - 3\cos x$.`], [t`Write $\cos 3x = 3\cos x$.`, t`Replace $\sin 2x$ by $2\sin x$.`]),
  h: [t`$3x = 2x + x$.`, 'At the end only cosines may be left.'], s: [[t`2\cos^3 x - \cos x - 2(1 - \cos^2 x)\cos x = 4\cos^3 x - 3\cos x`, 'Check at $x = 0$: $4 - 3 = 1$.']],
});

// ----------------------------------------------------------------- equations

/** The listed degrees are exactly the solutions among whole degrees in one turn. */
const onlyThese = (g: (x: number) => number, sol: readonly number[]) => Array.from({ length: 360 }, (_, d) => Math.abs(g(d * D)) < 1e-9 === sol.includes(d)).every(Boolean);
const list = (sol: readonly number[]) => sol.map((d) => tx(rad(d))).join(', \\; ');
/** The angle of n half degrees, as a multiple of pi. */
const rad2 = (n: number) => fr(n, 360).replace(/^\d+/, (m) => (m === '1' ? 'pi' : `${m}pi`));
const VALUES: Record<'sin' | 'cos' | 'tan', string[]> = { sin: ['1/2', '-1/2', 'sqrt(2)/2', '-sqrt(2)/2', 'sqrt(3)/2', '-sqrt(3)/2'], cos: ['1/2', '-1/2', 'sqrt(2)/2', '-sqrt(2)/2', 'sqrt(3)/2', '-sqrt(3)/2'], tan: ['1', '-1', 'sqrt(3)', '-sqrt(3)', 'sqrt(3)/3', '-sqrt(3)/3'] };
type SCT = keyof typeof VALUES;
const solve = (f: TrigName, v: string) => SPECIAL.filter((d) => exact(f, d) === v);
const valueOf = (f: SCT, v: string) => Math[f](solve(f, v)[0]! * D);
const basic = family('basic', (r) => [r.pick(['sin', 'cos', 'tan'] as const), r.int(0, 5)], (f, i) => {
  const v = VALUES[f][i]!, sol = solve(f, v);
  return { q: `Solve $\\${f} x = ${tx(v)}$ for $0 \\le x < 2\\pi$. Separate the solutions with commas.`, a: set(sol.map(rad)), h: ['Find the reference angle, then the right quadrants.', `The ${{ sin: 'sine', cos: 'cosine', tan: 'tangent' }[f]} is ${v.startsWith('-') ? 'negative' : 'positive'} in quadrants ${sol.map((d) => Q[quadrant(d) - 1]!).join(' and ')}.`], s: [[`x = ${list(sol)}`, 'Two directions on the circle.']], check: () => onlyThese((x) => Math[f](x) - valueOf(f, v), sol) };
});
const general = family('basic', (r) => [r.pick(['sin', 'cos'] as const), r.int(0, 5)], (f, i) => {
  const v = VALUES[f][i]!, sol = solve(f, v);
  return { q: `Find all real solutions of $\\${f} x = ${tx(v)}$. List the ones in $[0, 2\\pi)$ and add $+ 2\\pi n$ to each.`, a: set(sol.map(rad), '2pi'), h: ['First solve on one turn.', `The solutions there are $${list(sol)}$.`], s: [[sol.map((d) => `x = ${tx(rad(d))} + 2\\pi n`).join(' \\text{ or } '), '$n$ is any whole number.']], check: () => onlyThese((x) => Math[f](x) - valueOf(f, v), sol) };
});
const multiple = family('multiple', (r) => [r.pick(['sin', 'cos'] as const), r.int(0, 5), r.int(2, 3)], (f, i, k) => {
  const v = VALUES[f][i]!, one1 = solve(f, v), all = Array.from({ length: k }, (_, j) => one1.map((d) => (d + 360 * j) / k)).flat().sort((a, b) => a - b), sol = all.map((d) => rad2(d * 2));
  return { q: `Solve $\\${f} ${k}x = ${tx(v)}$ for $0 \\le x < 2\\pi$.`, a: set(sol), h: [`How far does $${k}x$ go when $x$ makes one turn?`, `$${k}x$ makes ${k} turns. In the first one, $${k}x = ${list(one1)}$.`], s: [[`${k}x = ${Array.from({ length: k }, (_, j) => one1.map((d) => tx(rad(d + 360 * j)))).flat().join(', \\; ')}`, `Collect the solutions from ${k} turns.`], [`x = ${sol.map(tx).join(', \\; ')}`, `Then divide by ${k}.`]],
    check: () => all.length === 2 * k && all.every((d) => d >= 0 && d < 360 && Math.abs(Math[f](k * d * D) - valueOf(f, v)) < 1e-9) };
});
const quadratic = family('quadratic', (r): [('sin' | 'cos'), number, number] => { const a = r.pick([1, -1]); return [r.pick(['sin', 'cos'] as const), a, r.pick([1, -1, 0])]; }, (f, a, b) => {
  // (2u - a)(u - b) = 2u² - (a + 2b)u + ab
  const mid = -(a + 2 * b), u = `\\${f} x`, sq = `\\${f}^2 x`, half1 = a > 0 ? '1/2' : '-1/2', sol = [...new Set([...solve(f, half1), ...solve(f, `${b}`)])].sort((x, y) => x - y), eq = `2${sq} ${mid < 0 ? '-' : '+'} ${Math.abs(mid) === 1 ? '' : Math.abs(mid)}${u}${a * b ? ` ${sg(a * b)}` : ''} = 0`;
  return { q: `Solve $${eq}$ for $0 \\le x < 2\\pi$.`, a: set(sol.map(rad)), h: [`Treat $${u}$ as one unknown and factor.`, `$(2${u} ${sg(-a)})${b ? `(${u} ${sg(-b)})` : u} = 0$.`], s: [[`${u} = ${tx(half1)} \\text{ or } ${u} = ${b}`, 'A product is 0 when one factor is 0.'], [`x = ${list(sol)}`, 'Solve both and collect.']], check: () => onlyThese((x) => 2 * Math[f](x) ** 2 + mid * Math[f](x) + a * b, sol) };
});
const EQ: [string, (x: number) => number, number[], string, [string, string][]][] = [
  [t`\sin 2x = \cos x`, (x) => Math.sin(2 * x) - Math.cos(x), [30, 90, 150, 270], t`$\sin 2x = 2\sin x\cos x$. Do not divide by $\cos x$.`, [[t`\cos x(2\sin x - 1) = 0`, 'Bring everything to one side and factor.'], [t`\cos x = 0 \text{ or } \sin x = \tfrac{1}{2}`, 'Two simple equations.']]],
  [t`\cos 2x = \cos x`, (x) => Math.cos(2 * x) - Math.cos(x), [0, 120, 240], t`$\cos 2x = 2\cos^2 x - 1$.`, [[t`2\cos^2 x - \cos x - 1 = (2\cos x + 1)(\cos x - 1) = 0`, 'A quadratic in $\\cos x$.'], [t`\cos x = -\tfrac{1}{2} \text{ or } \cos x = 1`, 'Two simple equations.']]],
  [t`\cos 2x = \sin x`, (x) => Math.cos(2 * x) - Math.sin(x), [30, 150, 270], t`$\cos 2x = 1 - 2\sin^2 x$.`, [[t`2\sin^2 x + \sin x - 1 = (2\sin x - 1)(\sin x + 1) = 0`, 'A quadratic in $\\sin x$.'], [t`\sin x = \tfrac{1}{2} \text{ or } \sin x = -1`, 'Two simple equations.']]],
  [t`\sin 2x = \sin x`, (x) => Math.sin(2 * x) - Math.sin(x), [0, 60, 180, 300], t`$\sin 2x = 2\sin x\cos x$.`, [[t`\sin x(2\cos x - 1) = 0`, 'Factor instead of dividing.'], [t`\sin x = 0 \text{ or } \cos x = \tfrac{1}{2}`, 'Two simple equations.']]],
  [t`2\sin^2 x + 3\cos x = 3`, (x) => 2 * Math.sin(x) ** 2 + 3 * Math.cos(x) - 3, [0, 60, 300], t`$\sin^2 x = 1 - \cos^2 x$.`, [[t`2\cos^2 x - 3\cos x + 1 = (2\cos x - 1)(\cos x - 1) = 0`, 'Only cosines are left.'], [t`\cos x = \tfrac{1}{2} \text{ or } \cos x = 1`, 'Two simple equations.']]],
  [t`\sin x = \cos x`, (x) => Math.sin(x) - Math.cos(x), [45, 225], t`Divide by $\cos x$. It cannot be 0 here, because then $\sin x$ would be 0 too.`, [[t`\tan x = 1`, 'Dividing is allowed after the check.']]],
];
const identityEq = bank('identity', EQ.map(([q, g, sol, hint, s]) => ({ q: `Solve $${q}$ for $0 \\le x < 2\\pi$.`, a: set(sol.map(rad)), h: ['Use an identity so that only one function or a product is left.', hint], s: [...s, [`x = ${list(sol)}`, 'Collect the solutions.']], check: () => onlyThese(g, sol) })));
const lost = one('identity', {
  q: t`A student solves $\tan x\sin x = \tan x$ on $[0, 2\pi)$, divides by $\tan x$ and gets $\sin x = 1$, so $x = \frac{\pi}{2}$. What is the correct solution set?`, a: pick(t`$\{0, \pi\}$`, t`$\left\{\frac{\pi}{2}\right\}$`, t`$\left\{0, \frac{\pi}{2}, \pi\right\}$`, 'There is no solution'),
  h: ['Factor instead of dividing. Then check where the equation is defined.', t`$\tan x(\sin x - 1) = 0$.`], s: [[t`\tan x = 0 \Rightarrow x = 0, \pi`, 'These were lost by dividing.'], [t`\sin x = 1 \Rightarrow x = \tfrac{\pi}{2}`, 'But $\\tan\\frac{\\pi}{2}$ is undefined, so this is not a solution. The student lost two solutions and kept a false one.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'fundamental-identities': { families: { simplify, oneFunction, product, substitute }, tiers: [
    [simplify(0), simplify(2), oneFunction(3, 5, 0), simplify(3)],
    [simplify(1), product(1, 5, 0), oneFunction(-2, 4, 1), simplify(7), substitute(3, 0), product(3, 7, 1)],
    [simplify(6), substitute(5, 1), absIdea]] },
  verifying: { families: { refute, combine, next, proofs }, tiers: [
    [refute(1), next(1), combine(1, 0), refute(2)],
    [next(0), combine(3, 1), refute(3), next(2), proofs(1), combine(2, 3)],
    [combine(5, 2), proofs(2), proofs(0)]] },
  'sum-difference': { families: { exactValue, given, collapse, tangent }, tiers: [
    [exactValue(75, 'sin'), collapse(30, 10, 0), tangent(1, 2, 1), collapse(60, 12, 3)],
    [exactValue(15, 'cos'), given(0, 1, 0, 0, 0), collapse(90, 20, 0), tangent(3, 2, -1), exactValue(105, 'cos'), given(0, 2, 1, 0, 3)],
    [exactValue(195, 'sin'), given(1, 3, 0, 1, 2), harmonic]] },
  'double-half': { families: { double, half, halfExact, power }, tiers: [
    [double(0, 0, 1, 0, 0), double(0, 0, 1, 1, 1), power(1, 2, 0), half(1, 3, 0)],
    [double(1, 0, 2, 0, 0), halfExact(22.5, 'cos'), power(3, 4, 1), double(2, 1, 3, 2, 1), half(2, 3, 1), halfExact(75, 'sin')],
    [halfExact(112.5, 'cos'), double(3, 0, 4, 0, 1), triple]] },
  equations: { families: { basic, general, multiple, quadratic, identity: identityEq }, tiers: [
    [basic('sin', 0), basic('cos', 1), basic('tan', 0), general('sin', 2)],
    [multiple('sin', 0, 2), quadratic('sin', 1, 1), basic('cos', 5), identityEq(0), multiple('cos', 0, 3), quadratic('cos', -1, 0)],
    [identityEq(4), multiple('sin', 3, 2), lost]] },
};
