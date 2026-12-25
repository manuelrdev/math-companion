import { children, freeVariables, some, type Node } from './ast';
import { exact } from './evaluate';
import { canFactor, contentOf, shareFactor, toPoly } from './polynomial';
import { toText } from './print';
import * as R from './rational';

interface Factor { base: Node; power: number; below: boolean }

/** Flattens products, quotients, signs and whole-number powers into factors. */
function factorsOf(node: Node, power = 1, below = false, out: Factor[] = []): Factor[] {
  if (node.k === 'neg') return factorsOf(node.a, power, below, out);
  if (node.k === 'bin' && (node.op === '*' || node.op === '/')) {
    factorsOf(node.a, power, below, out);
    return factorsOf(node.b, power, node.op === '/' ? !below : below, out);
  }
  if (node.k === 'bin' && node.op === '^') {
    const e = exact(node.b);
    if (e && R.isInt(e) && e.n !== 0n && !exact(node.a)) return factorsOf(node.a, power * Math.abs(Number(e.n)), e.n < 0n ? !below : below, out);
  }
  out.push({ base: node, power, below });
  return out;
}

function termsOf(node: Node, out: Node[] = []): Node[] {
  if (node.k === 'neg') return termsOf(node.a, out);
  if (node.k === 'bin' && (node.op === '+' || node.op === '-')) {
    termsOf(node.a, out);
    return termsOf(node.b, out);
  }
  out.push(node);
  return out;
}
const isSum = (n: Node): boolean => (n.k === 'neg' ? isSum(n.a) : n.k === 'bin' && (n.op === '+' || n.op === '-'));
const strip = (n: Node): Node => (n.k === 'neg' ? strip(n.a) : n);

/** Each check returns null when the form is right, or advice for the student. */

export function factoredProblem(node: Node): string | null {
  for (const { base } of factorsOf(node)) {
    if (freeVariables(base).size === 0) continue;
    const p = toPoly(base);
    if (p.size > 1 && contentOf(p) > 1n) return `The factor ${toText(base)} still has a common number you can pull out.`;
    if (canFactor(p)) {
      return isSum(node) ? 'This has the right value but is not written as a product. Factor it.'
        : `The factor ${toText(base)} can be factored further.`;
    }
  }
  return null;
}

export function expandedProblem(node: Node): string | null {
  const seen = new Set<string>();
  for (const term of termsOf(node)) {
    const p = toPoly(term);
    const inside = factorsOf(term).some((f) => isSum(strip(f.base)) && freeVariables(f.base).size > 0);
    if (p.size > 1 || inside) return `Multiply out ${toText(term)}.`;
    const key = [...p.keys()][0] ?? '';
    if (seen.has(key)) return 'Combine the like terms.';
    seen.add(key);
  }
  return null;
}

export function simplifiedProblem(node: Node): string | null {
  const whole = exact(node);
  if (whole) {
    const plain = strip(node);
    // "-1/2" parses as (-1)/2, so the sign may sit on the top.
    const top = plain.k === 'bin' && plain.op === '/' ? strip(plain.a) : null;
    const literal = plain.k === 'num' ? [plain.v.n, 1n] as const
      : plain.k === 'bin' && top?.k === 'num' && plain.b.k === 'num' ? [top.v.n, plain.b.v.n] as const : null;
    if (!literal) return `Work out ${toText(node)}.`;
    return literal[1] !== 1n && (R.gcd(literal[0], literal[1]) > 1n) ? `Reduce ${toText(node)} to lowest terms.`
      : plain.k === 'bin' && literal[1] === 1n ? `Work out ${toText(node)}.` : null;
  }
  if (isSum(node)) {
    const terms = termsOf(node);
    const seen = new Set<string>();
    for (const t of terms) {
      const p = toPoly(t);
      if (p.size !== 1) continue;
      const key = [...p.keys()][0]!;
      if (seen.has(key)) return 'Combine the like terms.';
      seen.add(key);
    }
    return first(terms.map(simplifiedProblem));
  }
  const factors = factorsOf(node);
  const numbers = (below: boolean) => factors.filter((f) => f.below === below && exact(f.base));
  const [top, bottom] = [numbers(false), numbers(true)];
  if (top.length > 1 || bottom.length > 1) return `Multiply the numbers together in ${toText(node)}.`;
  const [a, b] = [top[0] && exact(top[0].base)!, bottom[0] && exact(bottom[0].base)!];
  if (b && (R.isOne(b) || (a && R.isInt(a) && R.isInt(b) && R.gcd(a.n, b.n) > 1n))) return `Reduce the fraction in ${toText(node)}.`;
  const rest = factors.filter((f) => !exact(f.base));
  const names = rest.map((f) => toText(f.base));
  if (new Set(names).size < names.length) return 'Combine the repeated factors into one power, or cancel them.';
  const over = rest.filter((f) => f.below);
  for (const u of rest.filter((f) => !f.below)) for (const v of over) {
    if (shareFactor(toPoly(u.base), toPoly(v.base))) return 'The top and bottom still share a factor you can cancel.';
  }
  const common = (below: boolean) => rest.filter((f) => f.below === below).reduce((g, f) => g * contentOf(toPoly(f.base)), 1n);
  if (R.gcd(common(false), common(true)) > 1n) return 'The top and bottom still share a number you can cancel.';
  // 2x + 4 over 2, or 6 over 2x + 4: a number common to a whole sum.
  for (const [side, n] of [[false, b], [true, a]] as const) {
    if (!n || !R.isInt(n)) continue;
    if (rest.some((f) => f.below === side && isSum(strip(f.base)) && R.gcd(contentOf(toPoly(f.base)), n.n) > 1n)) return 'The top and bottom still share a number you can cancel.';
  }
  return first(rest.map(({ base }) => {
    if (base.k === 'fn' && base.name === 'sqrt') {
      const n = exact(base.args[0]!);
      if (n && hasSquareFactor(n)) return `Simplify ${toText(base)}.`;
    }
    return isSum(base) ? simplifiedProblem(base) : first(children(base).map(simplifiedProblem));
  }));
}
const first = (problems: (string | null)[]) => problems.find((p) => p !== null) ?? null;

function hasSquareFactor({ n, d }: R.Rat): boolean {
  if (d !== 1n) return true;
  if (n <= 1n) return n >= 0n;
  for (let k = 2n; k * k <= n && k < 100_000n; k++) if (n % (k * k) === 0n) return true;
  return false;
}

/** No roots below a fraction bar, and simplified. */
export function rationalizedProblem(node: Node): string | null {
  const root = (n: Node) => some(n, (m) => (m.k === 'fn' && (m.name === 'sqrt' || m.name === 'cbrt')) || (m.k === 'bin' && m.op === '^' && !R.isInt(exact(m.b) ?? R.rat(1n))));
  return some(node, (n) => n.k === 'bin' && n.op === '/' && root(n.b)) ? 'There is still a root in the denominator.' : simplifiedProblem(node);
}

export const usesDecimal = (node: Node) => some(node, (n) => n.k === 'num' && n.text !== undefined);
