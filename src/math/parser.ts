import { bin, fn, neg, num, variable, type FnName, type Node } from './ast';
import { rat } from './rational';

/** `start` and `end` are offsets into the student's text. */
export class MathSyntaxError extends Error {
  constructor(message: string, readonly start: number, readonly end: number) {
    super(message);
  }
}

interface Token { t: 'num' | 'name' | 'op' | 'end'; s: string; start: number; end: number }

const FUNCTIONS: Record<string, FnName> = {
  sin: 'sin', cos: 'cos', tan: 'tan', sec: 'sec', csc: 'csc', cot: 'cot',
  arcsin: 'arcsin', arccos: 'arccos', arctan: 'arctan', asin: 'arcsin', acos: 'arccos', atan: 'arctan',
  sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', arcsinh: 'arcsinh', arccosh: 'arccosh', arctanh: 'arctanh', asinh: 'arcsinh', acosh: 'arccosh', atanh: 'arctanh', arsinh: 'arcsinh', arcosh: 'arccosh', artanh: 'arctanh',
  ln: 'ln', log: 'log', exp: 'exp', sqrt: 'sqrt', cbrt: 'cbrt', abs: 'abs', int: 'int', lim: 'lim',
};
const INVERSE: Partial<Record<FnName, FnName>> = { sin: 'arcsin', cos: 'arccos', tan: 'arctan', sinh: 'arcsinh', cosh: 'arccosh', tanh: 'arctanh' };
const CONSTANTS: Record<string, 'pi' | 'e' | 'i' | 'inf'> = { pi: 'pi', e: 'e', i: 'i', inf: 'inf', infinity: 'inf' };
const GREEK = ['theta', 'alpha', 'beta', 'phi'];
const NAMES = [...Object.keys(FUNCTIONS), ...Object.keys(CONSTANTS), ...GREEK].sort((a, b) => b.length - a.length);
const SYMBOLS: Record<string, string> = {
  '−': '-', '–': '-', '·': '*', '×': '*', '⋅': '*', '÷': '/', 'π': 'pi', 'θ': 'theta', 'α': 'alpha', 'β': 'beta', 'φ': 'phi',
  '∞': 'inf', '√': 'sqrt', '∫': 'int',
};
const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';

function tokenize(src: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  const push = (t: Token['t'], s: string, length: number) => {
    out.push({ t, s, start: i, end: i + length });
    i += length;
  };
  while (i < src.length) {
    const rest = src.slice(i);
    const c = src[i]!;
    if (/\s/.test(c)) { i++; continue; }
    const number = /^(\d+\.?\d*|\.\d+)/.exec(rest);
    if (number) { push('num', number[0], number[0].length); continue; }
    const symbol = SYMBOLS[c];
    if (symbol) { push(symbol.length > 1 ? 'name' : 'op', symbol, 1); continue; }
    if (SUPERSCRIPTS.includes(c)) {
      let n = 0;
      while (n < rest.length && SUPERSCRIPTS.includes(rest[n]!)) n++;
      const digits = [...rest.slice(0, n)].map((d) => SUPERSCRIPTS.indexOf(d)).join('');
      out.push({ t: 'op', s: '^', start: i, end: i });
      push('num', digits, n);
      continue;
    }
    if (/[a-z]/i.test(c)) {
      // Known names win over single letters, so "xsinx" reads as x·sin(x).
      const name = NAMES.find((w) => rest.startsWith(w)) ?? c;
      push('name', name, name.length);
      continue;
    }
    if (rest.startsWith('**')) { push('op', '^', 2); continue; }
    if ('+-*/^()[]{},|_'.includes(c)) { push('op', c, 1); continue; }
    throw new MathSyntaxError(`“${c}” is not something I can read here.`, i, i + 1);
  }
  out.push({ t: 'end', s: '', start: src.length, end: src.length });
  return out;
}

const CLOSER: Record<string, string> = { '(': ')', '[': ']', '{': '}' };

class Parser {
  private at = 0;
  /** True while the next `|` in operator position closes an absolute value. */
  private inBars = false;
  constructor(private readonly tokens: Token[]) {}

  private get tok() { return this.tokens[this.at]!; }
  private is(s: string) { return this.tok.t === 'op' && this.tok.s === s; }
  private take(s: string) {
    if (!this.is(s)) return false;
    this.at++;
    return true;
  }
  private fail(message: string, token = this.tok): never {
    throw new MathSyntaxError(message, token.start, token.end);
  }

  parse(): Node {
    if (this.tokens[0]!.t === 'end') this.fail('Type an answer.');
    const node = this.sum();
    if (this.tok.t !== 'end') {
      this.fail(')]}'.includes(this.tok.s) ? `This “${this.tok.s}” has no matching opening bracket.` : `“${this.tok.s}” is out of place here.`);
    }
    return node;
  }

  private sum(): Node {
    let left = this.product();
    for (;;) {
      if (this.take('+')) left = bin('+', left, this.product());
      else if (this.take('-')) left = bin('-', left, this.product());
      else return left;
    }
  }

  private product(): Node {
    let left = this.signed();
    for (;;) {
      if (this.take('*')) left = bin('*', left, this.signed());
      else if (this.take('/')) left = bin('/', left, this.signed());
      else if (this.startsFactor()) left = bin('*', left, this.power());
      else return left;
    }
  }

  private startsFactor(): boolean {
    const { t, s } = this.tok;
    return t === 'num' || t === 'name' || (t === 'op' && (s in CLOSER || (s === '|' && !this.inBars)));
  }

  private signed(): Node {
    if (this.take('-')) return neg(this.signed());
    if (this.take('+')) return this.signed();
    return this.power();
  }

  private power(): Node {
    const base = this.primary();
    return this.take('^') ? bin('^', base, this.signed()) : base;
  }

  private group(open: string): Node {
    const start = this.tokens[this.at - 1]!;
    const outer = this.inBars;
    this.inBars = false;
    const inside = this.sum();
    if (!this.take(CLOSER[open]!)) {
      this.fail(this.tok.t === 'end' ? `This “${open}” is never closed.` : `Expected “${CLOSER[open]}” before “${this.tok.s}”.`,
        this.tok.t === 'end' ? start : this.tok);
    }
    this.inBars = outer;
    return inside;
  }

  private primary(): Node {
    const token = this.tok;
    if (token.t === 'end') this.fail('Something is missing at the end.', this.tokens[this.at - 1] ?? token);
    this.at++;
    if (token.t === 'num') return decimal(token.s);
    if (token.t === 'name') {
      const f = FUNCTIONS[token.s];
      if (f) return this.call(f, token);
      const c = CONSTANTS[token.s];
      return c ? { k: 'const', name: c } : variable(token.s);
    }
    if (token.s in CLOSER) return this.group(token.s);
    if (token.s === '|') {
      const outer = this.inBars;
      this.inBars = true;
      const inside = this.sum();
      if (!this.take('|')) this.fail('This “|” is never closed.', token);
      this.inBars = outer;
      return fn('abs', inside);
    }
    return this.fail(`Something is missing before “${token.s}”.`, token);
  }

  private call(name: FnName, token: Token): Node {
    if (name === 'int' || name === 'lim') return this.operator(name, token);
    let base: Node | null = null;
    if (name === 'log') base = this.take('_') ? this.primary() : num(10);
    let exponent: Node | null = null;
    if (this.take('^')) {
      const inverse = INVERSE[name];
      const first = this.at;
      exponent = this.signed();
      // sin^-1 means the inverse function; every other power applies to the result.
      if (inverse && exponent.k === 'neg' && exponent.a.k === 'num' && exponent.a.v.n === 1n && exponent.a.v.d === 1n) {
        name = inverse;
        exponent = null;
      } else if (exponent.k === 'neg') {
        this.fail(`Write a negative power of ${name} as a fraction, like 1/${name}(x).`, this.tokens[first]);
      }
    }
    const args = [this.argument(token)];
    if (base) args.push(base);
    const node = fn(name, ...args);
    return exponent ? bin('^', node, exponent) : node;
  }

  /** `sin(…)`, or without brackets everything multiplied directly: sin 2x means sin(2x). */
  private argument(token: Token): Node {
    if (this.tok.t === 'op' && this.tok.s in CLOSER) {
      const open = this.tok.s;
      this.at++;
      return this.group(open);
    }
    if (this.is('-')) { this.at++; return neg(this.argument(token)); }
    if (!this.startsFactor()) this.fail(`“${token.s}” needs something to act on, like ${token.s}(x).`, token);
    let arg = this.power();
    while (this.startsFactor() && !(this.tok.t === 'name' && this.tok.s in FUNCTIONS)) arg = bin('*', arg, this.power());
    return arg;
  }

  /** int(f, x, a, b) and lim(f, x, a) */
  private operator(name: 'int' | 'lim', token: Token): Node {
    const count = name === 'int' ? 4 : 3;
    const usage = name === 'int' ? 'Write a definite integral as int(f, x, a, b).' : 'Write a limit as lim(f, x, a).';
    if (!this.take('(')) this.fail(usage, token);
    const outer = this.inBars;
    this.inBars = false;
    const args = [this.sum()];
    while (this.take(',')) args.push(this.sum());
    if (args.length !== count || args[1]!.k !== 'var') this.fail(usage, token);
    if (!this.take(')')) this.fail('This “(” is never closed.', token);
    this.inBars = outer;
    return fn(name, ...args);
  }
}

function decimal(text: string): Node {
  const [whole = '', part = ''] = text.split('.');
  const v = rat(BigInt(whole + part || '0'), 10n ** BigInt(part.length));
  return part ? { k: 'num', v, text } : { k: 'num', v };
}

/** Parses one expression. Throws MathSyntaxError. */
export const parse = (src: string): Node => new Parser(tokenize(src)).parse();
