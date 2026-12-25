import { bank, ex, family, fr, num, nz, one, pick, proof, sg, t, tx, val, type ExerciseSet } from '../../authoring';
import { exact, quadrant, rad, refAngle, type TrigName } from '../values';

const norm = (d: number) => ((d % 360) + 360) % 360;
const deg = (d: number | string) => t`${d}^\circ`;
const D = Math.PI / 180;

// --------------------------------------------------------------------- angles

const coterminal = family('coterminal', (r) => [r.pick([-1, 1, 1]) * r.int(37, 110) * 10 + r.int(0, 9)], (a) => ({
  q: t`Which angle from $0^\circ$ up to (but not including) $360^\circ$ is coterminal with $${deg(a)}$? Give the number of degrees.`, a: num(norm(a)), h: ['Add or subtract full turns.', t`$${a} ${sg(a > 0 ? -360 : 360)} = ${a + (a > 0 ? -360 : 360)}$. Repeat if needed.`], s: [[t`${a} ${sg(norm(a) - a)} = ${norm(a)}`, t`That is ${Math.abs(norm(a) - a) / 360} full turn${Math.abs(norm(a) - a) === 360 ? '' : 's'}.`]], check: () => Math.abs(Math.cos(a * D) - Math.cos(norm(a) * D)) + Math.abs(Math.sin(a * D) - Math.sin(norm(a) * D)) < 1e-9,
}));
const reference = family('reference', (r): [number] => { for (;;) { const a = r.int(95, 355); if (a % 90) return [a]; } }, (a) => ({
  q: t`Find the reference angle of $${deg(a)}$, in degrees.`, a: num(refAngle(a)), h: ['Measure to the horizontal axis.', `The arm lies in quadrant ${['I', 'II', 'III', 'IV'][quadrant(a) - 1]!}.`], s: [[t`${a < 180 ? `180 - ${a}` : a < 270 ? `${a} - 180` : `360 - ${a}`} = ${refAngle(a)}`, `The distance to the ${a < 270 && a > 90 ? 'negative' : 'positive'} horizontal axis.`]], check: () => Math.abs(Math.abs(Math.sin(a * D)) - Math.sin(refAngle(a) * D)) < 1e-9,
}));
const referenceRad = family('reference', (r) => [r.pick([4, 5, 6, 8]), r.int(1, 30)], (d, n0) => {
  const n = n0 % d === 0 || (d % 2 === 0 && n0 % (d / 2) === 0) ? n0 + 1 : n0, g = 180 / d, a = n * g, r0 = refAngle(a), s = rad(r0);
  return { q: t`Find the reference angle of $${tx(rad(a))}$ in radians.`, a: num(s), h: ['Compare with the nearest multiple of $\\pi$.', t`The nearest one is $${tx(rad(Math.round(a / 180) * 180))}$.`], s: [[t`\left|${tx(rad(a))} - ${tx(rad(Math.round(a / 180) * 180))}\right| = ${tx(s)}`, 'Every multiple of $\\pi$ lies on the horizontal axis.']], check: () => Math.abs(Math.abs(Math.sin(a * D)) - Math.sin(r0 * D)) < 1e-9 };
});
const QUAD = ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'];
const quadrantOf = family('quadrant', (r): [number] => { for (;;) { const a = r.int(-720, 1080); if (a % 90 && (a < 0 || a > 360)) return [a]; } }, (a) => ({
  q: t`In which quadrant does $${deg(a)}$ end?`, a: pick(QUAD[quadrant(a) - 1]!, ...QUAD.filter((_, i) => i !== quadrant(a) - 1)), h: ['Remove full turns first.', t`It is coterminal with $${deg(norm(a))}$.`], s: [[t`${a} \to ${norm(a)}`, t`This lies between $${deg(90 * (quadrant(a) - 1))}$ and $${deg(90 * quadrant(a))}$.`]],
}));
const clock = one('coterminal', {
  q: t`Two angles $\alpha$ and $\beta$ are coterminal, and $2\alpha$ and $2\beta$ are too. Are $\frac{\alpha}{2}$ and $\frac{\beta}{2}$ always coterminal?`, a: pick(t`No: $0^\circ$ and $360^\circ$ are coterminal, but $0^\circ$ and $180^\circ$ are not`, 'Yes, halving both sides keeps them equal', t`No: coterminal angles are never halves of each other`, t`Yes, because $\alpha = \beta$`),
  h: ['Coterminal means a difference of $360^\\circ k$.', t`Then the halves differ by $180^\circ k$.`], s: [[t`\frac{\alpha}{2} - \frac{\beta}{2} = 180^\circ k`, 'For odd $k$ this is not a whole number of turns. One example is enough to refute “always”.']],
});

// -------------------------------------------------------------------- radians

const toRadians = family('toRadians', (r) => [r.pick([1, 1, 1, -1]) * r.pick([15, 20, 30, 36, 40, 45, 60, 72, 75, 105, 120, 135, 150, 200, 210, 225, 240, 270, 300, 315, 330])], (a) => ({
  q: t`Convert $${deg(a)}$ to radians. Give an exact multiple of $\pi$.`, a: num(rad(a)), h: [t`$180^\circ$ is $\pi$.`, t`Multiply by $\frac{\pi}{180}$.`], s: [[t`${a} \cdot \frac{\pi}{180} = ${tx(rad(a))}`, 'Reduce the fraction.']], check: ['same', `${a}*pi/180`],
}));
const toDegrees = family('toDegrees', (r) => [r.pick([15, 18, 20, 24, 36, 40, 48, 50, 75, 100, 105, 120, 135, 140, 150, 165, 210, 225, 240, 252, 300, 330, 405, 480])], (a) => ({
  q: t`Convert $${tx(rad(a))}$ radians to degrees.`, a: num(a), h: [t`$\pi$ radians is $180^\circ$.`, t`Replace $\pi$ by 180.`], s: [[t`${tx(rad(a).replace('pi', '*180').replace(/^\*/, ''))} = ${a}`, 'Compute.']], check: ['same', `(${rad(a)})*180/pi`],
}));
const definition = family('meaning', (r) => [r.int(2, 9), r.int(3, 40)], (rr, s) => ({
  q: t`On a circle with radius ${rr} cm, an arc is ${s} cm long. How large is its central angle, in radians?`, a: num(fr(s, rr)), h: ['How many radii fit along the arc?', t`Divide the arc by the radius.`], s: [[t`\theta = \frac{s}{r} = \frac{${s}}{${rr}}${fr(s, rr) === `${s}/${rr}` ? '' : ` = ${tx(fr(s, rr))}`}`, 'The units cancel.']], check: ['same', `${s}/${rr}`],
}));
const approx = family('toDegrees', (r) => [r.int(5, 60)], (n) => ({
  q: t`Convert ${n / 10} radians to degrees. Round to one decimal place.`, a: num((n / 10 / D).toFixed(1), 0.1), h: ['One radian is about 57.3°.', t`Multiply by $\frac{180}{\pi}$.`], s: [[t`${n / 10} \cdot \frac{180}{\pi} \approx ${(n / 10 / D).toFixed(1)}`, 'There is no $\\pi$ to cancel here, so the result is not a round number.']], check: () => Math.abs(Number((n / 10 / D).toFixed(1)) * D - n / 10) < 0.001,
}));
const radianIdea = one('meaning', {
  q: t`Why is one radian the same angle on every circle? Put the steps in order.`, a: proof([t`On a circle with radius $r$, one radian cuts off an arc of length $r$.`, t`The whole rim is $2\pi r$, so this arc is the fraction $\frac{r}{2\pi r}$ of it.`, t`The radius cancels: the fraction is $\frac{1}{2\pi}$.`, t`So one radian is always $\frac{360^\circ}{2\pi} \approx 57.3^\circ$.`], [t`All circles have the same circumference.`, t`So one radian is $r$ times $57.3^\circ$.`]),
  h: ['Compare the arc with the whole rim.', t`Compute $\frac{r}{2\pi r}$.`], s: [[t`\frac{@c{r}}{2\pi @c{r}} = \frac{1}{2\pi}`, 'The radius cancels, so the size of the circle does not matter.']],
});

// ------------------------------------------------------------ arcs and sectors

const arc = family('arc', (r) => [r.int(2, 15), r.pick([30, 45, 60, 72, 90, 120, 135, 150, 210, 240])], (R, a) => {
  const n = R * a, v = `${rad(n)}`;
  return { q: t`Find the length of the arc with radius ${R} and central angle $${deg(a)}$. Give the exact value.`, a: num(v), h: ['Convert the angle to radians first.', t`$${deg(a)} = ${tx(rad(a))}$.`], s: [[t`s = r\theta = ${R} \cdot ${tx(rad(a))}`, 'The formula needs radians.'], [t`s = ${tx(v)}`, 'Simplify.']], check: ['same', `2*pi*${R}*${a}/360`] };
});
const area = family('area', (r) => [r.int(2, 12), r.pick([30, 45, 60, 72, 90, 120, 135, 150, 240])], (R, a) => {
  const v = rad((R * R * a) / 2);
  return { q: t`Find the area of the sector with radius ${R} and central angle $${deg(a)}$. Give the exact value.`, a: num(((R * R * a) / 2) % 1 ? `${R * R * a}pi/360` : v), h: ['Use radians.', t`$A = \frac{1}{2} \cdot ${R}^2 \cdot ${tx(rad(a))}$.`], s: [[t`A = \tfrac{1}{2} \cdot ${R * R} \cdot ${tx(rad(a))} = ${tx(((R * R * a) / 2) % 1 ? `${fr(R * R * a, 360).replace(/^(\d+)/, '$1pi')}` : v)}`, 'Substitute and simplify.']], check: ['same', `pi*${R}^2*${a}/360`] };
});
const radius = family('arc', (r) => [r.int(2, 12), r.int(2, 9)], (R, k) => ({
  q: t`An arc of length ${R * k} belongs to a central angle of ${k} radians. Find the area of its sector.`, a: num(fr(R * R * k, 2)), h: ['Find the radius first.', t`$r = \frac{s}{\theta} = ${R}$.`], s: [[t`r = \frac{${R * k}}{${k}} = ${R}`, t`From $s = r\theta$.`], [t`A = \tfrac{1}{2}rs = \tfrac{1}{2} \cdot ${R} \cdot ${R * k} = ${tx(fr(R * R * k, 2))}`, t`The same as $\frac{1}{2}r^2\theta$.`]], check: ['same', `${R}^2*${k}/2`],
}));
const speed = family('speed', (r) => [r.int(2, 9) * 5, r.int(2, 30)], (R, n) => ({
  q: t`A wheel with radius ${R} cm makes ${n} turns per minute. How fast does a point on its rim move, in cm per minute? Give the exact value.`, a: num(`${2 * R * n}pi`), h: ['Turn the rotations into radians.', t`${n} turns per minute is $\omega = ${2 * n}\pi$ radians per minute.`], s: [[t`\omega = ${n} \cdot 2\pi = ${2 * n}\pi`, 'Each turn is $2\\pi$.'], [t`v = r\omega = ${R} \cdot ${2 * n}\pi = ${2 * R * n}\pi`, 'Rim speed.']], check: ['same', `2*pi*${R}*${n}`],
}));
const segment = one('area', {
  q: t`A chord cuts a circle of radius 6 with a central angle of $\frac{\pi}{2}$. Find the area between the chord and the arc, exactly.`, a: ex('9pi - 18', { variables: [] }), h: ['Subtract a triangle from a sector.', t`The sector has area $\frac{1}{2} \cdot 36 \cdot \frac{\pi}{2} = 9\pi$.`], s: [[t`A_{\text{sector}} = 9\pi`, 'A quarter of the circle.'], [t`A_{\text{triangle}} = \tfrac{1}{2} \cdot 6 \cdot 6 = 18`, 'The two radii meet at a right angle.'], [t`9\pi - 18 \approx 10.3`, 'The small piece that is left.']], check: ['same', 'pi*36/4 - 6*6/2'],
});

const shares = one('area', {
  q: t`Two sectors have the same perimeter and the same radius. Must they have the same area?`, a: pick(t`Yes: equal radii leave equal arcs, and $A = \frac{1}{2}rs$`, t`No: the angles can still differ`, t`Yes: figures with equal perimeters always have equal areas`, t`No: the area depends on $\pi$`),
  h: ['Write the perimeter with $r$ and $s$.', t`$P = 2r + s$, so $s = P - 2r$.`], s: [[t`s = P - 2r`, 'The same radius and perimeter force the same arc.'], [t`A = \tfrac{1}{2}rs`, 'Radius and arc decide the area. Without the equal radii the claim would be false.']],
});

// ------------------------------------------------------------ right triangles

const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]] as const;
const FN: TrigName[] = ['sin', 'cos', 'tan', 'csc', 'sec', 'cot'];
const ratioOf = (f: TrigName, o: number, a: number, h: number): [number, number] => ({ sin: [o, h], cos: [a, h], tan: [o, a], csc: [h, o], sec: [h, a], cot: [a, o] } as Record<TrigName, [number, number]>)[f];
const RNAME: Record<TrigName, string> = { sin: 'opposite over hypotenuse', cos: 'adjacent over hypotenuse', tan: 'opposite over adjacent', csc: 'hypotenuse over opposite', sec: 'hypotenuse over adjacent', cot: 'adjacent over opposite' };
const ratio = family('ratio', (r) => [r.int(0, 4), r.int(0, 1), r.int(0, 5), r.int(1, 3)], (i, sw, k, m) => {
  const [p, q, h] = TRI[i]!, o = m * (sw ? q : p), a = m * (sw ? p : q), f = FN[k]!, [n, d] = ratioOf(f, o, a, m * h);
  return { q: `In a right triangle, the side opposite $\\theta$ is ${o} and the side adjacent to $\\theta$ is ${a}. Find $\\${f}\\theta$.`, a: num(fr(n, d)), h: ['Find the hypotenuse if you need it, then use the definition.', t`Hypotenuse: $\sqrt{${o}^2 + ${a}^2} = ${m * h}$.`], s: [[`\\${f}\\theta = \\frac{${n}}{${d}}${m > 1 ? ` = ${tx(fr(n, d))}` : ''}`, `This is ${RNAME[f]}.`]], check: ['same', `${n}/${d}`] };
});
const side = family('side', (r) => [r.int(20, 70), r.int(5, 40), r.int(0, 2)], (a, L, k) => {
  const v = [L * Math.sin(a * D), L * Math.cos(a * D), L * Math.tan(a * D)][k]!, f = ['sin', 'cos', 'tan'][k]!, given = k === 2 ? 'the adjacent side' : 'the hypotenuse', want = k === 1 ? 'adjacent' : 'opposite';
  return { q: t`In a right triangle with an angle of $${deg(a)}$, ${given} is ${L}. Find the ${want} side to two decimal places.`, a: num(v.toFixed(2), 0.01), h: ['Which ratio uses the known side and the one you want?', `$\\${f} ${deg(a)} = \\frac{x}{${L}}$.`], s: [[`x = ${L} \\cdot \\${f} ${deg(a)} \\approx ${v.toFixed(2)}`, t`Multiply both sides by ${L}.`]], check: () => Math.abs((k === 0 ? Math.asin(v / L) : k === 1 ? Math.acos(v / L) : Math.atan(v / L)) / D - a) < 1e-9 };
});
const complete = family('complete', (r) => [r.int(0, 4), r.int(0, 1), r.int(0, 2), r.int(0, 2)], (i, sw, g, w0) => {
  const w = w0 === g ? (w0 + 1) % 3 : w0, [p, q, h] = TRI[i]!, o = sw ? q : p, a = sw ? p : q, [f1, f2] = [FN[g]!, FN[w]!], [n1, d1] = ratioOf(f1, o, a, h), [n2, d2] = ratioOf(f2, o, a, h);
  return { q: `For an acute angle, $\\${f1}\\theta = \\frac{${n1}}{${d1}}$. Find $\\${f2}\\theta$.`, a: num(fr(n2, d2)), h: ['Draw a right triangle that fits the given ratio.', t`Its sides are ${o}, ${a} and ${h}.`], s: [[t`${o}^2 + ${a}^2 = ${h}^2`, 'Find the third side with Pythagoras.'], [`\\${f2}\\theta = \\frac{${n2}}{${d2}}`, `Read it from the triangle: ${RNAME[f2]}.`]], check: ['same', `${n2}/${d2}`] };
});
const height = family('model', (r) => [r.int(20, 65), r.int(4, 40) * 5], (a, d) => ({
  q: t`From a point ${d} m away from the foot of a tower, its top appears at an angle of elevation of $${deg(a)}$. How high is the tower, in meters? Round to one decimal place.`, a: num((d * Math.tan(a * D)).toFixed(1), 0.1), h: ['Sketch the right triangle. Which sides are involved?', t`$\tan ${deg(a)} = \frac{h}{${d}}$.`], s: [[t`h = ${d}\tan ${deg(a)} \approx ${(d * Math.tan(a * D)).toFixed(1)}`, 'The height is opposite and the distance is adjacent.']], check: () => Math.abs(Math.atan2(d * Math.tan(a * D), d) / D - a) < 1e-9,
}));
const twoAngles = one('model', {
  q: t`From a point on the ground the top of a cliff appears at $30^\circ$. Walking 100 m closer, it appears at $60^\circ$. How high is the cliff, exactly?`, a: val('50sqrt(3)'), h: ['Call the height $h$ and write both distances with it.', t`The distances are $\frac{h}{\tan 30^\circ} = h\sqrt{3}$ and $\frac{h}{\tan 60^\circ} = \frac{h}{\sqrt{3}}$.`], s: [[t`h\sqrt{3} - \frac{h}{\sqrt{3}} = 100`, 'The two distances differ by 100.'], [t`\frac{2h}{\sqrt{3}} = 100`, 'Combine the fractions.'], [t`h = 50\sqrt{3} \approx 86.6`, 'Solve.']], check: ['zeros', 'x*sqrt(3) - x/sqrt(3) - 100', 0, 200],
});

const sizeIdea = one('ratio', {
  q: t`Why can $\sin\theta$ be defined without saying how large the right triangle is? Put the steps in order.`, a: proof([t`Take two right triangles that share the acute angle $\theta$.`, t`Their third angles are both $90^\circ - \theta$, so the triangles are similar.`, t`So the sides of one are $k$ times the sides of the other.`, t`Then $\frac{k \cdot o}{k \cdot h} = \frac{o}{h}$: both triangles give the same ratio.`], [t`All right triangles are congruent.`, t`So both triangles have the same hypotenuse.`]),
  h: ['Compare two triangles of different size.', 'Equal angles make triangles similar.'], s: [[t`\frac{@c{k} \cdot o}{@c{k} \cdot h} = \frac{o}{h}`, 'The scale factor cancels. Similar does not mean congruent, so the sides themselves may differ.']],
});

// ---------------------------------------------------------- special triangles

const sides = family('sides', (r) => [r.int(2, 12), r.int(0, 4)], (n, k) => {
  const v = [[`${2 * n}`, t`short leg ${n}`, 'hypotenuse', t`2 \cdot ${n}`], [`${n}sqrt(3)`, t`short leg ${n}`, 'long leg', t`${n} \cdot \sqrt{3}`], [`${n}`, t`hypotenuse ${2 * n}`, 'short leg', t`\frac{${2 * n}}{2}`], [`${n}sqrt(2)`, t`legs of length ${n}`, 'hypotenuse', t`${n} \cdot \sqrt{2}`], [`${n}`, t`hypotenuse $${n}\sqrt{2}$`, 'length of each leg', t`\frac{${n}\sqrt{2}}{\sqrt{2}}`]][k]!;
  return { q: t`A ${k < 3 ? '30°-60°-90°' : '45°-45°-90°'} triangle has ${v[1]!}. Find the ${v[2]!}, exactly.`, a: val(v[0]!), h: [k < 3 ? 'The sides are in the ratio $1 : \\sqrt{3} : 2$.' : 'The sides are in the ratio $1 : 1 : \\sqrt{2}$.', 'Which number in the ratio belongs to the side you know?'], s: [[t`${v[3]!} = ${tx(v[0]!)}`, 'Scale the ratio.']], check: () => { const x = [2 * n, n * Math.sqrt(3), n, n * Math.SQRT2, n][k]!; return Math.abs(x - [n / Math.sin(30 * D), n * Math.tan(60 * D), 2 * n * Math.sin(30 * D), n / Math.cos(45 * D), n * Math.SQRT2 * Math.cos(45 * D)][k]!) < 1e-9; } };
});
const longLeg = family('sides', (r) => [r.int(2, 15)], (n) => {
  const s = n % 3 === 0 ? `${n / 3 === 1 ? '' : n / 3}sqrt(3)` : `${n}sqrt(3)/3`;
  return { q: t`The long leg of a 30°-60°-90° triangle is ${n}. Find the short leg, exactly.`, a: val(s, 'rationalized'), h: ['The long leg is $\\sqrt{3}$ times the short one.', t`$a = \frac{${n}}{\sqrt{3}}$.`], s: [[t`a = \frac{${n}}{\sqrt{3}} = ${tx(s)}`, 'Divide and rationalize.']], check: ['same', `${n}/sqrt(3)`] };
});
const values = family('values', (r) => [r.pick([30, 45, 60]), r.int(0, 5)], (a, k) => {
  const f = FN[k]!, v = exact(f, a)!;
  return { q: `Find the exact value of $\\${f} ${a}^\\circ$.`, a: num(v), h: ['Draw the special triangle with this angle.', a === 45 ? t`Sides $1, 1, \sqrt{2}$.` : t`Sides $1, \sqrt{3}, 2$. The side 1 is opposite 30°.`], s: [[`\\${f} ${a}^\\circ = ${tx(v)}`, `${RNAME[f][0]!.toUpperCase()}${RNAME[f].slice(1)}.`]], check: () => { const x = a * D; return Math.abs({ sin: Math.sin(x), cos: Math.cos(x), tan: Math.tan(x), cot: 1 / Math.tan(x), sec: 1 / Math.cos(x), csc: 1 / Math.sin(x) }[f] - Number(evalSurd(v))) < 1e-9; } };
});
/** Numeric value of the few forms used in the table. */
const evalSurd = (s: string) => { const m = /^(-?)(\d*)(?:sqrt\((\d+)\))?(?:\/(\d+))?$/.exec(s)!; return (m[1] ? -1 : 1) * (m[2] ? Number(m[2]) : 1) * Math.sqrt(Number(m[3] ?? 1)) / Number(m[4] ?? 1); };
const figureS = family('apply', (r) => [r.int(1, 10) * 2], (s) => ({
  q: t`Find the exact area of an equilateral triangle with side ${s}.`, a: val(`${(s * s) / 4 === 1 ? '' : (s * s) / 4}sqrt(3)`), h: ['Cut it in half to find the height.', t`$h = ${s / 2 === 1 ? '' : s / 2}\sqrt{3}$.`], s: [[t`h = \frac{${s}}{2}\sqrt{3} = ${s / 2 === 1 ? '' : s / 2}\sqrt{3}`, 'The long leg of a 30-60-90 triangle.'], [t`A = \tfrac{1}{2} \cdot ${s} \cdot ${s / 2 === 1 ? '' : s / 2}\sqrt{3} = ${(s * s) / 4 === 1 ? '' : (s * s) / 4}\sqrt{3}`, 'Half of base times height.']], check: ['same', `${s}^2*sqrt(3)/4`],
}));
const combine = family('apply', (r) => [r.pick([30, 45, 60]), r.pick([30, 45, 60])], (a, b) => {
  const s = { 30: '1/4', 45: '1/2', 60: '3/4' }[a]!, c = { 30: '3/4', 45: '1/2', 60: '1/4' }[b]!, [n1, d1] = s.split('/').map(Number) as [number, number], [n2, d2] = c.split('/').map(Number) as [number, number], v = fr(n1 * d2 + n2 * d1, d1 * d2);
  return { q: t`Evaluate $\sin^2 ${deg(a)} + \cos^2 ${deg(b)}$.`, a: num(v), h: [t`$\sin^2\theta$ means $(\sin\theta)^2$.`, t`$\sin^2 ${deg(a)} = ${tx(s)}$.`], s: [[t`${tx(s)} + ${tx(c)} = ${tx(v)}`, a === b ? 'With equal angles the sum is always 1.' : 'Square each exact value and add.']], check: () => Math.abs(Math.sin(a * D) ** 2 + Math.cos(b * D) ** 2 - (n1 / d1 + n2 / d2)) < 1e-9 };
});
const hexagon = one('apply', {
  q: t`Why does $\tan 30^\circ \cdot \tan 60^\circ = 1$?`, a: pick('In one 30-60-90 triangle, the two tangents are the same two legs in opposite order', t`Because $30 \cdot 60$ is a multiple of 180`, t`Because $\tan 30^\circ + \tan 60^\circ = \tan 90^\circ$`, 'It is a coincidence of rounding'), h: ['Write both tangents with the legs of one triangle.', t`$\tan 30^\circ = \frac{a}{b}$ with the legs $a$ and $b$.`], s: [[t`\frac{a}{b} \cdot \frac{b}{a} = 1`, t`The same argument gives $\tan\theta \cdot \tan(90^\circ - \theta) = 1$ for every acute angle.`]],
});

// ---------------------------------------------------------------- inclination

const LINES = [30, 45, 60, 120, 135, 150];
const slopeOf = family('slope', (r) => [r.pick(LINES)], (a) => ({
  q: t`Find the exact slope of a line with inclination $${deg(a)}$.`, a: num(exact('tan', a)!), h: ['Slope is the tangent of the inclination.', a > 90 ? t`The reference angle is $${deg(180 - a)}$ and the line falls.` : 'Use the special triangle.'], s: [[t`m = \tan ${deg(a)} = ${tx(exact('tan', a)!)}`, a > 90 ? 'Obtuse inclination, negative slope.' : 'Rise over run.']], check: () => Math.abs(Math.tan(a * D) - evalSurd(exact('tan', a)!)) < 1e-9,
}));
const angleOf = family('angle', (r) => [r.pick(LINES), nz(r, -6, 6)], (a, b) => ({
  q: t`Find the inclination of the line $y = ${tx(exact('tan', a)!) === '1' ? '' : tx(exact('tan', a)!) === '-1' ? '-' : tx(exact('tan', a)!)}x ${sg(b)}$, in degrees.`, a: num(a), h: ['Only the slope matters.', t`$\tan\theta = ${tx(exact('tan', a)!)}$ with $0^\circ \le \theta < 180^\circ$.`], s: [[t`\tan\theta = ${tx(exact('tan', a)!)}`, 'Slope is tangent.'], [t`\theta = ${deg(a)}`, a > 90 ? t`A negative slope needs an obtuse angle: $180^\circ - ${deg(180 - a)}$.` : 'An exact value you know.']], check: () => Math.abs(Math.tan(a * D) - evalSurd(exact('tan', a)!)) < 1e-9,
}));
const angleAny = family('angle', (r) => [nz(r, -9, 9)], (m) => {
  const v = Math.atan(m) / D + (m < 0 ? 180 : 0);
  return { q: t`Find the inclination of a line with slope ${m}, in degrees. Round to one decimal place.`, a: num(v.toFixed(1), 0.1), h: ['Use the inverse tangent.', m < 0 ? t`$\tan^{-1}(${m}) \approx ${(Math.atan(m) / D).toFixed(1)}^\circ$. That is not between 0° and 180°.` : t`$\tan^{-1} ${m}$.`], s: [[t`\theta ${m < 0 ? t`= 180^\circ + \tan^{-1}(${m})` : t`= \tan^{-1} ${m}`} \approx ${v.toFixed(1)}^\circ`, m < 0 ? 'Add 180° to a negative result.' : 'The slope is positive, so the calculator value is right.']], check: () => Math.abs(Math.tan(v * D) - m) < 1e-9 };
});
const between = family('between', (r): [number, number] => { for (;;) { const a = r.int(-4, 4), b = r.int(-4, 4); if (a !== b && 1 + a * b !== 0) return [a, b]; } }, (m1, m2) => {
  const v = Math.abs((m2 - m1) / (1 + m1 * m2));
  return { q: t`Two lines have slopes ${m1} and ${m2}. Find the tangent of the acute angle between them.`, a: num(fr(Math.abs(m2 - m1), Math.abs(1 + m1 * m2))), h: ['There is a formula with both slopes.', t`$\left|\frac{m_2 - m_1}{1 + m_1m_2}\right|$.`], s: [[t`\left|\frac{${m2} ${sg(-m1)}}{1 ${sg(m1 * m2)}}\right| = ${tx(fr(Math.abs(m2 - m1), Math.abs(1 + m1 * m2)))}`, 'The absolute value picks the acute angle.']], check: () => Math.abs(Math.abs(Math.tan(Math.atan(m2) - Math.atan(m1))) - v) < 1e-9 };
});
const GRADES: [string, string, string[], string][] = [
  [t`A road rises 8 m for every 100 m of horizontal distance. What is $\tan\theta$ for its angle?`, '0.08', ['8', '0.92'], 'Rise over run is the tangent.'], ['A road has a grade of 100 %. What is its angle?', t`$45^\circ$`, [t`$90^\circ$`, t`$100^\circ$`], 'The slope is 1.'],
  [t`One line has inclination $20^\circ$. What is the inclination of a perpendicular line?`, t`$110^\circ$`, [t`$70^\circ$`, t`$-20^\circ$`], 'Turn by 90°.'], [t`The inclination grows from $80^\circ$ to $85^\circ$. What happens to the slope?`, 'It about doubles', ['It grows by 5', 'It grows by about 6 %'], t`$\tan 80^\circ \approx 5.7$ and $\tan 85^\circ \approx 11.4$.`],
];
const grade = bank('slope', GRADES.map(([q, a, w, why]) => ({ q, a: pick(a, ...w), h: ['Translate between slope and angle with the tangent.', 'Slope is rise over run.'], s: [[t`m = \tan\theta`, why]] })));
const perpIdea = one('between', {
  q: t`Use inclinations to show that perpendicular lines have $m_1m_2 = -1$ (neither line vertical). Put the steps in order.`, a: proof([t`Let the inclinations be $\theta$ and $\theta + 90^\circ$.`, t`Turning the direction $(\cos\theta, \sin\theta)$ by $90^\circ$ gives $(-\sin\theta, \cos\theta)$.`, t`So $m_1 = \frac{\sin\theta}{\cos\theta}$ and $m_2 = \frac{\cos\theta}{-\sin\theta}$.`, t`Multiply: $m_1m_2 = -1$.`], [t`$\tan(\theta + 90^\circ) = \tan\theta + \tan 90^\circ$.`, t`So $m_2 = -m_1$.`]),
  h: ['What happens to a direction when you turn it by 90°?', t`$(a, b)$ becomes $(-b, a)$.`], s: [[t`\frac{\sin\theta}{\cos\theta} \cdot \frac{\cos\theta}{-\sin\theta} = -1`, 'Everything cancels except the sign.']],
});

export const exercises: Record<string, ExerciseSet> = {
  angles: { families: { coterminal, reference, referenceRad, quadrant: quadrantOf }, tiers: [
    [coterminal(410), reference(150), quadrantOf(500), reference(230)],
    [coterminal(-135), reference(307), quadrantOf(-200), referenceRad(6, 5), coterminal(1000), referenceRad(4, 7)],
    [referenceRad(5, 13), quadrantOf(-610), clock]] },
  radians: { families: { toRadians, toDegrees, definition, approx }, tiers: [
    [toRadians(60), toDegrees(135), toRadians(150), toDegrees(20)],
    [definition(4, 10), toRadians(-225), approx(25), toDegrees(252), definition(6, 27), toRadians(72)],
    [approx(47), toDegrees(405), radianIdea]] },
  'arcs-sectors': { families: { arc, area, radius, speed }, tiers: [
    [arc(6, 60), area(4, 90), arc(10, 45), speed(10, 3)],
    [area(6, 120), radius(5, 2), arc(9, 150), speed(25, 12), area(5, 72), radius(3, 3)],
    [radius(7, 5), segment, shares]] },
  'right-triangles': { families: { ratio, side, complete, height }, tiers: [
    [ratio(0, 0, 0, 1), ratio(0, 0, 2, 1), side(30, 10, 0), complete(0, 0, 0, 1)],
    [ratio(1, 1, 1, 2), side(52, 14, 2), complete(2, 0, 2, 0), height(38, 60), side(67, 25, 1), ratio(3, 0, 3, 1)],
    [complete(4, 1, 1, 2), twoAngles, sizeIdea]] },
  'special-triangles': { families: { sides, longLeg, values, figure: figureS, combine }, tiers: [
    [sides(5, 0), sides(4, 3), values(30, 0), values(45, 2)],
    [sides(7, 1), longLeg(6), values(60, 1), sides(3, 4), figureS(8), values(30, 5)],
    [longLeg(10), combine(60, 45), hexagon]] },
  inclination: { families: { slope: slopeOf, angle: angleOf, any: angleAny, between, grade }, tiers: [
    [slopeOf(45), angleOf(60, 1), grade(0), slopeOf(30)],
    [slopeOf(120), angleOf(135, -2), angleAny(3), between(1, 3), grade(1), angleAny(-2)],
    [between(-2, 4), angleOf(150, 5), perpIdea]] },
};
