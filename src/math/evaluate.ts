import { some, type Node } from './ast';
import * as R from './rational';

export type Env = Readonly<Record<string, number>>;

/** Exact value of an expression built only from fractions, or null. */
export function exact(node: Node): R.Rat | null {
  switch (node.k) {
    case 'num': return node.v;
    case 'neg': {
      const a = exact(node.a);
      return a && R.neg(a);
    }
    case 'bin': {
      const a = exact(node.a);
      const b = a && exact(node.b);
      if (!a || !b) return null;
      switch (node.op) {
        case '+': return R.add(a, b);
        case '-': return R.sub(a, b);
        case '*': return R.mul(a, b);
        case '/': return R.isZero(b) ? null : R.div(a, b);
        case '^':
          if (!R.isInt(b) || b.n > 512n || b.n < -512n || (R.isZero(a) && b.n <= 0n)) return null;
          return R.pow(a, Number(b.n));
      }
    }
  }
  return null;
}

/**
 * Largest term met while adding and subtracting since the last reset. Rounding
 * error grows with it, so the grader uses it to set a fair tolerance.
 */
export const rounding = { peak: 0 };
const track = (a: number, b: number, sum: number) => {
  const m = Math.max(Math.abs(a), Math.abs(b));
  if (m > rounding.peak) rounding.peak = m;
  return sum;
};

const finite = (x: number) => (Number.isFinite(x) ? x : NaN);

function power(base: number, exponent: number, e: R.Rat | null): number {
  if (base === 0) return exponent > 0 ? 0 : NaN;
  // Odd roots of negative numbers are real: (-8)^(1/3) = -2.
  if (base < 0 && e && !R.isInt(e)) return e.d % 2n === 0n ? NaN : (e.n % 2n === 0n ? 1 : -1) * Math.pow(-base, exponent);
  return finite(Math.pow(base, exponent));
}

const FUNCTIONS: Record<string, (x: number) => number> = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan,
  sec: (x) => 1 / Math.cos(x), csc: (x) => 1 / Math.sin(x), cot: (x) => Math.cos(x) / Math.sin(x),
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, arcsinh: Math.asinh, arccosh: Math.acosh, arctanh: (x) => (Math.abs(x) < 1 ? Math.atanh(x) : NaN),
  ln: (x) => (x > 0 ? Math.log(x) : NaN), exp: Math.exp, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
};

const GAUSS = [[0, 128 / 225], [0.5384693101056831, 0.47862867049936647], [0.9061798459386640, 0.23692688505618908]] as const;
const PANELS = 48;

export function integrate(f: (x: number) => number, a: number, b: number): number {
  const half = (b - a) / PANELS / 2;
  let total = 0;
  for (let i = 0; i < PANELS; i++) {
    const mid = a + (2 * i + 1) * half;
    for (const [x, w] of GAUSS) total += w * (x === 0 ? f(mid) : f(mid - half * x) + f(mid + half * x));
  }
  return total * half;
}

/** Turns an expression into a real function. Undefined values are NaN; ∞ appears only where it was typed. */
export function compile(node: Node): (env: Env) => number {
  switch (node.k) {
    case 'num': {
      const v = R.toNumber(node.v);
      return () => v;
    }
    case 'const': {
      const v = { pi: Math.PI, e: Math.E, i: NaN, inf: Infinity }[node.name];
      return () => v;
    }
    case 'var': {
      const { name } = node;
      return (env) => env[name] ?? NaN;
    }
    case 'neg': {
      const a = compile(node.a);
      return (env) => -a(env);
    }
    case 'bin': {
      const a = compile(node.a);
      const b = compile(node.b);
      switch (node.op) {
        case '+': return (env) => { const x = a(env), y = b(env); return track(x, y, x + y); };
        case '-': return (env) => { const x = a(env), y = b(env); return track(x, y, x - y); };
        case '*': return (env) => a(env) * b(env);
        case '/': return (env) => { const y = b(env); return y === 0 ? NaN : a(env) / y; };
        case '^': {
          const e = exact(node.b);
          return (env) => power(a(env), b(env), e);
        }
      }
    }
    case 'fn': {
      const args = node.args.map(compile);
      const first = args[0]!;
      if (node.name === 'log') {
        const base = args[1]!;
        return (env) => { const x = first(env), b = base(env); return x > 0 && b > 0 && b !== 1 ? Math.log(x) / Math.log(b) : NaN; };
      }
      if (node.name === 'int') {
        const bound = node.args[1]!;
        const v = bound.k === 'var' ? bound.name : '';
        return (env) => integrate((x) => first({ ...env, [v]: x }), args[2]!(env), args[3]!(env));
      }
      if (node.name === 'lim') return () => NaN;
      const f = FUNCTIONS[node.name]!;
      return (env) => finite(f(first(env)));
    }
  }
}

export const evaluate = (node: Node, env: Env = {}): number => compile(node)(env);

// ----------------------------------------------------------------- complex

export type Complex = readonly [re: number, im: number];
export const usesI = (node: Node) => some(node, (n) => n.k === 'const' && n.name === 'i');
const UNDEFINED: Complex = [NaN, NaN];
const cmul = (a: Complex, b: Complex): Complex => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
function cdiv(a: Complex, b: Complex): Complex {
  const m = b[0] ** 2 + b[1] ** 2;
  return m === 0 ? UNDEFINED : [(a[0] * b[0] + a[1] * b[1]) / m, (a[1] * b[0] - a[0] * b[1]) / m];
}

/** Principal values. Real subexpressions keep their real meaning, so √-4 = 2i but the cube root of -8 is -2. */
export function evaluateComplex(node: Node, env: Env = {}): Complex {
  if (!usesI(node)) {
    const real = evaluate(node, env);
    if (!Number.isNaN(real)) return [real, 0];
  }
  switch (node.k) {
    case 'const': return node.name === 'i' ? [0, 1] : UNDEFINED;
    case 'neg': {
      const a = evaluateComplex(node.a, env);
      return [-a[0], -a[1]];
    }
    case 'bin': {
      const a = evaluateComplex(node.a, env);
      const b = evaluateComplex(node.b, env);
      switch (node.op) {
        case '+': return [a[0] + b[0], a[1] + b[1]];
        case '-': return [a[0] - b[0], a[1] - b[1]];
        case '*': return cmul(a, b);
        case '/': return cdiv(a, b);
        case '^': {
          const e = exact(node.b);
          if (e && R.isInt(e) && e.n > -200n && e.n < 200n) {
            let out: Complex = [1, 0];
            for (let k = Math.abs(Number(e.n)); k > 0; k--) out = cmul(out, a);
            return e.n < 0n ? cdiv([1, 0], out) : out;
          }
          return cexp(cmul(b, [Math.log(Math.hypot(a[0], a[1])), Math.atan2(a[1], a[0])]));
        }
      }
    }
    case 'fn': {
      const a = evaluateComplex(node.args[0]!, env);
      if (node.name === 'exp') return cexp(a);
      if (node.name === 'abs') return [Math.hypot(a[0], a[1]), 0];
      if (node.name === 'sqrt') {
        const r = Math.sqrt(Math.hypot(a[0], a[1]));
        const t = Math.atan2(a[1], a[0]) / 2;
        return a[1] === 0 && a[0] < 0 ? [0, r] : [r * Math.cos(t), r * Math.sin(t)];
      }
    }
  }
  return UNDEFINED;
}
const cexp = (z: Complex): Complex => [Math.exp(z[0]) * Math.cos(z[1]), Math.exp(z[0]) * Math.sin(z[1])];
