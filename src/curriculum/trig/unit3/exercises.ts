import { bank, co, ex, family, fr, iv, num, nz, one, pick, proof, set, sg, t, tx, type ExerciseSet } from '../../authoring';
import { exact, rad } from '../values';

const PI = Math.PI;
/** "2x" inside parentheses, or plain "x". */
const inside = (B: number) => `(${co(B)}x)`;

// ------------------------------------------------------------ sine and cosine

const zeros = family('features', (r) => [r.int(0, 1), r.int(-2, 2)], (w, k) => {
  const n = w ? 'cos' : 'sin', lo = 360 * k, sol = (w ? [90, 270] : [0, 180]).map((d) => rad(d + lo));
  return { q: `Find all zeros of $\\${n} x$ in $[${tx(rad(lo))}, ${tx(rad(lo + 360))})$. Separate them with commas.`, a: set(sol), h: [w ? 'Where is the horizontal coordinate 0?' : 'Where is the height 0?', w ? 'At the top and the bottom of the circle.' : 'At the right and the left end of the circle.'], s: [[`x = ${tx(sol[0]!)}, \\; x = ${tx(sol[1]!)}`, `The zeros of the ${w ? 'cosine are at $\\frac{\\pi}{2} + k\\pi$' : 'sine are at $k\\pi$'}.`]], check: ['zeros', `${n}(x)`, 2 * PI * k - 0.01, 2 * PI * (k + 1) - 0.01] };
});
const extremes = family('features', (r) => [r.int(0, 1), r.int(0, 1), r.int(-2, 2)], (w, low, k) => {
  const n = w ? 'cos' : 'sin', d = 360 * k + (w ? (low ? 180 : 0) : low ? 270 : 90);
  return { q: `For which $x$ in $[${tx(rad(360 * k))}, ${tx(rad(360 * k + 360))})$ does $\\${n} x$ have its ${low ? 'smallest' : 'largest'} value?`, a: num(rad(d)), h: [`The ${low ? 'smallest value is $-1$' : 'largest value is 1'}.`, `Which point of the circle has ${w ? 'horizontal' : 'vertical'} coordinate ${low ? -1 : 1}?`], s: [[`\\${n}\\left(${tx(rad(d))}\\right) = ${low ? -1 : 1}`, 'It happens once per period.']], check: () => Math.abs(Math[n]((d * PI) / 180) - (low ? -1 : 1)) < 1e-9 };
});
const monotone = family('monotone', (r) => [r.int(0, 3), r.int(-1, 2)], (i, k) => {
  const [n, up, a, b] = ([['sin', true, -90, 90], ['sin', false, 90, 270], ['cos', false, 0, 180], ['cos', true, 180, 360]] as const)[i]!, [lo, hi] = [a + 360 * k, b + 360 * k], [wlo, whi] = i < 2 ? [360 * k - 90, 360 * k + 270] : [360 * k, 360 * k + 360];
  return { q: `On which open interval inside $[${tx(rad(wlo))}, ${tx(rad(whi))}]$ is $\\${n} x$ ${up ? 'increasing' : 'decreasing'}?`, a: iv(`(${rad(lo)}, ${rad(hi)})`), h: [`The ${n === 'sin' ? 'sine' : 'cosine'} ${up ? 'rises from a bottom to the next top' : 'falls from a top to the next bottom'}.`, `The ${up ? 'bottom' : 'top'} is at $x = ${tx(rad(lo))}$.`], s: [[`${tx(rad(lo))} < x < ${tx(rad(hi))}`, 'Half a period.']], check: () => { const at = (d: number) => Math[n]((d * PI) / 180); return at(lo + 60) - at(lo + 30) > 0 === up && at(hi - 30) - at(hi - 60) > 0 === up; } };
});
const RELATE: [string, string, string[], string, string][] = [
  [t`Which function equals $\sin\left(x + \frac{\pi}{2}\right)$?`, t`$\cos x$`, [t`$-\cos x$`, t`$-\sin x$`, t`$\sin x + 1$`], t`\sin\left(0 + \tfrac{\pi}{2}\right) = 1 = \cos 0`, 'Moving the sine a quarter turn to the left gives the cosine.'],
  [t`Which function equals $\sin(x + \pi)$?`, t`$-\sin x$`, [t`$\sin x$`, t`$\cos x$`, t`$-\cos x$`], t`\sin(0.5\pi + \pi) = -1`, 'Half a turn changes the sign of the height.'],
  [t`Which function equals $\cos\left(x - \frac{\pi}{2}\right)$?`, t`$\sin x$`, [t`$-\sin x$`, t`$-\cos x$`, t`$\cos x$`], t`\cos\left(\tfrac{\pi}{2} - \tfrac{\pi}{2}\right) = 1 = \sin\tfrac{\pi}{2}`, 'Moving the cosine a quarter turn to the right gives the sine.'],
  [t`Which function equals $\cos(x + 2\pi)$?`, t`$\cos x$`, [t`$-\cos x$`, t`$\sin x$`, t`$\cos x + 2\pi$`], t`\cos(x + 2\pi) = \cos x`, 'A full turn changes nothing.'],
  [t`Which function equals $\cos\left(x + \frac{\pi}{2}\right)$?`, t`$-\sin x$`, [t`$\sin x$`, t`$\cos x$`, t`$-\cos x$`], t`\cos\left(\tfrac{\pi}{2} + \tfrac{\pi}{2}\right) = -1`, 'The cosine moved a quarter turn to the left starts at 0 and falls.'],
];
const relate = bank('relate', RELATE.map(([q, a, w, st, why]) => ({ q, a: pick(a, ...w), h: ['Test a simple input, such as 0 or $\\frac{\\pi}{2}$.', 'Then think of the shifted graph.'], s: [[st, why]] })));
const count = family('features', (r) => [r.int(2, 9), r.pick([2, 3, 4, 5])], (n, d) => ({
  q: t`How many solutions does $\sin x = \frac{1}{${d}}$ have in $[0, ${2 * n}\pi]$?`, a: num(2 * n), h: ['How many are there in one period?', t`The interval contains ${n} periods.`], s: [[t`2 \cdot ${n} = ${2 * n}`, t`Each period has one solution on the way up and one on the way down.`]], check: () => { let c = 0; const f = (x: number) => Math.sin(x) - 1 / d; for (let i = 0; i < 20000; i++) if (f((2 * n * PI * i) / 20000) < 0 !== f((2 * n * PI * (i + 1)) / 20000) < 0) c++; return c === 2 * n; },
}));
const periodProof = one('features', {
  q: t`Show that no number $p$ with $0 < p < 2\pi$ is a period of the sine. Put the steps in order.`, a: proof([t`Suppose $\sin(x + p) = \sin x$ for all $x$.`, t`Put $x = \frac{\pi}{2}$: then $\sin\left(\frac{\pi}{2} + p\right) = 1$.`, t`The sine is 1 only at $\frac{\pi}{2} + 2\pi k$.`, t`So $p = 2\pi k$, which is impossible for $0 < p < 2\pi$.`], [t`Put $x = 0$: then $\sin p = 0$, so $p = 0$.`, t`Therefore the sine has no period at all.`]),
  h: ['Assume there is such a $p$ and test a well-chosen $x$.', 'At $x = 0$ you would only get $\\sin p = 0$, and $p = \\pi$ would survive. The top is a better choice.'], s: [[t`\sin\left(\tfrac{\pi}{2} + p\right) = 1 \Rightarrow p = 2\pi k`, 'The value 1 is taken only once per turn. That is why the top settles the question.']],
});

// ------------------------------------------------------------------ sinusoids

const trig = (r: { pick<T>(xs: readonly T[]): T }) => r.pick(['sin', 'cos'] as const);
const amplitude = family('amplitude', (r) => [nz(r, -8, 8), r.int(2, 6), r.int(-6, 6), trig(r)], (A, B, D, f) => ({
  q: `Find the amplitude of $y = ${co(A)}\\${f}(${B}x)${D ? ` ${sg(D)}` : ''}$.`, a: num(Math.abs(A)), h: ['Which number stretches the wave vertically?', 'An amplitude is a distance, so it is never negative.'], s: [[`|${A}| = ${Math.abs(A)}`, A < 0 ? 'The minus sign only flips the wave.' : 'The distance from the middle line to a top.']], check: () => { const v = Array.from({ length: 4001 }, (_, i) => A * Math.sin((B * i) / 300) + D); return Math.abs((Math.max(...v) - Math.min(...v)) / 2 - Math.abs(A)) < 1e-3; },
}));
const range = family('amplitude', (r) => [nz(r, -6, 6), r.int(2, 5), nz(r, -7, 7), trig(r)], (A, B, D, f) => ({
  q: `Find the range of $y = ${D} ${A < 0 ? '-' : '+'} ${co(Math.abs(A))}\\${f}(${B}x)$ as an interval.`, a: iv(`[${D - Math.abs(A)}, ${D + Math.abs(A)}]`), h: [`$\\${f}$ takes every value from $-1$ to 1.`, `The middle line is $y = ${D}$ and the amplitude is ${Math.abs(A)}.`], s: [[`${D} - ${Math.abs(A)} \\le y \\le ${D} + ${Math.abs(A)}`, 'Go one amplitude down and up from the middle line.']], check: () => { const v = Array.from({ length: 4001 }, (_, i) => A * Math.sin((B * i) / 300) + D); return Math.abs(Math.max(...v) - D - Math.abs(A)) < 1e-3 && Math.abs(Math.min(...v) - D + Math.abs(A)) < 1e-3; },
}));
const midline = family('amplitude', (r) => [r.int(-8, 4), r.int(1, 7)], (lo, h) => ({
  q: t`A wave has smallest value ${lo} and largest value ${lo + 2 * h}. Its middle line is $y = D$. Find $D$.`, a: num(lo + h), h: ['It lies halfway between.', t`Take the average of ${lo} and ${lo + 2 * h}.`], s: [[t`D = \frac{${lo + 2 * h} ${sg(lo)}}{2} = ${lo + h}`, t`The amplitude is ${h}.`]], check: ['same', `(${lo}+${lo + 2 * h})/2`],
}));
const period = family('period', (r) => [r.int(1, 7), r.pick([1, 1, 2, 3]), r.int(2, 9), trig(r)], (b, d, A, f) => {
  const B = fr(b, d), p = fr(2 * d, b), s = p.includes('/') ? `${p.split('/')[0] === '1' ? '' : p.split('/')[0]}pi/${p.split('/')[1]}` : `${co(Number(p))}pi`;
  return { q: `Find the period of $y = ${A}\\${f}\\left(${B === '1' ? 'x' : `${tx(B)}x`}\\right)$.`, a: num(s), h: ['The inside must grow by $2\\pi$.', t`Divide $2\pi$ by $${tx(B)}$.`], s: [[t`\frac{2\pi}{${tx(B)}} = ${tx(s)}`, 'The factor in front does not matter.']], check: ['same', `2*pi/(${b}/${d})`] };
});
const shift = family('shift', (r) => [r.int(2, 5), nz(r, -7, 7), r.pick(['x', 'pi'] as const), trig(r)], (B, e, kind, f) => {
  const c = kind === 'pi' ? rad((e * 60) / 1) : '', E = kind === 'pi' ? c : `${e}`, s = kind === 'pi' ? rad((e * 60) / B) : fr(e, B), ok = kind === 'x' || Number.isInteger((e * 60) / B), S = ok ? s : `${co(e)}pi/${3 * B}`;
  return { q: `Find the phase shift of $y = \\${f}\\left(${B}x ${E.startsWith('-') ? '+' : '-'} ${tx(E.replace('-', ''))}\\right)$. A shift to the left is negative.`, a: num(S), h: ['For which $x$ is the inside 0?', t`Solve $${B}x = ${tx(E)}$, or factor out ${B}.`], s: [[t`x = \frac{${tx(E)}}{${B}} = ${tx(S)}`, 'Here the cycle starts.']], check: ['same', `(${E})/${B}`] };
});
const build = family('build', (r) => [r.int(2, 6), r.int(1, 6), nz(r, -5, 5), r.int(0, 1)], (A, B, D, w) => {
  const f = w ? 'cos' : 'sin', T = rad(360 / B % 1 ? 360 : 360 / B), per = 360 % B ? `2pi/${B}` : T, canon = `${A}${f}${inside(B)} ${sg(D)}`;
  return { q: `Write a function $f(x)$ for a wave with amplitude ${A}, period $${tx(per)}$ and middle line $y = ${D}$. It starts at $x = 0$ ${w ? 'at a top' : 'on the middle line, going up'}.`, a: ex(canon), h: [w ? 'A wave that starts at a top is a cosine.' : 'A wave that starts on the middle line going up is a sine.', t`$B = \frac{2\pi}{\text{period}} = ${B}$.`], s: [[t`B = 2\pi \div ${tx(per)} = ${B}`, 'From the period.'], [`f(x) = ${tx(canon)}`, 'Amplitude in front, middle line at the end.']],
    check: () => { const g = (x: number) => A * Math[f](B * x) + D; return Math.abs(g((2 * PI) / B) - g(0)) < 1e-9 && Math.abs(g(0) - (w ? A + D : D)) < 1e-9 && g(0.01) > D; } };
});
const model = family('build', (r) => [r.int(3, 12) * 2, r.int(2, 6), r.int(4, 20)], (R, base, T0) => {
  const T = T0 * 2, k = fr(2, T);
  return { q: t`A Ferris wheel has radius ${R} m, its lowest point is ${base} m above the ground, and one turn takes ${T} minutes. You start at the bottom. Find your height in meters after $t$ minutes, as a function of $t$.`, a: ex(`${R + base} - ${R}cos(2pi t/${T})`, { variables: ['t'] }), h: ['The center is the middle line.', t`Middle line: ${R + base}. Starting at the bottom means a flipped cosine.`],
    s: [[t`D = ${base} + ${R} = ${R + base}, \; |A| = ${R}`, 'Height of the center, and the radius.'], [t`B = \frac{2\pi}{${T}} = ${tx(k === '1' ? 'pi' : `${k.split('/')[0] === '1' ? '' : k.split('/')[0]}pi/${k.split('/')[1]}`)}`, t`One turn in ${T} minutes.`], [t`h(t) = ${R + base} - ${R}\cos\left(\frac{2\pi t}{${T}}\right)`, t`Check: $h(0) = ${base}$ and $h(${T / 2}) = ${2 * R + base}$.`]], check: () => { const h = (m: number) => R + base - R * Math.cos((2 * PI * m) / T); return Math.abs(h(0) - base) < 1e-9 && Math.abs(h(T / 2) - base - 2 * R) < 1e-9 && Math.abs(h(T) - base) < 1e-9; } };
});
const waveIdea = one('shift', {
  q: t`A student says: “$\sin(2x - \pi)$ is $\sin 2x$ shifted by $\pi$, and because $\sin 2x$ has period $\pi$, the two graphs are equal.” What is wrong?`, a: pick(t`The shift is $\frac{\pi}{2}$, half a period, so the graph is flipped: $-\sin 2x$`, t`Nothing: the graphs are equal`, t`The period of $\sin 2x$ is $2\pi$`, t`The shift is $\pi$, but to the left`),
  h: ['Factor out the 2.', t`$2x - \pi = 2\left(x - \frac{\pi}{2}\right)$.`], s: [[t`\sin(2x - \pi) = \sin\left(2\left(x - \tfrac{\pi}{2}\right)\right)`, 'The shift is only half of the period $\\pi$.'], [t`\sin(u - \pi) = -\sin u`, 'Half a period turns the wave upside down.']],
});

// --------------------------------------------------------------- other graphs

const periodOther = family('period', (r) => [r.pick(['tan', 'cot', 'sec', 'csc'] as const), r.int(2, 9), r.int(2, 7)], (f, B, A) => {
  const two = f === 'sec' || f === 'csc', s = two ? (B % 2 === 0 ? `pi${B === 2 ? '' : `/${B / 2}`}` : `2pi/${B}`) : `pi/${B}`;
  return { q: `Find the period of $y = ${A}\\${f}(${B}x)$.`, a: num(s), h: [`What is the period of $\\${f} x$?`, two ? 'It is $2\\pi$, as for the cosine and the sine.' : 'It is $\\pi$.'], s: [[t`\frac{${two ? '2' : ''}\pi}{${B}} = ${tx(s)}`, 'Divide by the factor of $x$.']], check: () => { const g = { tan: Math.tan, cot: (x: number) => 1 / Math.tan(x), sec: (x: number) => 1 / Math.cos(x), csc: (x: number) => 1 / Math.sin(x) }[f], p = ((two ? 2 : 1) * PI) / B; return Math.abs(g(B * (0.13 + p)) - g(B * 0.13)) < 1e-6 && Math.abs(g(B * (0.13 + p / 2)) - g(B * 0.13)) > 1e-3; } };
});
const wall = family('asymptotes', (r) => [r.pick(['tan', 'sec', 'cot', 'csc'] as const), r.pick([1, 2, 3, 4, 6])], (f, B) => {
  const z = f === 'tan' || f === 'sec', s = rad((z ? 90 : 180) / B);
  return { q: `Find the smallest positive $x$ where $y = \\${f}${B === 1 ? ' x' : `(${B}x)`}$ has a vertical asymptote.`, a: num(s), h: ['Which denominator becomes 0?', z ? 'The cosine is 0 first at $\\frac{\\pi}{2}$.' : 'The sine is 0 first at $\\pi$.'], s: [[`${co(B)}x = ${z ? '\\frac{\\pi}{2}' : '\\pi'} \\Rightarrow x = ${tx(s)}`, `The ${z ? 'cosine' : 'sine'} is 0 there.`]], check: () => { const x = ((z ? 0.5 : 1) * PI) / B; return Math.abs(Math[z ? 'cos' : 'sin'](B * x)) < 1e-9; } };
});
const walls = family('asymptotes', (r) => [r.pick(['tan', 'sec', 'cot', 'csc'] as const), r.int(-1, 2)], (f, k) => {
  const z = f === 'tan' || f === 'sec', sol = (z ? [90, 270] : [0, 180]).map((d) => rad(d + 360 * k));
  return { q: `Find all $x$ in $[${tx(rad(360 * k))}, ${tx(rad(360 * k + 360))})$ where $\\${f} x$ is undefined.`, a: set(sol), h: ['Write it as a fraction.', `The denominator is $\\${z ? 'cos' : 'sin'} x$.`], s: [[`\\${z ? 'cos' : 'sin'} x = 0 \\Rightarrow x = ${tx(sol[0]!)}, \\; ${tx(sol[1]!)}`, 'These are the walls.']], check: ['zeros', `${z ? 'cos' : 'sin'}(x)`, 2 * PI * k - 0.01, 2 * PI * (k + 1) - 0.01] };
});
const SHAPE: [string, string, string[], string, string][] = [
  [t`What is the range of $\sec x$?`, t`$(-\infty, -1] \cup [1, \infty)$`, [t`$[-1, 1]$`, t`$(-\infty, \infty)$`, t`$[1, \infty)$`], t`|\cos x| \le 1 \Rightarrow |\sec x| \ge 1`, 'Take reciprocals.'], [t`What is the range of $\tan x$?`, t`$(-\infty, \infty)$`, [t`$[-1, 1]$`, t`$(-\infty, -1] \cup [1, \infty)$`, t`$(0, \infty)$`], t`\tan x \to \pm\infty`, 'Between two walls it takes every value.'],
  [t`Between two walls, how does $\tan x$ behave?`, 'It always increases', ['It always decreases', 'It first rises and then falls', 'It is constant'], t`\tan x = \text{slope of the arm}`, 'As the arm turns toward the vertical, its slope only grows.'], [t`Between two walls, how does $\cot x$ behave?`, 'It always decreases', ['It always increases', 'It first falls and then rises', 'It is constant'], t`\cot x = \frac{1}{\tan x}`, 'It falls from $\\infty$ to $-\\infty$.'],
  [t`Where does the graph of $\csc x$ touch the graph of $\sin x$?`, t`Where $\sin x = 1$ or $\sin x = -1$`, [t`Where $\sin x = 0$`, 'Nowhere', 'Everywhere'], t`\frac{1}{s} = s \iff s = \pm 1`, 'A number equals its reciprocal only at 1 and $-1$.'],
];
const shape = bank('range', SHAPE.map(([q, a, w, st, why]) => ({ q, a: pick(a, ...w), h: ['Think of sine and cosine first.', 'Then take the quotient or the reciprocal.'], s: [[st, why]] })));
const rangeOther = family('range', (r) => [r.int(2, 7), nz(r, -5, 5), r.pick(['sec', 'csc'] as const)], (A, D, f) => ({
  q: `Find the range of $y = ${A}\\${f} x ${sg(D)}$.`, a: iv(`(-inf, ${D - A}] U [${D + A}, inf)`), h: [`$\\${f} x$ is never strictly between $-1$ and 1.`, `So $${A}\\${f} x$ is never strictly between $${-A}$ and ${A}.`], s: [[`y \\le ${-A} ${sg(D)} \\text{ or } y \\ge ${A} ${sg(D)}`, 'Stretch the gap, then move it.']], check: ['where', (y) => Math.abs((y - D) / A) >= 1 - 1e-12],
}));
const tanPeriod = one('period', {
  q: t`Show that $\tan(x + \pi) = \tan x$ wherever both sides are defined. Put the steps in order.`, a: proof([t`Half a turn sends $(\cos x, \sin x)$ to the opposite point $(-\cos x, -\sin x)$.`, t`So $\cos(x + \pi) = -\cos x$ and $\sin(x + \pi) = -\sin x$.`, t`Divide: $\tan(x + \pi) = \frac{-\sin x}{-\cos x}$.`, t`The signs cancel, which leaves $\tan x$.`], [t`$\tan\pi = 0$, so adding $\pi$ adds 0.`, t`Half a turn leaves the point on the circle unchanged.`]),
  h: ['What does half a turn do to a point on the circle?', 'Both coordinates change sign.'], s: [[t`\frac{-\sin x}{-\cos x} = \frac{\sin x}{\cos x}`, 'Two sign changes cancel. $\\tan$ is not additive, so “$\\tan\\pi = 0$” is not an argument.']],
});

// --------------------------------------------------------------- inverse trig

const ARC = { arcsin: [-90, -60, -45, -30, 0, 30, 45, 60, 90], arccos: [0, 30, 45, 60, 90, 120, 135, 150, 180], arctan: [-60, -45, -30, 0, 30, 45, 60] } as const;
type Arc = keyof typeof ARC;
const BASE: Record<Arc, 'sin' | 'cos' | 'tan'> = { arcsin: 'sin', arccos: 'cos', arctan: 'tan' };
const STRETCH: Record<Arc, string> = { arcsin: t`$-\frac{\pi}{2}$ and $\frac{\pi}{2}$`, arccos: t`0 and $\pi$`, arctan: t`$-\frac{\pi}{2}$ and $\frac{\pi}{2}$` };
const evaluate = family('evaluate', (r): [Arc, number] => { const f = r.pick(['arcsin', 'arccos', 'arctan'] as const); return [f, r.int(0, ARC[f].length - 1)]; }, (f, i) => {
  const d = ARC[f][i]!, v = exact(BASE[f], d)!, s = rad(d);
  return { q: `Find $\\${f}\\left(${tx(v)}\\right)$ in radians, exactly.`, a: num(s), h: [`Which angle between ${STRETCH[f]} fits?`, `Solve $\\${BASE[f]}\\theta = ${tx(v)}$.`], s: [[`\\${BASE[f]}\\left(${tx(s)}\\right) = ${tx(v)}`, `And $${tx(s)}$ lies between ${STRETCH[f]}.`]], check: ['same', `${f}(${v})`] };
});
const undo = family('compose', (r): [Arc, number] => { for (;;) { const f = r.pick(['arcsin', 'arccos', 'arctan'] as const), d = r.pick([-150, -135, -120, -60, -45, -30, 120, 135, 150, 210, 225, 240, 300, 315, 330]); if (!(ARC[f] as readonly number[]).includes(d)) return [f, d]; } }, (f, d) => {
  const v = exact(BASE[f], d)!, back = ARC[f].find((a) => exact(BASE[f], a) === v)!;
  return { q: `Find $\\${f}\\left(\\${BASE[f]}\\left(${tx(rad(d))}\\right)\\right)$, exactly.`, a: num(rad(back)), h: [`Is $${tx(rad(d))}$ between ${STRETCH[f]}?`, `No. So first compute $\\${BASE[f]}\\left(${tx(rad(d))}\\right) = ${tx(v)}$.`], s: [[`\\${BASE[f]}\\left(${tx(rad(d))}\\right) = ${tx(v)}`, 'The inner value.'], [`\\${f}\\left(${tx(v)}\\right) = ${tx(rad(back))}`, 'The angle from the chosen stretch.']], check: ['same', `${f}(${BASE[f]}((${d})*pi/180))`] };
});
const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]] as const;
const triangle = family('compose', (r) => [r.int(0, 4), r.int(0, 1), r.int(0, 5), r.pick([1, 1, -1])], (i, sw, k, s) => {
  const [p, q, h] = TRI[i]!, o = sw ? q : p, a = sw ? p : q;
  const [out, arc, inn, v, neg] = ([['sin', 'arccos', [a, h], [o, h], false], ['tan', 'arcsin', [o, h], [o, a], true], ['cos', 'arctan', [o, a], [a, h], false], ['cos', 'arcsin', [o, h], [a, h], false], ['sin', 'arctan', [o, a], [o, h], true], ['tan', 'arccos', [a, h], [o, a], true]] as const)[k]!;
  const g = fr(s * inn[0], inn[1]), ans = fr(neg ? s * v[0] : v[0], v[1]);
  return { q: `Find $\\${out}\\left(\\${arc}\\left(${tx(g)}\\right)\\right)$.`, a: num(ans), h: [`Call the inner angle $\\theta$. Then $\\${BASE[arc]}\\theta = ${tx(g)}$.`, t`Use a triangle with sides ${o}, ${a}, ${h}${s < 0 ? `, and mind the quadrant` : ''}.`], s: [[`\\${BASE[arc]}\\theta = ${tx(g)}`, `$\\theta$ lies between ${STRETCH[arc]}.`], [`\\${out}\\theta = ${tx(ans)}`, 'Read it from the triangle.']], check: ['same', `${out}(${arc}(${g}))`] };
});
const ALG: [string, string, string, string, [number, number]][] = [
  ['sin', 'arctan', 'x/sqrt(1+x^2)', t`legs $x$ and 1, hypotenuse $\sqrt{1 + x^2}$`, [-5, 5]], ['cos', 'arctan', '1/sqrt(1+x^2)', t`legs $x$ and 1, hypotenuse $\sqrt{1 + x^2}$`, [-5, 5]], ['cos', 'arcsin', 'sqrt(1-x^2)', t`hypotenuse 1, opposite $x$, adjacent $\sqrt{1 - x^2}$`, [-0.95, 0.95]],
  ['sin', 'arccos', 'sqrt(1-x^2)', t`hypotenuse 1, adjacent $x$, opposite $\sqrt{1 - x^2}$`, [-0.95, 0.95]], ['tan', 'arcsin', 'x/sqrt(1-x^2)', t`hypotenuse 1, opposite $x$, adjacent $\sqrt{1 - x^2}$`, [-0.95, 0.95]], ['tan', 'arccos', 'sqrt(1-x^2)/x', t`hypotenuse 1, adjacent $x$, opposite $\sqrt{1 - x^2}$`, [0.05, 0.95]],
];
const algebraic = bank('algebraic', ALG.map(([out, arc, v, tri, dom]) => ({ q: `Write $\\${out}(\\${arc} x)$ without trigonometric functions.`, a: ex(v, { domain: { x: dom } }), h: ['Draw a right triangle for the inner angle.', `Sides: ${tri}.`], s: [[`\\${BASE[arc as Arc]}\\theta = x`, `Triangle with ${tri}.`], [`\\${out}\\theta = ${tx(v)}`, 'Read the ratio. The root is positive because the angle comes from the chosen stretch.']], check: ['same', `${out}(${arc}(x))`] as const })));
const arcSum = one('compose', {
  q: t`Show that $\arcsin x + \arccos x = \frac{\pi}{2}$ for $-1 \le x \le 1$. Put the steps in order.`, a: proof([t`Let $\theta = \arcsin x$, so $\sin\theta = x$ and $-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}$.`, t`Then $\cos\left(\frac{\pi}{2} - \theta\right) = \sin\theta = x$.`, t`Also $0 \le \frac{\pi}{2} - \theta \le \pi$, the stretch that arccos uses.`, t`So $\arccos x = \frac{\pi}{2} - \theta$.`], [t`Since $\sin^2\theta + \cos^2\theta = 1$, the angles add to 1.`, t`$\arccos x = \frac{1}{\cos x}$.`]),
  h: ['Name one of the two angles.', t`Use $\cos\left(\frac{\pi}{2} - \theta\right) = \sin\theta$, and do not forget the range.`], s: [[t`\cos\left(\tfrac{\pi}{2} - \theta\right) = x`, 'Many angles have cosine $x$. Only because $\\frac{\\pi}{2} - \\theta$ lies in $[0, \\pi]$ is it equal to $\\arccos x$.']],
});

export const exercises: Record<string, ExerciseSet> = {
  'sine-cosine-graphs': { families: { zeros, extremes, monotone, relate, count }, tiers: [
    [zeros(0, 0), extremes(0, 0, 0), extremes(1, 1, 0), relate(3)],
    [monotone(0, 0), zeros(1, 1), relate(0), monotone(2, 0), count(2, 2), relate(1)],
    [count(5, 3), monotone(1, -1), periodProof]] },
  sinusoids: { families: { amplitude, range, midline, period, shift, build, model }, tiers: [
    [amplitude(3, 2, 0, 'sin'), period(2, 1, 5, 'sin'), midline(-1, 3), amplitude(-4, 3, 1, 'cos')],
    [range(2, 3, 5, 'sin'), period(1, 3, 2, 'cos'), shift(2, 3, 'pi', 'sin'), build(3, 2, -1, 0), shift(4, -6, 'x', 'cos'), build(2, 4, 3, 1)],
    [model(10, 2, 6), shift(3, 5, 'pi', 'sin'), waveIdea]] },
  'other-graphs': { families: { period: periodOther, wall, walls, shape, range: rangeOther }, tiers: [
    [wall('tan', 1), periodOther('tan', 2, 3), shape(1), walls('cot', 0)],
    [periodOther('sec', 3, 2), wall('tan', 3), shape(0), walls('sec', 1), wall('csc', 4), shape(3)],
    [rangeOther(3, 1, 'sec'), periodOther('cot', 5, 4), tanPeriod]] },
  'inverse-trig': { families: { evaluate, undo, triangle, algebraic }, tiers: [
    [evaluate('arcsin', 5), evaluate('arccos', 3), evaluate('arctan', 5), evaluate('arcsin', 8)],
    [evaluate('arccos', 7), evaluate('arcsin', 2), triangle(0, 1, 0, 1), undo('arcsin', 150), triangle(1, 0, 1, 1), undo('arccos', -60)],
    [algebraic(2), triangle(2, 0, 5, -1), arcSum]] },
};
