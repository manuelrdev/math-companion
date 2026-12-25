/** Exact fractions. Always reduced, with a positive denominator. */
export interface Rat { readonly n: bigint; readonly d: bigint }

const abs = (a: bigint) => (a < 0n ? -a : a);
export function gcd(a: bigint, b: bigint): bigint {
  a = abs(a);
  b = abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

export function rat(n: bigint | number, d: bigint | number = 1n): Rat {
  let a = BigInt(n);
  let b = BigInt(d);
  if (b === 0n) throw new RangeError('Division by zero');
  if (b < 0n) [a, b] = [-a, -b];
  const g = gcd(a, b) || 1n;
  return { n: a / g, d: b / g };
}

export const ZERO = rat(0);
export const ONE = rat(1);
export const add = (a: Rat, b: Rat) => rat(a.n * b.d + b.n * a.d, a.d * b.d);
export const neg = (a: Rat): Rat => ({ n: -a.n, d: a.d });
export const sub = (a: Rat, b: Rat) => add(a, neg(b));
export const mul = (a: Rat, b: Rat) => rat(a.n * b.n, a.d * b.d);
export const div = (a: Rat, b: Rat) => rat(a.n * b.d, a.d * b.n);
export const isZero = (a: Rat) => a.n === 0n;
export const isOne = (a: Rat) => a.n === 1n && a.d === 1n;
export const isInt = (a: Rat) => a.d === 1n;
export const eq = (a: Rat, b: Rat) => a.n === b.n && a.d === b.d;

export function pow(a: Rat, k: number): Rat {
  return k >= 0 ? rat(a.n ** BigInt(k), a.d ** BigInt(k)) : rat(a.d ** BigInt(-k), a.n ** BigInt(-k));
}

export function toNumber(a: Rat): number {
  const direct = Number(a.n) / Number(a.d);
  if (Number.isFinite(direct)) return direct;
  // Both parts overflow a double: shift them down together first.
  const shift = BigInt(Math.max(0, Math.min(abs(a.n).toString(2).length, a.d.toString(2).length) - 64));
  return Number(a.n >> shift) / Number(a.d >> shift);
}
