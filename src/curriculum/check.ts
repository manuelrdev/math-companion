import type { AnswerSpec } from '../types/curriculum';
import { bin } from '../math/ast';
import { compile, evaluate, integrate } from '../math/evaluate';
import { equivalent, parseIntervals } from '../math/grader';
import { parse } from '../math/parser';

/**
 * Independent ways to recompute an answer. The curriculum tests run these on
 * every problem, so a wrong answer key fails the build. Used only by tests.
 */
export type Check =
  /** The answer equals this expression, usually the one in the question. */
  | readonly ['same', expr: string]
  /** The answer is the limit of expr as v → at ("inf", "-inf" or a value). */
  | readonly ['limit', expr: string, at: string, side?: '+' | '-', v?: string]
  /** The answer is the derivative of expr: as an expression, or at a value. */
  | readonly ['deriv', expr: string, at?: string]
  | readonly ['deriv2', expr: string, at?: string]
  /** The answer differentiates to expr. */
  | readonly ['anti', expr: string]
  | readonly ['integral', expr: string, from: string, to: string]
  /** The solutions are exactly the zeros of expr between lo and hi. */
  | readonly ['zeros', expr: string, lo?: number, hi?: number]
  /** The interval is exactly where the condition holds. */
  | readonly ['where', test: (x: number) => boolean]
  | (() => boolean);

const near = (a: number, b: number, tol = 1e-6) => a === b || Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));

function limitOf(f: (x: number) => number, at: string, side?: '+' | '-'): number | null {
  const x0 = evaluate(parse(at));
  const along = (sign: number): number | null => {
    const xs = Number.isFinite(x0) ? [1e-2, 1e-3, 1e-4].map((h) => x0 + sign * h) : [1e3, 1e4, 1e5].map((x) => Math.sign(x0) * x);
    const [, b, c] = xs.map(f) as [number, number, number];
    const a = f(xs[0]!);
    if ([a, b, c].some(Number.isNaN)) return null;
    if (Math.abs(c) > 50 && Math.abs(c) > 1.8 * Math.abs(b) && Math.abs(b) > 1.8 * Math.abs(a)) return Math.sign(c) * Infinity;
    if (!Number.isFinite(c)) return c;
    return Math.abs(c - b) < 0.02 * Math.max(1, Math.abs(c)) ? c : null;
  };
  if (!Number.isFinite(x0)) return along(1);
  if (side) return along(side === '+' ? 1 : -1);
  const [l, r] = [along(-1), along(1)];
  return l !== null && r !== null && near(l, r, 5e-3) ? (Number.isFinite(l) ? (l + r) / 2 : l) : null;
}

const canonical = (a: AnswerSpec) => ('canonical' in a && typeof a.canonical === 'string' ? a.canonical : a.kind === 'choice' ? a.options[a.correct]! : '');
const slope = (f: (x: number) => number, x: number) => { const h = 1e-5 * Math.max(1, Math.abs(x)); return (f(x + h) - f(x - h)) / (2 * h); };
const curve = (f: (x: number) => number, x: number) => { const h = 1e-3; return (-f(x + 2 * h) + 16 * f(x + h) - 30 * f(x) + 16 * f(x - h) - f(x - 2 * h)) / (12 * h * h); };

/** Null when the check agrees with the answer, otherwise what went wrong. */
export function disagreement(answer: AnswerSpec, check: Check): string | null {
  if (typeof check === 'function') return check() ? null : 'custom check failed';
  const text = canonical(answer);
  const kind = check[0];
  if (kind === 'where') {
    const parts = parseIntervals(text);
    const inside = (x: number) => parts.some((p) => (x > p.lo || (p.loIn && x === p.lo)) && (x < p.hi || (p.hiIn && x === p.hi)));
    const edges = parts.flatMap((p) => [p.lo, p.hi]).filter(Number.isFinite);
    const xs = [...Array.from({ length: 401 }, (_, i) => -40 + i * 0.2 + 0.0137), ...edges.flatMap((e) => [e, e - 1e-4, e + 1e-4])];
    const bad = xs.find((x) => inside(x) !== check[1](x));
    return bad === undefined ? null : `${text} is wrong at x = ${bad}`;
  }
  if (kind === 'zeros') {
    const f = compile(parse(check[1]));
    const at = (x: number) => f({ x });
    const [lo, hi] = [check[2] ?? -60, check[3] ?? 60];
    let listed = answer.kind === 'solution-set' ? answer.canonical.map((c) => evaluate(parse(c))) : [evaluate(parse(text))];
    if (answer.kind === 'solution-set' && answer.period) {
      const T = evaluate(parse(answer.period));
      listed = listed.flatMap((c) => Array.from({ length: 401 }, (_, i) => c + (i - 200) * T)).filter((x) => x >= lo && x <= hi);
    }
    const bad = listed.find((x) => !(Math.abs(at(x)) < 1e-6));
    if (bad !== undefined) return `${bad} is not a zero of ${check[1]}`;
    const n = 24001;
    const xs = Array.from({ length: n }, (_, i) => lo + ((hi - lo) * i) / (n - 1) + 1.3e-5);
    const ys = xs.map(at);
    for (let i = 1; i < n; i++) {
      const [a, b] = [ys[i - 1]!, ys[i]!];
      if (!(a * b < 0) || Math.abs(a) + Math.abs(b) > 100) continue;
      const mid = (xs[i - 1]! + xs[i]!) / 2;
      if (!listed.some((x) => Math.abs(x - mid) < 2 * (hi - lo) / n + 1e-9)) return `misses the zero near ${mid}`;
    }
    return null;
  }
  if (kind === 'limit') {
    const run = compile(parse(check[1]));
    const v = check[4] ?? 'x';
    const got = limitOf((x) => run({ [v]: x }), check[2], check[3]);
    if (/^dne$/i.test(text)) return got === null || !Number.isFinite(got) ? null : `the limit exists: ${got}`;
    const want = evaluate(parse(text));
    return got !== null && near(got, want, 5e-3) ? null : `numeric limit is ${got}, answer is ${text}`;
  }
  if (kind === 'integral') {
    const run = compile(parse(check[1]));
    const got = integrate((x) => run({ x }), evaluate(parse(check[2])), evaluate(parse(check[3])));
    return near(got, evaluate(parse(text)), 1e-5) ? null : `numeric integral is ${got}, answer is ${text}`;
  }
  if (kind === 'same') {
    if (answer.kind === 'number' || answer.kind === 'choice') {
      const got = evaluate(parse(check[1]));
      return near(got, evaluate(parse(text)), answer.kind === 'number' ? answer.tolerance ?? 1e-9 : 1e-9) ? null : `value is ${got}, answer is ${text}`;
    }
    if (answer.kind !== 'expression') return 'same needs an expression or number';
    const [f, g] = [compile(parse(text)), compile(parse(check[1]))];
    if (equivalent(parse(text), parse(check[1]), answer.variables, answer.domain) === 'same') return null;
    // A cancelled factor leaves a hole, so compare only where both are defined.
    let agreed = 0;
    for (let i = 0; i < 200; i++) {
      const env = Object.fromEntries(answer.variables.map((v, k) => {
        const [a, b] = answer.domain?.[v] ?? [-4, 4];
        return [v, a + (b - a) * ((0.6180339 * (i + 1) * (k + 1) + 0.137 * k) % 1)];
      }));
      const [x, y] = [f(env), g(env)];
      if (Number.isNaN(x) || Number.isNaN(y)) continue;
      if (!near(x, y, 1e-7)) return `${text} ≠ ${check[1]} at ${JSON.stringify(env)}: ${x} vs ${y}`;
      agreed++;
    }
    return agreed >= 8 ? null : 'too few points to compare';
  }
  // Derivatives and antiderivatives.
  const run = compile(parse(check[1]));
  const f = (x: number) => run({ x });
  if (kind !== 'anti' && check[2] !== undefined) {
    const x0 = evaluate(parse(check[2]));
    const got = kind === 'deriv' ? slope(f, x0) : curve(f, x0);
    return near(got, evaluate(parse(text)), 1e-4) ? null : `numeric value is ${got}, answer is ${text}`;
  }
  const mine = compile(bin('+', parse(text), parse('0')));
  const g = (x: number) => mine({ x, C: 1.7 });
  let agreed = 0;
  const [lo, hi] = (answer.kind === 'expression' && answer.domain?.x) || [-3, 3];
  for (let i = 0; i < 40; i++) {
    const x = lo + (hi - lo) * ((0.6180339 * (i + 1)) % 1);
    const [a, b] = kind === 'anti' ? [slope(g, x), f(x)] : [g(x), kind === 'deriv' ? slope(f, x) : curve(f, x)];
    if (Number.isNaN(a) || Number.isNaN(b) || Math.abs(a) > 1e6) continue;
    if (!near(a, b, 2e-4)) return `${kind} of ${check[1]} at ${x}: ${a} vs ${b}`;
    agreed++;
  }
  return agreed >= 6 ? null : 'too few points to compare';
}
