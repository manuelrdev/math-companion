import { isInt, neg as negRat, rat, type Rat } from './rational';

export type BinaryOp = '+' | '-' | '*' | '/' | '^';
export type FnName =
  | 'sin' | 'cos' | 'tan' | 'sec' | 'csc' | 'cot' | 'arcsin' | 'arccos' | 'arctan'
  | 'sinh' | 'cosh' | 'tanh' | 'arcsinh' | 'arccosh' | 'arctanh'
  | 'ln' | 'log' | 'exp' | 'sqrt' | 'cbrt' | 'abs' | 'int' | 'lim';

export type Node =
  /** `text` keeps a decimal as the student typed it. */
  | { k: 'num'; v: Rat; text?: string }
  | { k: 'const'; name: 'pi' | 'e' | 'i' | 'inf' }
  | { k: 'var'; name: string }
  | { k: 'neg'; a: Node }
  | { k: 'bin'; op: BinaryOp; a: Node; b: Node }
  /** log: [argument, base]. int: [body, variable, from, to]. lim: [body, variable, target]. */
  | { k: 'fn'; name: FnName; args: Node[] };

export const num = (n: bigint | number, d: bigint | number = 1): Node => ({ k: 'num', v: rat(n, d) });
export const variable = (name: string): Node => ({ k: 'var', name });
export const neg = (a: Node): Node => ({ k: 'neg', a });
export const bin = (op: BinaryOp, a: Node, b: Node): Node => ({ k: 'bin', op, a, b });
export const fn = (name: FnName, ...args: Node[]): Node => ({ k: 'fn', name, args });

/** A literal for any fraction, written the way a person would write it. */
export function ratNode(v: Rat): Node {
  if (v.n < 0n) return neg(ratNode(negRat(v)));
  return isInt(v) ? { k: 'num', v } : bin('/', num(v.n), num(v.d));
}

export function children(node: Node): Node[] {
  switch (node.k) {
    case 'neg': return [node.a];
    case 'bin': return [node.a, node.b];
    case 'fn': return node.args;
    default: return [];
  }
}

export function some(node: Node, test: (n: Node) => boolean): boolean {
  return test(node) || children(node).some((c) => some(c, test));
}

export function freeVariables(node: Node, out = new Set<string>()): Set<string> {
  if (node.k === 'var') out.add(node.name);
  else if (node.k === 'fn' && (node.name === 'int' || node.name === 'lim')) {
    const [body, bound, ...rest] = node.args;
    const inner = freeVariables(body!);
    if (bound!.k === 'var') inner.delete(bound!.name);
    inner.forEach((v) => out.add(v));
    rest.forEach((r) => freeVariables(r, out));
  } else children(node).forEach((c) => freeVariables(c, out));
  return out;
}
