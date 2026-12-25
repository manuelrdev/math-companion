import { bin, neg as negNode, num, ratNode, variable, type Node } from './ast';
import { exact } from './evaluate';
import { toText } from './print';
import * as R from './rational';

/**
 * Polynomials over the rationals in any number of generators. A generator is a
 * variable or any non-polynomial piece such as sin(x), named by its text.
 */
export type Poly = ReadonlyMap<string, { c: R.Rat; m: Monomial }>;
type Monomial = ReadonlyMap<string, number>;
/** Remembers what each generator stands for, to turn a polynomial back into an expression. */
export type Generators = Map<string, Node>;

const monomialKey = (m: Monomial) => [...m].sort(([a], [b]) => (a < b ? -1 : 1)).map(([g, k]) => `${g}^${k}`).join('·');
const degree = (m: Monomial) => [...m.values()].reduce((a, b) => a + b, 0);

function collect(terms: Iterable<{ c: R.Rat; m: Monomial }>): Poly {
  const out = new Map<string, { c: R.Rat; m: Monomial }>();
  for (const { c, m } of terms) {
    const key = monomialKey(m);
    const sum = R.add(out.get(key)?.c ?? R.ZERO, c);
    if (R.isZero(sum)) out.delete(key);
    else out.set(key, { c: sum, m });
  }
  return out;
}
const constant = (c: R.Rat): Poly => collect([{ c, m: new Map() }]);
const addPoly = (a: Poly, b: Poly) => collect([...a.values(), ...b.values()]);
const scale = (a: Poly, c: R.Rat) => collect([...a.values()].map((t) => ({ c: R.mul(t.c, c), m: t.m })));
function mulPoly(a: Poly, b: Poly): Poly {
  const terms = [];
  for (const s of a.values()) for (const t of b.values()) {
    const m = new Map(s.m);
    for (const [g, k] of t.m) m.set(g, (m.get(g) ?? 0) + k);
    terms.push({ c: R.mul(s.c, t.c), m });
  }
  return collect(terms);
}

const MAX_POWER = 24;

export function toPoly(node: Node, gens: Generators = new Map()): Poly {
  const value = exact(node);
  if (value) return constant(value);
  if (node.k === 'neg') return scale(toPoly(node.a, gens), rat(-1));
  if (node.k === 'bin') {
    if (node.op === '+') return addPoly(toPoly(node.a, gens), toPoly(node.b, gens));
    if (node.op === '-') return addPoly(toPoly(node.a, gens), scale(toPoly(node.b, gens), rat(-1)));
    if (node.op === '*') return mulPoly(toPoly(node.a, gens), toPoly(node.b, gens));
    const b = exact(node.b);
    if (node.op === '/' && b && !R.isZero(b)) return scale(toPoly(node.a, gens), R.div(R.ONE, b));
    if (node.op === '^' && b && R.isInt(b) && b.n >= 0n && b.n <= MAX_POWER) {
      let out = constant(R.ONE);
      const base = toPoly(node.a, gens);
      for (let k = 0; k < Number(b.n); k++) out = mulPoly(out, base);
      return out;
    }
  }
  const name = toText(node);
  gens.set(name, node);
  return collect([{ c: R.ONE, m: new Map([[name, 1]]) }]);
}
const rat = R.rat;

export const generatorsOf = (p: Poly) => [...new Set([...p.values()].flatMap((t) => [...t.m.keys()]))].sort();
export const isConstant = (p: Poly) => generatorsOf(p).length === 0;

/** Terms from highest total degree down, as an expression. */
export function fromPoly(p: Poly, gens: Generators = new Map()): Node {
  const terms = [...p.values()].sort((a, b) => degree(b.m) - degree(a.m) || (monomialKey(a.m) < monomialKey(b.m) ? -1 : 1));
  let out: Node | null = null;
  for (const { c, m } of terms) {
    const negative = c.n < 0n;
    const size = negative ? R.neg(c) : c;
    let node: Node | null = R.isOne(size) && m.size > 0 ? null : ratNode(size);
    for (const [g, k] of [...m].sort(([a], [b]) => (a < b ? -1 : 1))) {
      const base = gens.get(g) ?? variable(g);
      const factor = k === 1 ? base : bin('^', base, num(k));
      node = node ? bin('*', node, factor) : factor;
    }
    out = out ? bin(negative ? '-' : '+', out, node!) : negative ? negNode(node!) : node!;
  }
  return out ?? num(0);
}

// -------------------------------------------------------------- univariate
// Coefficients from the constant term up, with no trailing zeros.

export type Uni = readonly R.Rat[];
const trim = (a: R.Rat[]): Uni => {
  while (a.length && R.isZero(a[a.length - 1]!)) a.pop();
  return a;
};
const at = (a: Uni, x: R.Rat) => a.reduceRight((sum, c) => R.add(R.mul(sum, x), c), R.ZERO);

/** Replaces every generator except `main` with a number. */
function specialize(p: Poly, main: string, values: ReadonlyMap<string, R.Rat>): Uni {
  const out: R.Rat[] = [];
  for (const { c, m } of p.values()) {
    let v = c;
    for (const [g, k] of m) if (g !== main) v = R.mul(v, R.pow(values.get(g)!, k));
    const k = m.get(main) ?? 0;
    while (out.length <= k) out.push(R.ZERO);
    out[k] = R.add(out[k]!, v);
  }
  return trim(out);
}

function divmod(a: Uni, b: Uni): [Uni, Uni] {
  const r = [...a];
  const q: R.Rat[] = Array.from({ length: Math.max(0, a.length - b.length + 1) }, () => R.ZERO);
  for (let i = q.length - 1; i >= 0; i--) {
    const c = R.div(r[i + b.length - 1]!, b[b.length - 1]!);
    q[i] = c;
    b.forEach((x, j) => { r[i + j] = R.sub(r[i + j]!, R.mul(c, x)); });
  }
  return [trim(q), trim(r)];
}
function uniGcd(a: Uni, b: Uni): Uni {
  while (b.length) [a, b] = [b, divmod(a, b)[1]];
  return a.map((c) => R.div(c, a[a.length - 1]!));
}

function primitive(a: Uni): bigint[] {
  const lcm = a.reduce((l, c) => (l * c.d) / R.gcd(l, c.d), 1n);
  const ints = a.map((c) => (c.n * lcm) / c.d);
  const g = ints.reduce((x, c) => R.gcd(x, c), 0n);
  return ints.map((c) => c / g);
}

const MAX_DIVISOR_SEARCH = 2_000_000n;
function divisors(n: bigint): bigint[] | null {
  n = n < 0n ? -n : n;
  if (n > MAX_DIVISOR_SEARCH * MAX_DIVISOR_SEARCH) return null;
  const out: bigint[] = [];
  for (let i = 1n; i * i <= n; i++) {
    if (i > MAX_DIVISOR_SEARCH) return null;
    if (n % i === 0n) out.push(i, ...(i * i === n ? [] : [n / i]));
  }
  return out;
}

const MAX_CANDIDATES = 60_000;

/**
 * Kronecker's method: a factor of degree d is fixed by its values at d+1
 * points, and each value divides the polynomial's value there. If the search
 * would be too large we answer "irreducible", which favours the student.
 */
function reducible(a: Uni): boolean {
  const n = a.length - 1;
  if (n < 2) return false;
  if (R.isZero(a[0]!)) return true;
  const f: Uni = primitive(a).map((c) => R.rat(c));
  const points: { x: R.Rat; divs: bigint[] }[] = [];
  for (let k = 0; k <= 12; k++) {
    for (const x of k ? [k, -k] : [0]) {
      const v = at(f, R.rat(x));
      if (R.isZero(v)) return true;
      const divs = divisors(v.n);
      if (divs) points.push({ x: R.rat(x), divs });
    }
  }
  points.sort((p, q) => p.divs.length - q.divs.length);
  for (let d = 1; d <= n / 2; d++) {
    const used = points.slice(0, d + 1);
    if (used.length <= d) return false;
    const count = used.reduce((c, p, i) => c * p.divs.length * (i ? 2 : 1), 1);
    if (count > MAX_CANDIDATES) return false;
    const signed = used.map((p, i) => (i ? p.divs.flatMap((v) => [v, -v]) : p.divs));
    const basis = used.map((p, i) => lagrange(used.map((q) => q.x), i, p.x));
    const pick = (i: number, sum: Uni): boolean => {
      if (i > d) return sum.length === d + 1 && divmod(f, sum)[1].length === 0;
      return signed[i]!.some((v) => pick(i + 1, trim(basis[i]!.map((c, j) => R.add(R.mul(c, R.rat(v)), sum[j] ?? R.ZERO)))));
    };
    if (pick(0, [])) return true;
  }
  return false;
}
function lagrange(xs: R.Rat[], i: number, xi: R.Rat): Uni {
  let out: R.Rat[] = [R.ONE];
  xs.forEach((x, j) => {
    if (j === i) return;
    const s = R.div(R.ONE, R.sub(xi, x));
    const next = Array.from({ length: out.length + 1 }, () => R.ZERO);
    out.forEach((c, k) => {
      next[k + 1] = R.add(next[k + 1]!, R.mul(c, s));
      next[k] = R.sub(next[k]!, R.mul(R.mul(c, s), x));
    });
    out = next;
  });
  return out;
}

// ------------------------------------------------------------ multivariate

/** Fixed, unremarkable numbers to stand in for the other variables. */
const TRIALS = [[7, 11, 13, 17], [5, -9, 19, 3], [23, 4, -7, 31], [-15, 29, 8, 6], [37, -41, 21, 10]];
const valuesFor = (gens: string[], trial: number[]) => new Map(gens.map((g, i) => [g, R.rat(trial[i % trial.length]! + 40 * Math.floor(i / trial.length))]));

/** Greatest whole number dividing every coefficient; 1 if any is a fraction. */
export function contentOf(p: Poly): bigint {
  const cs = [...p.values()].map((t) => t.c);
  return cs.every(R.isInt) ? cs.reduce((g, c) => R.gcd(g, c.n), 0n) : 1n;
}

/** Can this be written as a product of two non-constant polynomials with rational coefficients? */
export function canFactor(p: Poly): boolean {
  const gens = generatorsOf(p);
  if (gens.length === 0) return false;
  if (p.size === 1) return degree([...p.values()][0]!.m) > 1;
  if (gens.length === 1) return reducible(specialize(p, gens[0]!, new Map()));
  // A factor using only some of the variables, as in y(x + 1).
  const values = valuesFor(gens, TRIALS[0]!);
  for (let mask = 1; mask < 2 ** (gens.length - 1); mask++) {
    const part = new Set(gens.filter((_, i) => mask & (1 << i)));
    const fix = (keep: boolean) => collect([...p.values()].map(({ c, m }) => ({
      c: [...m].reduce((v, [g, k]) => (part.has(g) === keep ? v : R.mul(v, R.pow(values.get(g)!, k))), c),
      m: new Map([...m].filter(([g]) => part.has(g) === keep)),
    })));
    const whole = [...p.values()].reduce((s, { c, m }) => R.add(s, [...m].reduce((v, [g, k]) => R.mul(v, R.pow(values.get(g)!, k)), c)), R.ZERO);
    if (!R.isZero(whole) && samePoly(scale(p, whole), mulPoly(fix(true), fix(false)))) return true;
  }
  // Otherwise every factor shares a variable. One irreducible specialization rules that out.
  return gens.every((g) => TRIALS.every((trial) => reducible(specialize(p, g, valuesFor(gens, trial)))));
}

export function samePoly(a: Poly, b: Poly): boolean {
  return a.size === b.size && [...a].every(([key, t]) => { const u = b.get(key); return u !== undefined && R.eq(t.c, u.c); });
}

export function shareFactor(a: Poly, b: Poly): boolean {
  const inB = new Set(generatorsOf(b));
  const gens = [...new Set([...generatorsOf(a), ...inB])].sort();
  return generatorsOf(a).some((g) => inB.has(g)
    && TRIALS.slice(0, 3).every((t) => uniGcd(specialize(a, g, valuesFor(gens, t)), specialize(b, g, valuesFor(gens, t))).length > 1));
}

/** Collects like terms and cancels common factors in one variable. */
export function simplify(node: Node): Node {
  const inner: Node = node.k === 'fn' ? { ...node, args: node.args.map(simplify) }
    : node.k === 'neg' ? { ...node, a: simplify(node.a) }
    : node.k === 'bin' ? { ...node, a: simplify(node.a), b: simplify(node.b) } : node;
  const gens: Generators = new Map();
  if (inner.k === 'bin' && inner.op === '/' && !exact(inner.b)) {
    const top = toPoly(inner.a, gens);
    const bottom = toPoly(inner.b, gens);
    const names = [...new Set([...generatorsOf(top), ...generatorsOf(bottom)])];
    if (top.size === 0) return num(0);
    if (names.length === 1 && !samePoly(bottom, constant(R.ZERO))) {
      const g = names[0]!;
      const [a, b] = [specialize(top, g, new Map()), specialize(bottom, g, new Map())];
      const common = uniGcd(a, b);
      const lead = divmod(b, common)[0].at(-1)!;
      const back = (u: Uni) => fromPoly(collect(u.map((c, k) => ({ c: R.div(c, lead), m: new Map(k ? [[g, k]] : []) }))), gens);
      const reduced = divmod(b, common)[0];
      return reduced.length === 1 ? back(divmod(a, common)[0]) : bin('/', back(divmod(a, common)[0]), back(reduced));
    }
    return inner;
  }
  if (inner.k === 'bin' && inner.op === '^') {
    const e = exact(inner.b);
    if (!e || !R.isInt(e) || e.n < 0n) return inner;
  }
  return fromPoly(toPoly(inner, gens), gens);
}
