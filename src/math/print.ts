import type { Node } from './ast';
import { isInt } from './rational';

const enum P { sum = 1, product = 2, sign = 3, power = 4, atom = 5 }

function level(n: Node): P {
  if (n.k === 'neg') return P.sum;
  if (n.k === 'num') return isInt(n.v) || n.text ? P.atom : P.product;
  if (n.k !== 'bin') return P.atom;
  return n.op === '+' || n.op === '-' ? P.sum : n.op === '^' ? P.power : P.product;
}

/** Plain text that `parse` reads back to the same expression. */
export function toText(n: Node): string {
  const wrap = (c: Node, min: P) => (level(c) < min ? `(${toText(c)})` : toText(c));
  switch (n.k) {
    case 'num': return n.text ?? (isInt(n.v) ? `${n.v.n}` : `${n.v.n}/${n.v.d}`);
    case 'const': case 'var': return n.name;
    case 'neg': return `-${wrap(n.a, P.product)}`;
    case 'fn':
      if (n.name === 'log') return `log_${level(n.args[1]!) === P.atom ? toText(n.args[1]!) : `(${toText(n.args[1]!)})`}(${toText(n.args[0]!)})`;
      return `${n.name}(${n.args.map(toText).join(', ')})`;
    case 'bin':
      switch (n.op) {
        case '+': return `${wrap(n.a, P.sum)} + ${n.b.k === 'neg' ? `(${toText(n.b)})` : wrap(n.b, P.product)}`;
        case '-': return `${wrap(n.a, P.sum)} - ${wrap(n.b, P.product)}`;
        case '*': return `${wrap(n.a, P.product)}*${wrap(n.b, P.power)}`;
        case '/': return `${wrap(n.a, P.product)}/${wrap(n.b, P.power)}`;
        case '^': return `${wrap(n.a, P.atom)}^${wrap(n.b, P.atom)}`;
      }
  }
}

const TEX_NAMES: Record<string, string> = { pi: '\\pi', inf: '\\infty', theta: '\\theta', alpha: '\\alpha', beta: '\\beta', phi: '\\varphi' };

/** LaTeX with stacked fractions, so the preview shows exactly how the input was read. */
export function toTex(n: Node): string {
  const paren = (s: string) => `\\left(${s}\\right)`;
  const wrap = (c: Node, min: P) => (texLevel(c) < min ? paren(toTex(c)) : toTex(c));
  switch (n.k) {
    case 'num': return n.text ?? (isInt(n.v) ? `${n.v.n}` : `\\frac{${n.v.n}}{${n.v.d}}`);
    case 'const': case 'var': return TEX_NAMES[n.name] ?? n.name;
    case 'neg': return `-${wrap(n.a, P.product)}`;
    case 'fn': {
      const [a, b, c, d] = n.args;
      switch (n.name) {
        case 'sqrt': return `\\sqrt{${toTex(a!)}}`;
        case 'cbrt': return `\\sqrt[3]{${toTex(a!)}}`;
        case 'abs': return `\\left|${toTex(a!)}\\right|`;
        case 'exp': return `e^{${toTex(a!)}}`;
        case 'log': return `${b!.k === 'num' && b!.v.n === 10n && isInt(b!.v) ? '\\log' : `\\log_{${toTex(b!)}}`}${paren(toTex(a!))}`;
        case 'int': return `\\int_{${toTex(c!)}}^{${toTex(d!)}} ${wrap(a!, P.product)}\\,d${toTex(b!)}`;
        case 'lim': return `\\lim_{${toTex(b!)} \\to ${toTex(c!)}} ${wrap(a!, P.product)}`;
        case 'arcsinh': case 'arccosh': case 'arctanh': return `\\${n.name.slice(3)}^{-1}${paren(toTex(a!))}`;
        default: return `\\${n.name}${paren(toTex(a!))}`;
      }
    }
    case 'bin':
      switch (n.op) {
        case '+': return `${toTex(n.a)} + ${leadingMinus(n.b) ? paren(toTex(n.b)) : toTex(n.b)}`;
        case '-': return `${toTex(n.a)} - ${wrap(n.b, P.product)}`;
        case '*': {
          // A minus sign in front of a whole product needs no brackets: -5x, not (-5)x.
          const left = leadingMinus(n.a) ? toTex(n.a) : wrap(n.a, P.product);
          const right = wrap(n.b, P.product);
          return `${left}${/^[\d.]/.test(right) || startsWithNumber(n.b) ? ' \\cdot ' : ' '}${right}`;
        }
        case '/': return `\\frac{${toTex(n.a)}}{${toTex(n.b)}}`;
        case '^':
          // sin(x)^2 reads better as sin²(x), and means the same.
          if (n.a.k === 'fn' && /^(sin|cos|tan|sec|csc|cot|sinh|cosh|tanh)$/.test(n.a.name)) return `\\${n.a.name}^{${toTex(n.b)}}${paren(toTex(n.a.args[0]!))}`;
          return `${texLevel(n.a) < P.atom || (n.a.k === 'bin') || (n.a.k === 'fn' && n.a.name === 'exp') ? paren(toTex(n.a)) : toTex(n.a)}^{${toTex(n.b)}}`;
      }
  }
}
const texLevel = (n: Node): P => (n.k === 'bin' && n.op === '/' ? P.power : n.k === 'num' ? P.atom : leadingMinus(n) ? P.sum : level(n));
const leadingMinus = (n: Node): boolean => n.k === 'neg' || (n.k === 'bin' && n.op === '*' && leadingMinus(n.a));
const startsWithNumber = (n: Node): boolean => n.k === 'num' || (n.k === 'bin' && (n.op === '/' ? exactNumber(n) : startsWithNumber(n.a)));
const exactNumber = (n: Node): boolean => n.k === 'num' || (n.k === 'bin' && exactNumber(n.a) && exactNumber(n.b));
