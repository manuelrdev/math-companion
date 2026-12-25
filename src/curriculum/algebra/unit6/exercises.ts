import { bank, co, eqn, family, fr, gcd, num, nz, one, pick, poly, proof, root, sg, surd, root2, t, tup, two, tx, val, type ExerciseSet } from '../../authoring';

const P = (c: readonly number[], v = 'x') => tx(poly(c, v));
/** ax + by in TeX. */
const ab = (a: number, b: number) => (a === 0 ? `${co(b)}y` : b === 0 ? `${co(a)}x` : `${co(a)}x ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}y`);
const sys = (...rows: string[]) => t`\begin{cases} ${rows.join(t` \\ `)} \end{cases}`;
const mat = (rows: readonly (readonly (number | string)[])[]) => t`\begin{pmatrix} ${rows.map((r) => r.join(' & ')).join(t` \\ `)} \end{pmatrix}`;
const sqd = (h: number, v: string) => (h === 0 ? `${v}^2` : `(${v} ${sg(-h)})^2`);

// -------------------------------------------------------------------- systems

const linear = family('linear', (r): [number, number, number, number, number, number] => { for (;;) { const a = nz(r, -4, 5), b = nz(r, -4, 5), c = nz(r, -4, 5), d = nz(r, -4, 5); if (a * d !== b * c) return [a, b, c, d, r.int(-5, 5), r.int(-5, 5)]; } }, (a, b, c, d, x, y) => ({
  q: t`Solve $${sys(`${ab(a, b)} = ${a * x + b * y}`, `${ab(c, d)} = ${c * x + d * y}`)}$. Answer as $(x, y)$.`, a: tup(x, y), h: ['Multiply the equations so that one variable cancels when you combine them.', t`To remove $y$, take ${d} times the first minus ${b < 0 ? `(${b})` : b} times the second.`],
  s: [[t`${co(a * d - b * c)}x = ${(a * d - b * c) * x}`, t`After removing $y$.`], [t`x = ${x}, \; y = ${y}`, 'Put $x$ back into either equation to find $y$.']], check: () => { const D = a * d - b * c, e = a * x + b * y, f = c * x + d * y; return Math.abs((e * d - b * f) / D - x) < 1e-9 && Math.abs((a * f - e * c) / D - y) < 1e-9; },
}));
const circle = family('nonlinear', (r) => [r.int(0, 3)], (i) => {
  const [p, q, R] = ([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]] as const)[i]!, b = q - p;
  return { q: t`Solve $${sys(t`x^2 + y^2 = ${R * R}`, `y = x ${sg(b)}`)}$. Give the solution with $x > 0$ as $(x, y)$.`, a: tup(p, q), h: ['Put the line into the circle.', t`$x^2 + (x ${sg(b)})^2 = ${R * R}$.`], s: [[t`2x^2 ${sg(2 * b)}x ${sg(b * b - R * R)} = 0`, 'Expand and collect.'], [t`x = ${p} \text{ or } x = ${-q}`, 'Solve the quadratic.'], [t`(${p}, ${q})`, t`The other point is $(${-q}, ${-p})$.`]], check: () => p * p + q * q === R * R };
});
const curveLine = family('nonlinear', (r): [number, number] => two(r, -5, 5), (p, q) => ({
  q: t`The parabola $y = x^2$ and the line $y = ${P([p + q, -p * q])}$ meet at two points. Find the sum of their $y$-coordinates.`, a: num(p * p + q * q), h: ['Set the two expressions for $y$ equal.', t`$${P([1, -p - q, p * q])} = 0$.`], s: [[t`x = ${p} \text{ or } x = ${q}`, 'Factor the quadratic.'], [t`${p * p} + ${q * q} = ${p * p + q * q}`, 'Square each to get the heights, then add.']], check: ['same', `(${p})^2 + (${q})^2`],
}));
const count = family('count', (r) => [nz(r, -4, 4), nz(r, -4, 4), nz(r, -6, 6), r.pick([2, 3, -2]), r.int(0, 2)], (a, b, c, k, kind) => {
  const rows = [`${ab(a, b)} = ${c}`, kind === 0 ? `${ab(k * a, k * b)} = ${k * c}` : kind === 1 ? `${ab(k * a, k * b)} = ${k * c + 1}` : `${ab(k * a, -k * b)} = ${k * c}`], opts = ['Infinitely many', 'None', 'Exactly one'];
  return { q: t`How many solutions does $${sys(...rows)}$ have?`, a: pick(opts[kind]!, ...opts.filter((_, i) => i !== kind), 'Exactly two'), h: ['Compare the slopes of the two lines.', t`Multiply the first equation by ${k} and compare it with the second.`], s: [[t`${ab(k * a, k * b)} = ${k * c}`, ['This is the second equation, so both describe the same line.', 'The left side agrees with the second equation but the right side does not: parallel lines.', 'The left sides differ in only one term, so the lines cross once.'][kind]!]] };
});
const mixture = family('model', (r) => [r.int(3, 9), r.int(1, 4), r.int(20, 60), r.int(5, 18)], (p, d, n, k) => {
  const q = p + d, x = n - k;
  return { q: t`A theater sells ${n} tickets for ${p * x + q * k} dollars in total. Child tickets cost ${p} dollars and adult tickets ${q} dollars. How many adult tickets were sold?`, a: num(k), h: ['Name the two unknown numbers and write two equations.', t`$c + a = ${n}$ and $${p}c + ${q}a = ${p * x + q * k}$.`], s: [[t`${p}(${n} - a) + ${q}a = ${p * x + q * k}`, t`Substitute $c = ${n} - a$.`], [t`${co(d)}a = ${d * k} \Rightarrow a = ${k}`, 'Solve.']], check: () => p * (n - k) + q * k === p * x + q * k };
});
const threePoints = one('nonlinear', {
  q: t`For which positive $b$ does the line $y = x + b$ touch the circle $x^2 + y^2 = 8$ at exactly one point?`, a: num(4), h: ['One common point means one solution of a quadratic.', t`$2x^2 + 2bx + b^2 - 8 = 0$. Set its discriminant to 0.`], s: [[t`4b^2 - 8(b^2 - 8) = 0`, 'Discriminant of the combined equation.'], [t`b^2 = 16 \Rightarrow b = 4`, t`The line touches the circle at $(-2, 2)$.`]], check: ['zeros', 'x^2 - 16', 0, 100],
});
const elimIdea = one('count', {
  q: t`Why does replacing $E_2$ by $E_2 + kE_1$ not change the solutions of a system? Put the steps in order.`, a: proof([t`Let $(x, y)$ satisfy $E_1$ and $E_2$.`, t`Then it satisfies $E_2 + kE_1$, since equal amounts are added on both sides.`, t`Conversely, let $(x, y)$ satisfy $E_1$ and $E_2 + kE_1$.`, t`Subtract $kE_1$ to get $E_2$ back. So both systems have the same solutions.`], [t`Both systems have the same graph.`, t`Divide by $k$, which is not 0.`]),
  h: ['You need two directions: no solution is lost, and none is added.', 'The step can be undone. How?'], s: [[t`(E_2 + kE_1) - kE_1 = E_2`, 'Because the step is reversible, nothing is lost or added. It works even for $k = 0$. The picture is different: the second line has turned.']],
});

// ------------------------------------------------------------------- gaussian

type R3 = [number, number, number];
const rowStep = family('step', (r): [R3, R3] => { const a = r.pick([1, 1, 2]), k = nz(r, -4, 4); return [[a, nz(r, -5, 5), nz(r, -9, 9)], [a * k, r.int(-5, 5), r.int(-9, 9)]]; }, (A, B) => {
  const k = -B[0] / A[0], N = B.map((v, i) => v + k * A[i]!) as R3;
  return { q: t`The rows are $R_1 = (${A.join(', ')})$ and $R_2 = (${B.join(', ')})$. Which row replaces $R_2$ when you add a multiple of $R_1$ to make its first entry 0?`, a: tup(...N), h: ['Which multiple cancels the first entry?', t`$R_2 ${sg(k)}R_1$.`], s: [[t`R_2 ${sg(k)}R_1`, t`Because $${B[0]} ${sg(k)} \cdot ${A[0]} = 0$.`], [t`(${N.join(', ')})`, 'Do the same to every entry of the row.']], check: () => N[0] === 0 };
});
const three = family('solve', (r): [R3, number, number, number, number] => [[r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)], nz(r, -3, 3), nz(r, -3, 3), nz(r, -3, 3), r.int(2, 3)], ([x, y, z], p, q, s, m) => {
  const A: R3 = [1, p, q], B: R3 = [m, m * p + 1, m * q + s], C: R3 = [-1, 1 - p, s + 1 - q], rhs = (v: R3) => v[0] * x + v[1] * y + v[2] * z; // Reduces to y + s z and z.
  const eq = (v: R3) => `${v.map((c, i) => (c === 0 ? '' : `${c < 0 ? '- ' : '+ '}${co(Math.abs(c))}${'xyz'[i]!}`)).filter(Boolean).join(' ').replace(/^\+ /, '').replace(/^- /, '-')} = ${rhs(v)}`;
  return { q: t`Solve $${sys(eq(A), eq(B), eq(C))}$. Answer as $(x, y, z)$.`, a: tup(x, y, z), h: ['Clear the first column below the first row.', t`$R_2 - ${m}R_1$ and $R_3 + R_1$.`], s: [[t`${sys(eq(A), t`y ${s < 0 ? '-' : '+'} ${co(Math.abs(s))}z = ${y + s * z}`, t`y ${s + 1 < 0 ? '-' : '+'} ${s + 1 === 0 ? '0z' : `${co(Math.abs(s + 1))}z`} = ${y + (s + 1) * z}`)}`, 'The first column is clear.'], [t`z = ${z}`, 'Subtract the second row from the third.'], [t`y = ${y}, \; x = ${x}`, 'Substitute back, from the bottom up.']], check: () => { const det = A[0] * (B[1] * C[2] - B[2] * C[1]) - A[1] * (B[0] * C[2] - B[2] * C[0]) + A[2] * (B[0] * C[1] - B[1] * C[0]); return det !== 0; } };
});
const back = family('solve', (r) => [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4), nz(r, -3, 3), nz(r, -3, 3), nz(r, -3, 3)], (x, y, z, p, q, s) => ({
  q: t`Solve the system with matrix $\left(\begin{array}{rrr|r} 1 & ${p} & ${q} & ${x + p * y + q * z} \\ 0 & 1 & ${s} & ${y + s * z} \\ 0 & 0 & 2 & ${2 * z} \end{array}\right)$. Answer as $(x, y, z)$.`, a: tup(x, y, z), h: ['It is already in echelon form. Start with the last row.', t`$2z = ${2 * z}$.`], s: [[t`z = ${z}`, 'Last row.'], [t`y = ${y + s * z} ${sg(-s)} \cdot ${z < 0 ? `(${z})` : z} = ${y}`, 'Second row.'], [t`x = ${x + p * y + q * z} ${sg(-p)} \cdot ${y < 0 ? `(${y})` : y} ${sg(-q)} \cdot ${z < 0 ? `(${z})` : z} = ${x}`, 'First row.']], check: () => x + p * y + q * z - p * y - q * z === x,
}));
const entry = family('types', (r) => [nz(r, -9, 9), r.int(0, 2)], (c, k) => {
  const row = k === 0 ? `0 & 0 & ${c}` : k === 1 ? '0 & 0 & 0' : `0 & ${c} & 0`, o = ['No solution', 'Infinitely many solutions', 'Exactly one solution'];
  return { q: t`Elimination ends with $\left(\begin{array}{rr|r} 1 & 3 & 2 \\ ${row} \end{array}\right)$. What does this mean?`, a: pick(o[k]!, ...o.filter((_, i) => i !== k)), h: ['Write the last row as an equation.', [t`It says $0 = ${c}$.`, t`It says $0 = 0$.`, t`It says $${co(c)}y = 0$.`][k]!], s: [[[`0 = ${c}`, '0 = 0', `${co(c)}y = 0`][k]!, ['This is never true.', 'This is always true, so $y$ is free.', t`So $y = 0$ and then $x = 2$.`][k]!]] };
});
const parameter = family('types', (r) => [r.int(2, 4), nz(r, -5, 5), nz(r, -6, 6)], (m, b, c) => ({
  q: t`For which $k$ does $${sys(`${ab(1, b)} = ${c}`, t`${m}x + ky = ${m * c + 1}`)}$ have no solution?`, a: num(m * b), h: ['No solution means parallel lines.', t`$R_2 - ${m}R_1$ gives $(k ${sg(-m * b)})y = 1$.`], s: [[t`(k ${sg(-m * b)})y = 1`, 'Eliminate $x$.'], [t`k = ${m * b}`, 'Then the row says $0 = 1$.']], check: ['same', `${m}*(${b})`],
}));
const freeIdea = one('types', {
  q: 'A system has 3 unknowns and only 2 equations. What is possible?', a: pick('No solution or infinitely many, but never exactly one', 'Always infinitely many solutions', 'Exactly one solution if the equations are independent', 'Never any solution'), h: ['Think of each equation as a plane in space.', 'How can two planes meet?'], s: [[t`\text{two planes: a line, a plane or nothing}`, 'Two planes never meet in a single point. Parallel planes such as $x + y + z = 1$ and $x + y + z = 2$ have no common point at all.']],
});

// ------------------------------------------------------------------- matrices

type M2 = [number, number, number, number];
const m2 = (m: readonly number[]) => mat([[m[0]!, m[1]!], [m[2]!, m[3]!]]);
const prod = (A: M2, B: M2): M2 => [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]];
const four = (r: { int: (a: number, b: number) => number }): M2 => [r.int(-3, 4), r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)];
const product = family('product', (r): [M2, M2] => [four(r), four(r)], (A, B) => {
  const C = prod(A, B);
  return { q: t`Compute $${m2(A)}${m2(B)}$. Enter the entries row by row as $(a, b, c, d)$.`, a: tup(...C), h: ['Row times column.', t`First entry: $${A[0]} \cdot ${B[0] < 0 ? `(${B[0]})` : B[0]} + ${A[1] < 0 ? `(${A[1]})` : A[1]} \cdot ${B[2] < 0 ? `(${B[2]})` : B[2]} = ${C[0]}$.`], s: [[m2(C), 'Each entry combines one row of the first matrix with one column of the second.']], check: () => { const v = [1.3, -0.7] as const, w = [B[0] * v[0] + B[1] * v[1], B[2] * v[0] + B[3] * v[1]] as const; return Math.abs(A[0] * w[0] + A[1] * w[1] - C[0] * v[0] - C[1] * v[1]) < 1e-9 && Math.abs(A[2] * w[0] + A[3] * w[1] - C[2] * v[0] - C[3] * v[1]) < 1e-9; } };
});
const det2 = family('determinant', (r): [M2] => [[nz(r, -6, 6), r.int(-6, 6), r.int(-6, 6), nz(r, -6, 6)]], (A) => ({
  q: t`Compute $\det${m2(A)}$.`, a: num(A[0] * A[3] - A[1] * A[2]), h: ['Main diagonal minus the other one.', t`$${A[0]} \cdot ${A[3] < 0 ? `(${A[3]})` : A[3]} = ${A[0] * A[3]}$.`], s: [[t`${A[0] * A[3]} - ${A[1] * A[2] < 0 ? `(${A[1] * A[2]})` : A[1] * A[2]} = ${A[0] * A[3] - A[1] * A[2]}`, t`$ad - bc$.`]], check: ['same', `(${A[0]})*(${A[3]}) - (${A[1]})*(${A[2]})`],
}));
const det3 = family('determinant', (r): [number[]] => [Array.from({ length: 9 }, () => r.int(-3, 3))], (v) => {
  const [a, b, c, d, e, f, g, h, i] = v as [number, number, number, number, number, number, number, number, number], A = e * i - f * h, B = d * i - f * g, C = d * h - e * g;
  return { q: t`Compute $\det${mat([[a, b, c], [d, e, f], [g, h, i]])}$.`, a: num(a * A - b * B + c * C), h: ['Expand along the first row. The signs are $+$, $-$, $+$.', t`The first small determinant is $${A}$.`], s: [[t`${a}(${A}) - ${b < 0 ? `(${b})` : b}(${B}) + ${c < 0 ? `(${c})` : c}(${C})`, 'Entry times the small determinant that is left without its row and column.'], [t`= ${a * A - b * B + c * C}`, 'Add.']], check: () => a * e * i + b * f * g + c * d * h - c * e * g - b * d * i - a * f * h === a * A - b * B + c * C };
});
const inverse = family('inverse', (r): [M2] => { for (;;) { const m = four(r), d = m[0] * m[3] - m[1] * m[2]; if (d !== 0 && Math.abs(d) < 6) return [m]; } }, (A) => {
  const D = A[0] * A[3] - A[1] * A[2], I = [fr(A[3], D), fr(-A[1], D), fr(-A[2], D), fr(A[0], D)];
  return { q: t`Find the inverse of $${m2(A)}$. Enter it row by row as $(a, b, c, d)$.`, a: tup(...I), h: ['First compute the determinant.', t`It is ${D}. Swap the main diagonal and change the signs of the others.`], s: [[t`\frac{1}{${D}}${m2([A[3], -A[1] || 0, -A[2] || 0, A[0]])}`, 'The formula for 2 by 2 matrices.'], [mat([[tx(I[0]!), tx(I[1]!)], [tx(I[2]!), tx(I[3]!)]]), 'Divide every entry.']], check: () => prod(A, [A[3], -A[1], -A[2], A[0]]).every((v, i) => v === [D, 0, 0, D][i] || (v === 0 && [D, 0, 0, D][i] === 0)) };
});
const cramer = family('cramer', (r): [M2, number, number] => { for (;;) { const m: M2 = [nz(r, -4, 5), nz(r, -4, 5), nz(r, -4, 5), nz(r, -4, 5)]; if (m[0] * m[3] !== m[1] * m[2]) return [m, r.int(-5, 5), r.int(-5, 5)]; } }, ([a, b, c, d], x, y) => {
  const D = a * d - b * c, e = a * x + b * y, f = c * x + d * y;
  return { q: t`Use Cramer’s rule to find $x$: $${sys(`${ab(a, b)} = ${e}`, `${ab(c, d)} = ${f}`)}$.`, a: num(x), h: ['Divide two determinants.', t`$\det A = ${D}$. For the top, replace the first column by the right side.`], s: [[t`\det A_x = \det${m2([e, b, f, d])} = ${e * d - b * f}`, 'The right side replaces the column of $x$.'], [t`x = \frac{${e * d - b * f}}{${D}} = ${x}`, 'Divide.']], check: ['same', `((${e})*(${d}) - (${b})*(${f}))/(${D})`] };
});
const singular = family('determinant', (r) => [nz(r, -5, 5), nz(r, -4, 4), r.int(1, 4)], (q, c, m) => ({
  q: t`For which $k$ has $${mat([['k', q * c], [m, c]])}$ no inverse?`, a: num(m * q), h: ['When is a matrix not invertible?', t`Set $${co(c)}k ${sg(-m * q * c)} = 0$.`], s: [[t`\det = ${co(c)}k ${sg(-m * q * c)} = 0`, 'No inverse means determinant 0.'], [t`k = ${m * q}`, 'Then one row is a multiple of the other.']], check: ['zeros', `${c}x - (${m * q * c})`],
}));
const detIdea = one('determinant', {
  q: t`$\det A = 3$ and $\det B = -2$ for two 2 by 2 matrices. What is $\det(AB)$?`, a: pick(t`$-6$, because area factors multiply`, t`$1$, because area factors add`, t`$6$, because areas are never negative`, 'It depends on the entries'), h: ['Think of $AB$ as two motions in a row.', '$B$ changes areas by the factor $-2$, and then $A$ by 3.'], s: [[t`\det(AB) = \det A \cdot \det B = -6`, 'One motion after the other multiplies the factors. The minus sign says that the plane is flipped once.']],
});

// ---------------------------------------------------------- partial fractions

const pfLinear = family('linear', (r): [number, number, number, number] => { const [p, q] = two(r, -5, 5), [a, b] = [nz(r, -5, 5), nz(r, -5, 5)]; return [p, q, a, b]; }, (p, q, a, b) => {
  const top = poly([a + b, -a * q - b * p]);
  return { q: t`Write $\frac{${tx(top)}}{${root(p)}${root(q)}} = \frac{A}{x ${sg(-p)}} + \frac{B}{x ${sg(-q)}}$. Find $(A, B)$.`, a: tup(a, b), h: ['Clear the denominators, then choose helpful values of $x$.', t`$${tx(top)} = A${root(q)} + B${root(p)}$. Put $x = ${p}$.`], s: [[t`x = ${p}: \; ${(a + b) * p - a * q - b * p} = ${p - q}A \Rightarrow A = ${a}`, t`The term with $B$ is gone.`], [t`x = ${q}: \; ${(a + b) * q - a * q - b * p} = ${q - p}B \Rightarrow B = ${b}`, t`The term with $A$ is gone.`]], check: () => [0.37, 7.1].every((x) => Math.abs(((a + b) * x - a * q - b * p) / ((x - p) * (x - q)) - a / (x - p) - b / (x - q)) < 1e-9) };
});
const pfRepeated = family('repeated', (r) => [nz(r, -5, 5), nz(r, -5, 5), nz(r, -6, 6)], (p, a, b) => ({
  q: t`Write $\frac{${P([a, b - a * p])}}{${root(p)}^2} = \frac{A}{x ${sg(-p)}} + \frac{B}{${root(p)}^2}$. Find $(A, B)$.`, a: tup(a, b), h: ['Multiply by the square.', t`$${P([a, b - a * p])} = A${root(p)} + B$. Put $x = ${p}$.`], s: [[t`x = ${p}: \; ${b} = B`, t`The term with $A$ is gone.`], [t`A = ${a}`, 'Compare the coefficients of $x$.']], check: () => Math.abs((a * 7.3 + b - a * p) / (7.3 - p) ** 2 - a / (7.3 - p) - b / (7.3 - p) ** 2) < 1e-9,
}));
const pfQuadratic = family('quadratic', (r) => [r.int(-3, 3), r.int(1, 5), nz(r, -4, 4), r.int(-4, 4), r.int(-5, 5)], (p, k, a, b, c) => {
  const f = [a + b, c - b * p, a * k - c * p];
  return { q: t`Write $\frac{${P(f)}}{${root(p)}(x^2 + ${k})} = \frac{A}{x${p ? ` ${sg(-p)}` : ''}} + \frac{Bx + C}{x^2 + ${k}}$. Find $(A, B, C)$.`, a: tup(a, b, c), h: [t`Clear denominators and put $x = ${p}$ to find $A$.`, t`$${P(f)} = A(x^2 + ${k}) + (Bx + C)${root(p)}$.`], s: [[t`x = ${p}: \; ${a * (p * p + k)} = ${p * p + k}A \Rightarrow A = ${a}`, 'The other term is gone.'], [t`x^2: \; ${a + b} = A + B \Rightarrow B = ${b}`, 'Compare the coefficients of $x^2$.'], [t`x: \; ${c - b * p} = C ${p ? `${sg(-p)}B` : ''} \Rightarrow C = ${c}`, 'Compare the coefficients of $x$.']], check: () => { const x = 2.71; return Math.abs((f[0]! * x * x + f[1]! * x + f[2]!) / ((x - p) * (x * x + k)) - a / (x - p) - (b * x + c) / (x * x + k)) < 1e-9; } };
});
const SETUPS: [string, string, string[], string][] = [
  [t`\frac{x + 1}{x(x - 3)}`, t`\frac{A}{x} + \frac{B}{x - 3}`, [t`\frac{Ax + B}{x(x - 3)}`, t`A + \frac{B}{x - 3}`], 'Two different linear factors give two simple pieces.'],
  [t`\frac{5}{x^2(x + 1)}`, t`\frac{A}{x} + \frac{B}{x^2} + \frac{C}{x + 1}`, [t`\frac{A}{x^2} + \frac{B}{x + 1}`, t`\frac{A}{x} + \frac{B}{x + 1}`], 'The factor $x$ occurs twice, so it needs a piece for each power.'],
  [t`\frac{x}{(x - 1)(x^2 + 4)}`, t`\frac{A}{x - 1} + \frac{Bx + C}{x^2 + 4}`, [t`\frac{A}{x - 1} + \frac{B}{x^2 + 4}`, t`\frac{A}{x - 1} + \frac{B}{x + 2} + \frac{C}{x - 2}`], 'A quadratic without real zeros needs a linear top.'],
  [t`\frac{x^2 + 1}{x^2 - 1}`, t`1 + \frac{A}{x - 1} + \frac{B}{x + 1}`, [t`\frac{A}{x - 1} + \frac{B}{x + 1}`, t`\frac{Ax + B}{x^2 - 1}`], 'The degrees are equal, so divide first.'],
  [t`\frac{3x}{(x + 2)^3}`, t`\frac{A}{x + 2} + \frac{B}{(x + 2)^2} + \frac{C}{(x + 2)^3}`, [t`\frac{A}{(x + 2)^3}`, t`\frac{Ax + B}{(x + 2)^3}`], 'One piece for each power up to 3.'],
  [t`\frac{7}{x^2 - 9}`, t`\frac{A}{x - 3} + \frac{B}{x + 3}`, [t`\frac{Ax + B}{x^2 - 9}`, t`\frac{A}{x - 9} + \frac{B}{x}`], 'The bottom factors, so split it completely.'],
];
const setup = bank('setup', SETUPS.map(([q, right, wrong, why]) => ({ q: t`Which form is right for the partial fractions of $${q}$?`, a: pick(`$${right}$`, ...wrong.map((w) => `$${w}$`)), h: ['Compare the degrees, then factor the bottom completely.', 'Give each factor the pieces it needs.'], s: [[t`${q} = ${right}`, why]] })));
const telescoping = one('linear', {
  q: t`Use partial fractions to find $\frac{1}{1 \cdot 2} + \frac{1}{2 \cdot 3} + \cdots + \frac{1}{99 \cdot 100}$. Put the steps in order.`, a: proof([t`Decompose: $\frac{1}{n(n + 1)} = \frac{1}{n} - \frac{1}{n + 1}$.`, t`Write out the sum: $\left(\frac{1}{1} - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \cdots + \left(\frac{1}{99} - \frac{1}{100}\right)$.`, t`Every fraction from $\frac{1}{2}$ to $\frac{1}{99}$ cancels.`, t`What is left is $1 - \frac{1}{100} = \frac{99}{100}$.`], [t`Decompose: $\frac{1}{n(n + 1)} = \frac{1}{n} + \frac{1}{n + 1}$.`, t`Add all the denominators.`]),
  h: ['Split a single term first.', t`Find $A$ and $B$ in $\frac{1}{n(n + 1)} = \frac{A}{n} + \frac{B}{n + 1}$.`], s: [[t`\frac{1}{n(n + 1)} = \frac{1}{n} - \frac{1}{n + 1}`, t`$A = 1$ and $B = -1$.`], [t`1 - \frac{1}{100} = \frac{99}{100}`, 'Neighbors cancel, and only the two ends survive.']],
});

// ------------------------------------------------------------------ parabolas

const focus = family('features', (r) => [nz(r, -5, 5), r.int(-5, 5), r.int(-5, 5), r.int(0, 1)], (p, h, k, side) => ({
  q: t`Find the focus of $${side ? sqd(k, 'y') : sqd(h, 'x')} = ${4 * p}${side ? (h ? `(x ${sg(-h)})` : 'x') : k ? `(y ${sg(-k)})` : 'y'}$.`, a: side ? tup(h + p, k) : tup(h, k + p), h: ['Find $p$ and the vertex.', t`$4p = ${4 * p}$ and the vertex is $(${h}, ${k})$.`], s: [[t`p = ${p}, \; V = (${h}, ${k})`, 'Read from the standard form.'], [side ? t`F = (${h} ${sg(p)}, ${k}) = (${h + p}, ${k})` : t`F = (${h}, ${k} ${sg(p)}) = (${h}, ${k + p})`, `Move $p$ along the axis. It is ${side ? 'horizontal, since $y$ is squared' : 'vertical, since $x$ is squared'}.`]], check: () => { const at = (s: number) => (s * s) / (4 * p); return Math.abs(Math.hypot(3, at(3) - p) - Math.abs(at(3) + p)) < 1e-9; },
}));
const directrix = family('features', (r) => [nz(r, -6, 6), r.int(-5, 5), r.int(-5, 5)], (p, h, k) => ({
  q: t`The directrix of $${sqd(h, 'x')} = ${4 * p}${k ? `(y ${sg(-k)})` : 'y'}$ is $y = d$. Find $d$.`, a: num(k - p), h: ['The directrix lies on the other side of the vertex from the focus.', t`$p = ${p}$.`], s: [[t`d = k - p = ${k} ${sg(-p)} = ${k - p}`, 'As far below the vertex as the focus is above it.']], check: ['same', `${k} - (${p})`],
}));
const parEq = family('write', (r) => [nz(r, -4, 4), r.int(-4, 4), r.int(-4, 4)], (p, h, k) => ({
  q: t`Write an equation of the parabola with focus $(${h}, ${k + p})$ and directrix $y = ${k - p}$.`, a: eqn(`(x - (${h}))^2 = ${4 * p}*(y - (${k}))`), h: ['The vertex is halfway between the focus and the directrix.', t`$V = (${h}, ${k})$ and $p = ${p}$.`], s: [[t`V = (${h}, ${k}), \; p = ${p}`, 'Halfway point, and distance with sign from the vertex to the focus.'], [t`${sqd(h, 'x')} = ${4 * p}${k ? `(y ${sg(-k)})` : 'y'}`, 'Standard form with a vertical axis.']], check: () => { const x = h + 3, y = k + 9 / (4 * p); return Math.abs(Math.hypot(x - h, y - k - p) - Math.abs(y - k + p)) < 1e-9; },
}));
const parStd = family('standard', (r) => [nz(r, -3, 3), nz(r, -5, 5), r.int(-5, 5)], (p, h, k) => {
  const c = h * h + 4 * p * k;
  return { q: t`Find the vertex and $p$ for $x^2 ${sg(-2 * h)}x ${sg(-4 * p)}y${c ? ` ${sg(c)}` : ''} = 0$. Answer as $(h, k, p)$.`, a: tup(h, k, p), h: ['Keep the terms with $x$ on one side and complete the square.', t`Add ${h * h} on both sides.`], s: [[t`${sqd(h, 'x')} = ${P([4 * p, -4 * p * k], 'y')}`, 'Complete the square.'], [t`= ${4 * p}${k ? `(y ${sg(-k)})` : 'y'}`, t`Factor out ${4 * p}. So $4p = ${4 * p}$.`]], check: () => { const y = k + 1 / p, x = h + 2; return Math.abs(x * x - 2 * h * x - 4 * p * y + c) < 1e-9; } };
});
const dish = family('write', (r) => [r.int(1, 5), r.int(2, 6)], (p, w) => ({
  q: t`A dish has the shape of a parabola turned around its axis. It is ${4 * w} cm wide, and the receiver sits at the focus, ${p} cm above the lowest point. How deep is the dish, in cm?`, a: num(fr(w * w, p)), h: ['Put the vertex at the origin.', t`$x^2 = ${4 * p}y$, and the rim is at $x = ${2 * w}$.`], s: [[t`${4 * w * w} = ${4 * p}y`, 'Put the rim into the equation.'], [t`y = ${tx(fr(w * w, p))}`, 'Solve for the depth.']], check: ['same', `(${2 * w})^2/(4*${p})`],
}));
const parProof = one('write', {
  q: t`Derive $x^2 = 4py$ from the definition with focus $(0, p)$ and directrix $y = -p$, where $p > 0$. Put the steps in order.`, a: proof([t`For a point $(x, y)$ on the curve: $\sqrt{x^2 + (y - p)^2} = |y + p|$.`, t`Square both sides: $x^2 + (y - p)^2 = (y + p)^2$.`, t`Expand: $x^2 + y^2 - 2py + p^2 = y^2 + 2py + p^2$.`, t`Cancel equal terms: $x^2 = 4py$.`], [t`Square both sides: $x^2 + y^2 - p^2 = y^2 + p^2$.`, t`Cancel equal terms: $x^2 = 2py$.`]),
  h: ['Write the two distances with coordinates.', t`The distance to the line $y = -p$ is $|y + p|$.`], s: [[t`x^2 @c{+ y^2} - 2py @c{+ p^2} = @c{y^2} + 2py @c{+ p^2}`, 'Only $-2py$ has to move across, which gives $4py$.']],
});

// ------------------------------------------------------------------- ellipses

const TR = [[5, 4, 3], [5, 3, 4], [13, 12, 5], [13, 5, 12], [10, 8, 6], [10, 6, 8], [17, 15, 8]] as const;
const ell = (a2: number, b2: number, tall: boolean, h = 0, k = 0) => t`\frac{${sqd(h, 'x')}}{${tall ? b2 : a2}} + \frac{${sqd(k, 'y')}}{${tall ? a2 : b2}} = 1`;
const ellFoci = family('features', (r) => [r.int(0, 6), r.int(0, 1)], (i, tall) => {
  const [a, b, c] = TR[i]!;
  return { q: t`Find the distance $c$ from the center to each focus of $${ell(a * a, b * b, !!tall)}$.`, a: num(c), h: ['Which number is $a^2$?', t`$a^2 = ${a * a}$, the larger one, and $b^2 = ${b * b}$.`], s: [[t`c^2 = a^2 - b^2 = ${a * a} - ${b * b} = ${c * c}`, 'For an ellipse, subtract.'], [t`c = ${c}`, tall ? t`The foci are $(0, \pm ${c})$, on the long vertical axis.` : t`The foci are $(\pm ${c}, 0)$, on the long horizontal axis.`]], check: ['same', `sqrt(${a * a} - ${b * b})`] };
});
const ellAxis = family('features', (r): [number, number, number] => { const b = r.int(2, 6); return [b + r.int(1, 5), b, r.int(0, 1)]; }, (a, b, tall) => ({
  q: t`How long is the major axis of $${ell(a * a, b * b, !!tall)}$?`, a: num(2 * a), h: ['The major axis is the longer one, from end to end.', t`$a = ${a}$.`], s: [[t`2a = 2 \cdot ${a} = ${2 * a}`, `It is ${tall ? 'vertical' : 'horizontal'}, because the larger number stands under $${tall ? 'y' : 'x'}^2$.`]], check: ['same', `2*sqrt(${a * a})`],
}));
const ellEq = family('write', (r) => [r.int(0, 6), r.int(0, 1)], (i, tall) => {
  const [a, b, c] = TR[i]!;
  return { q: t`Write an equation of the ellipse with foci $(${tall ? t`0, \pm ${c}` : t`\pm ${c}, 0`})$ and string length $PF_1 + PF_2 = ${2 * a}$.`, a: eqn(tall ? `x^2/${b * b} + y^2/${a * a} = 1` : `x^2/${a * a} + y^2/${b * b} = 1`), h: ['The string length is $2a$.', t`$a = ${a}$ and $c = ${c}$, so $b^2 = ${a * a} - ${c * c}$.`], s: [[t`b^2 = ${a * a} - ${c * c} = ${b * b}`, 'From $c^2 = a^2 - b^2$.'], [ell(a * a, b * b, !!tall), t`The foci lie on the ${tall ? 'vertical' : 'horizontal'} axis, so $a^2$ goes under $${tall ? 'y' : 'x'}^2$.`]], check: () => { const x = a / 2, y = b * Math.sqrt(3) / 2; return Math.abs(Math.hypot(x - c, y) + Math.hypot(x + c, y) - 2 * a) < 1e-9; } };
});
const ellComplete = family('standard', (r): [number, number, number, number] => [r.pick([2, 3]), nz(r, -4, 4), nz(r, -4, 4), r.int(1, 3)], (m, h, k, n) => {
  // x² + m²(y - k)² ... = (mn)²: semi-axes mn and n.
  const M = m * m, F = h * h + M * k * k - M * n * n;
  return { q: t`Find the center of $x^2 + ${M}y^2 ${sg(-2 * h)}x ${sg(-2 * M * k)}y${F ? ` ${sg(F)}` : ''} = 0$ and its semi-axes $a > b$. Answer as $(h, k, a, b)$.`, a: tup(h, k, m * n, n), h: ['Group the terms and complete both squares.', t`$(x^2 ${sg(-2 * h)}x) + ${M}(y^2 ${sg(-2 * k)}y) = ${-F}$.`], s: [[t`${sqd(h, 'x')} + ${M}${sqd(k, 'y')} = ${-F} + ${h * h} + ${M * k * k} = ${M * n * n}`, t`The second square is multiplied by ${M}, so add ${M} times ${k * k} on the right.`], [ell(M * n * n, n * n, false, h, k), 'Divide to get 1 on the right.'], [t`(${h}, ${k}), \; a = ${m * n}, \; b = ${n}`, 'Read off.']], check: () => Math.abs((h + m * n) ** 2 + M * k * k - 2 * h * (h + m * n) - 2 * M * k * k + F) < 1e-9 };
});
const eccentric = family('features', (r) => [r.int(0, 6)], (i) => {
  const [a, b, c] = TR[i]!;
  return { q: t`Find the eccentricity of $${ell(a * a, b * b, false)}$.`, a: num(fr(c, a)), h: ['Eccentricity is $\\frac{c}{a}$.', t`$c^2 = ${a * a} - ${b * b} = ${c * c}$.`], s: [[t`c = ${c}, \; a = ${a}`, 'Find both lengths.'], [t`e = ${tx(fr(c, a))}`, 'It lies between 0 (a circle) and 1 (very flat).']], check: ['same', `sqrt(1 - ${b * b}/${a * a})`] };
});
const ellIdea = one('features', {
  q: 'You tie a string to two pins and draw an ellipse. Then you move the pins closer together and keep the string. What happens?', a: pick('The ellipse gets rounder, and its long axis keeps its length', 'The ellipse gets rounder, and its long axis gets shorter', 'The ellipse gets flatter', 'Its area gets smaller'), h: ['Which length does the string fix?', t`$PF_1 + PF_2 = 2a$, and $b^2 = a^2 - c^2$.`], s: [[t`2a = \text{string length}`, 'The string did not change, so the long axis stays.'], [t`c \downarrow \; \Rightarrow \; b = \sqrt{a^2 - c^2} \uparrow`, 'The short axis grows, so the area grows too.']],
});

// ----------------------------------------------------------------- hyperbolas

const HT = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]] as const;
const hyp = (a2: number, b2: number, up: boolean) => (up ? t`\frac{y^2}{${a2}} - \frac{x^2}{${b2}} = 1` : t`\frac{x^2}{${a2}} - \frac{y^2}{${b2}} = 1`);
const hypFoci = family('features', (r) => [r.int(0, 6), r.int(0, 1)], (i, up) => {
  const [a, b, c] = HT[i]!;
  return { q: t`Find the distance $c$ from the center to each focus of $${hyp(a * a, b * b, !!up)}$.`, a: num(c), h: ['For a hyperbola the foci lie beyond the vertices.', t`So add: $c^2 = ${a * a} + ${b * b}$.`], s: [[t`c^2 = a^2 + b^2 = ${c * c}`, 'The corner of the box is as far from the center as a focus.'], [t`c = ${c}`, 'Take the root.']], check: ['same', `sqrt(${a * a} + ${b * b})`] };
});
const hypFociRoot = family('features', (r): [number, number] => { for (;;) { const a = r.int(1, 7), b = r.int(1, 7); if (Math.sqrt(a * a + b * b) % 1) return [a, b]; } }, (a, b) => {
  const [o, i] = root2(a * a + b * b);
  return { q: t`How far apart are the two foci of $${hyp(a * a, b * b, false)}$? Give the exact value in simplest form.`, a: val(surd(2 * o, i)), h: ['The distance is $2c$.', t`$c^2 = ${a * a} + ${b * b}$.`], s: [[t`c = \sqrt{${a * a + b * b}}`, 'Add for a hyperbola.'], [t`2c = ${tx(surd(2 * o, i))}`, 'Double it and simplify.']], check: ['same', `2sqrt(${a * a + b * b})`] };
});
const asymptote = family('features', (r): [number, number, number] => { for (;;) { const a = r.int(1, 9), b = r.int(1, 9); if (a !== b && gcd(a, b) === 1) return [a, b, r.int(0, 1)]; } }, (a, b, up) => ({
  q: t`Find the positive slope of an asymptote of $${hyp(a * a, b * b, !!up)}$.`, a: num(up ? fr(a, b) : fr(b, a)), h: ['The asymptotes are the diagonals of the box.', t`The box reaches ${up ? b : a} to the side and ${up ? a : b} up.`], s: [[t`m = \frac{${up ? a : b}}{${up ? b : a}}`, 'Up over sideways. The number under $y^2$ always goes on top.']], check: () => { const x = 1e5, y = up ? a * Math.sqrt(1 + (x / b) ** 2) : b * Math.sqrt((x / a) ** 2 - 1); return Math.abs(y / x - (up ? a / b : b / a)) < 1e-6; },
}));
const hypEq = family('write', (r) => [r.int(0, 6), r.int(0, 1)], (i, up) => {
  const [a, b, c] = HT[i]!, p = (n: number) => (up ? t`(0, \pm ${n})` : t`(\pm ${n}, 0)`);
  return { q: t`Write an equation of the hyperbola with vertices $${p(a)}$ and foci $${p(c)}$.`, a: eqn(up ? `y^2/${a * a} - x^2/${b * b} = 1` : `x^2/${a * a} - y^2/${b * b} = 1`), h: ['The vertices give $a$ and the foci give $c$.', t`$b^2 = ${c * c} - ${a * a}$.`], s: [[t`b^2 = c^2 - a^2 = ${b * b}`, 'From $c^2 = a^2 + b^2$.'], [hyp(a * a, b * b, !!up), t`The vertices lie on the ${up ? 'vertical' : 'horizontal'} axis, so $${up ? 'y' : 'x'}^2$ is positive.`]], check: () => { const u = 0.8, x = a * Math.cosh(u), y = b * Math.sinh(u); return Math.abs(Math.hypot(x + c, y) - Math.hypot(x - c, y) - 2 * a) < 1e-9; } };
});
const CONICS: [string, number, string][] = [
  ['x^2 + y^2 - 6x = 7', 0, t`Equal coefficients for both squares. It is $(x - 3)^2 + y^2 = 16$.`], ['4x^2 + 9y^2 = 36', 1, 'Both squares are positive with different coefficients.'], ['x^2 - 4y^2 = 4', 2, 'The squares have opposite signs.'], ['y^2 - 8x + 4 = 0', 3, 'Only one variable is squared.'],
  ['3x^2 + 3y^2 = 12', 0, t`Divide by 3: $x^2 + y^2 = 4$.`], ['9y^2 - x^2 = 9', 2, 'The squares have opposite signs.'], ['x^2 + 2x + 5y = 1', 3, 'Only $x$ is squared.'], ['5x^2 + y^2 - 4y = 0', 1, t`It is $5x^2 + (y - 2)^2 = 4$: different positive coefficients.`],
];
const KINDS = ['Circle', 'Ellipse, not a circle', 'Hyperbola', 'Parabola'];
const classify = bank('classify', CONICS.map(([e, k, why]) => ({ q: t`Which curve is $${e}$?`, a: pick(KINDS[k]!, ...KINDS.filter((_, i) => i !== k)), h: ['Look only at the squared terms.', 'Compare their signs and sizes.'], s: [[e, why]] })));
const hypIdea = one('features', {
  q: t`Why does the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ never meet the lines $y = \pm\frac{b}{a}x$?`, a: pick(t`On the lines, $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 0$, and that is never 1`, 'Because no curve ever meets its asymptotes', t`Because the lines pass through the foci`, t`Because $|x| < a$ on both lines`), h: ['Put the line into the equation.', t`$\frac{y^2}{b^2} = \frac{x^2}{a^2}$ on both lines.`], s: [[t`\frac{x^2}{a^2} - \frac{1}{b^2} \cdot \frac{b^2x^2}{a^2} = 0 \ne 1`, 'So no point can lie on both. For other curves, meeting an asymptote is possible.']],
});

export const exercises: Record<string, ExerciseSet> = {
  systems: { families: { linear, circle, curveLine, count, mixture }, tiers: [
    [linear(1, 1, 1, -1, 3, 2), linear(2, 1, 1, 3, 1, 4), count(1, 2, 3, 2, 1), curveLine(1, 2)],
    [linear(3, -2, 2, 5, -1, 2), circle(0), mixture(5, 3, 40, 12), curveLine(-2, 3), count(2, -3, 4, -2, 0), circle(2)],
    [linear(-4, 3, 5, 2, 2, -3), threePoints, elimIdea]] },
  gaussian: { families: { step: rowStep, three, back, entry, parameter }, tiers: [
    [rowStep([1, 2, 5], [3, 1, 5]), entry(5, 0), back(1, 2, 3, 1, -1, 2), entry(4, 1)],
    [rowStep([2, -1, 3], [-4, 5, 1]), three([1, 2, -1], 1, 2, 1, 2), parameter(2, 3, 4), back(-2, 1, 4, 3, 2, -1), three([3, -1, 2], -1, 1, 2, 3), entry(-3, 2)],
    [three([-2, 3, 1], 2, -3, -2, 2), parameter(3, -2, 5), freeIdea]] },
  matrices: { families: { product, det2, det3, inverse, cramer, singular }, tiers: [
    [det2([3, 1, 2, 4]), product([1, 2, 0, 1], [3, 0, 1, 2]), det2([2, -3, 5, 1]), inverse([2, 1, 1, 1])],
    [product([2, -1, 3, 1], [1, 4, -2, 0]), inverse([3, 1, 2, 2]), cramer([2, 3, 1, -1], 4, 1), det3([1, 2, 0, 3, -1, 2, 1, 0, 1]), singular(2, 3, 2), cramer([5, -2, 3, 4], -1, 2)],
    [det3([2, -1, 3, 0, 2, -2, 1, 3, 1]), singular(-3, 2, 4), detIdea]] },
  'partial-fractions': { families: { linear: pfLinear, repeated: pfRepeated, quadratic: pfQuadratic, setup }, tiers: [
    [setup(0), pfLinear(1, -2, 2, 3), pfLinear(3, -1, 1, 2), setup(1)],
    [pfLinear(-2, 4, 3, -1), pfRepeated(1, 2, 5), setup(2), pfQuadratic(1, 1, 2, 1, 3), pfRepeated(-3, 4, -2), setup(3)],
    [pfQuadratic(-2, 3, 1, 2, -1), pfLinear(-4, 5, -2, 5), telescoping]] },
  parabolas: { families: { focus, directrix, equation: parEq, standard: parStd, dish }, tiers: [
    [focus(2, 0, 0, 0), directrix(3, 0, 0), focus(1, 0, 0, 1), parEq(1, 0, 0)],
    [focus(-2, 1, 3, 0), parEq(2, 3, -1), directrix(-1, 2, 4), parStd(1, 3, 2), dish(3, 6), focus(3, -2, 1, 1)],
    [parStd(-2, -1, 4), parEq(-3, -2, 1), parProof]] },
  ellipses: { families: { foci: ellFoci, axis: ellAxis, equation: ellEq, complete: ellComplete, eccentricity: eccentric }, tiers: [
    [ellAxis(5, 3, 0), ellFoci(0, 0), ellAxis(7, 4, 1), eccentric(0)],
    [ellFoci(2, 1), ellEq(1, 0), eccentric(4), ellComplete(2, 1, -2, 2), ellEq(4, 1), ellFoci(5, 0)],
    [ellComplete(3, -2, 1, 1), ellEq(6, 1), ellIdea]] },
  hyperbolas: { families: { foci: hypFoci, fociRoot: hypFociRoot, asymptote, equation: hypEq, classify }, tiers: [
    [hypFoci(0, 0), asymptote(3, 2, 0), classify(0), classify(2)],
    [asymptote(5, 4, 1), hypEq(1, 0), hypFociRoot(2, 4), classify(7), hypFoci(2, 1), hypEq(4, 1)],
    [hypEq(6, 0), hypFociRoot(6, 3), hypIdea]] },
};
