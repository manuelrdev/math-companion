import type { AnswerSpec, Vec2 } from '../types/curriculum';
import { bin, freeVariables, some, type Node } from './ast';
import { compile, evaluate, evaluateComplex, rounding, usesI, type Complex, type Env } from './evaluate';
import { expandedProblem, factoredProblem, rationalizedProblem, simplifiedProblem, usesDecimal } from './forms';
import { MathSyntaxError, parse } from './parser';
import { seeded } from './random';

/**
 * `invalid`: could not be read, costs the student nothing.
 * `wrong-form`: right value, but not written the way the problem asks.
 * `ungraded`: the grader could not decide, and says so rather than guess.
 */
export interface GradeResult {
  status: 'correct' | 'incorrect' | 'wrong-form' | 'invalid' | 'ungraded';
  message: string;
}
export type Answer = string | number | readonly number[];

const CORRECT: GradeResult = { status: 'correct', message: 'Correct.' };
const INCORRECT: GradeResult = { status: 'incorrect', message: 'Not quite.' };
const invalid = (message: string): GradeResult => ({ status: 'invalid', message });
const wrongForm = (message: string): GradeResult => ({ status: 'wrong-form', message });
const UNGRADED: GradeResult = { status: 'ungraded', message: 'I could not check this answer. Compare it with the solution.' };

class Unreadable extends Error {}

export function grade(spec: AnswerSpec, answer: Answer): GradeResult {
  try {
    switch (spec.kind) {
      case 'choice': return answer === spec.correct ? CORRECT : INCORRECT;
      case 'proof-order': {
        const want = spec.steps.map((_, i) => i);
        return Array.isArray(answer) && answer.length === want.length && want.every((i) => answer[i] === i) ? CORRECT : INCORRECT;
      }
    }
    if (typeof answer !== 'string') return invalid('Type an answer.');
    if (!answer.trim()) return invalid('Type an answer.');
    switch (spec.kind) {
      case 'expression': return gradeExpression(spec, answer);
      case 'number': return gradeNumber(spec, answer);
      case 'equation': return gradeEquation(spec, answer);
      case 'solution-set': return gradeSolutions(spec, answer);
      case 'interval': return gradeInterval(spec, answer);
      case 'tuple': return gradeTuple(spec, answer);
    }
  } catch (e) {
    if (e instanceof MathSyntaxError || e instanceof Unreadable) return invalid(e.message);
    throw e;
  }
}

function read(src: string, allowed: readonly string[]): Node {
  const node = parse(src);
  if (some(node, (n) => n.k === 'fn' && n.name === 'lim')) throw new Unreadable('Work out the limit, then type its value.');
  const extra = [...freeVariables(node)].find((v) => !allowed.includes(v));
  if (extra) throw new Unreadable(allowed.length ? `This problem does not use “${extra}”.` : `Give a value without “${extra}”.`);
  return node;
}

// -------------------------------------------------------------- comparison

const closeC = (a: Complex, b: Complex, tolerance = 1e-9): boolean => {
  const size = Math.max(Math.hypot(...a), Math.hypot(...b));
  // Relative error means nothing at infinity: there only the same infinity matches.
  if (!Number.isFinite(size)) return a[0] === b[0] && a[1] === b[1];
  return Math.hypot(a[0] - b[0], a[1] - b[1]) <= tolerance * size + 1e-12;
};
const close = (a: number, b: number, tolerance?: number) => closeC([a, 0], [b, 0], tolerance);

const POINTS = 24;
const ATTEMPTS = 600;
const ENOUGH = 8;
const HUGE = 1e13;

function sampler(variables: readonly string[], domain: Record<string, Vec2> = {}) {
  const rng = seeded(0x5eed);
  let round = 0;
  return (): Env => {
    // Small and wide ranges by turns, so both tight domains and growth are covered.
    const reach = [1, 3, 10][round++ % 3]!;
    return Object.fromEntries(variables.map((v) => {
      const [lo, hi] = domain[v] ?? [-reach, reach];
      return [v, lo + (hi - lo) * rng.next()];
    }));
  };
}

type Verdict = 'same' | 'different' | 'unknown';

/** Compares two expressions at many points, including where each is undefined. */
export function equivalent(a: Node, b: Node, variables: readonly string[], domain?: Record<string, Vec2>, upToConstant = false): Verdict {
  if (usesI(a) || usesI(b)) return equivalentComplex(a, b, variables, domain);
  const [f, g] = [compile(a), compile(b)];
  const next = sampler(variables, domain);
  let agreed = 0;
  let offset: number | null = null;
  for (let i = 0; i < ATTEMPTS && agreed < POINTS; i++) {
    const env = next();
    rounding.peak = 0;
    const [x, y] = [f(env), g(env)];
    if (Number.isNaN(x) && Number.isNaN(y)) continue;
    if (Number.isNaN(x) || Number.isNaN(y)) return 'different';
    if (Math.abs(x) > HUGE || Math.abs(y) > HUGE) continue;
    const slack = 1e-9 * Math.max(Math.abs(x), Math.abs(y)) + 1e-13 * rounding.peak + 1e-300;
    if (upToConstant) {
      offset ??= x - y;
      if (Math.abs(x - y - offset) > slack + 1e-9 * Math.abs(offset) + 1e-13) return 'different';
    } else if (Math.abs(x - y) > slack) return 'different';
    agreed++;
  }
  return agreed >= ENOUGH ? 'same' : 'unknown';
}

function equivalentComplex(a: Node, b: Node, variables: readonly string[], domain?: Record<string, Vec2>): Verdict {
  const next = sampler(variables, domain);
  let agreed = 0;
  for (let i = 0; i < ATTEMPTS && agreed < POINTS; i++) {
    const env = next();
    const [x, y] = [evaluateComplex(a, env), evaluateComplex(b, env)];
    const [u, v] = [Number.isNaN(x[0] + x[1]), Number.isNaN(y[0] + y[1])];
    if (u && v) continue;
    if (u !== v || !closeC(x, y)) return 'different';
    agreed++;
  }
  return agreed >= ENOUGH ? 'same' : 'unknown';
}

// ------------------------------------------------------------- expressions

const FORMS = { factored: factoredProblem, expanded: expandedProblem, simplified: simplifiedProblem, rationalized: rationalizedProblem };

function gradeExpression(spec: Extract<AnswerSpec, { kind: 'expression' }>, answer: string): GradeResult {
  const body = answer.replace(/^\s*(?:[a-z]|[a-z]\s*'?\s*\(\s*[a-z]\s*\)|d?y'?|dy\/dx)\s*=(?!=)/i, '');
  const variables = spec.upToConstant ? [...spec.variables, 'C'] : spec.variables;
  const mine = read(body, variables);
  const canonical = parse(spec.canonical);
  const verdict = equivalent(mine, canonical, variables, { ...spec.domain, ...(spec.upToConstant && { C: [1.7, 1.7] as const }) }, spec.upToConstant);
  if (verdict === 'unknown') return UNGRADED;
  if (verdict === 'different') return INCORRECT;
  if (spec.upToConstant && !freeVariables(mine).has('C')) return wrongForm('Right antiderivative, but the general answer needs + C.');
  const problem = spec.form && spec.form !== 'any' ? FORMS[spec.form](mine) : null;
  return problem ? wrongForm(problem) : CORRECT;
}

const DNE = /^\s*(dne|does not exist|undefined|no limit)\s*\.?\s*$/i;

function gradeNumber(spec: Extract<AnswerSpec, { kind: 'number' }>, answer: string): GradeResult {
  if (DNE.test(spec.canonical) || DNE.test(answer)) return DNE.test(spec.canonical) && DNE.test(answer) ? CORRECT : INCORRECT;
  const mine = read(answer.replace(/^\s*[a-z]\s*=/i, ''), []);
  const want = value(parse(spec.canonical));
  const got = value(mine);
  if (Number.isNaN(got[0] + got[1])) return invalid('That expression has no value.');
  if (closeC(got, want, spec.tolerance)) return CORRECT;
  if (spec.tolerance === undefined && usesDecimal(mine) && closeC(got, want, 0.005)) return wrongForm('That is a rounded value. Give the exact answer.');
  return INCORRECT;
}

function value(node: Node): Complex {
  if (!usesI(node)) {
    const x = evaluate(node);
    if (!Number.isNaN(x)) return [x, 0];
  }
  return evaluateComplex(node);
}

// --------------------------------------------------------------- equations

function gradeEquation(spec: Extract<AnswerSpec, { kind: 'equation' }>, answer: string): GradeResult {
  const side = (text: string, allowed: readonly string[]) => {
    const parts = text.split('=');
    if (parts.length !== 2) throw new Unreadable('Type an equation with one “=” sign.');
    return bin('-', read(parts[0]!, allowed), read(parts[1]!, allowed));
  };
  const mine = side(answer, spec.variables);
  const canonical = side(spec.canonical, spec.variables);
  const [f, g] = [compile(mine), compile(canonical)];
  const next = sampler(spec.variables);
  const ratios: number[] = [];
  let largest = 0;
  for (let i = 0; i < ATTEMPTS && ratios.length < POINTS; i++) {
    const env = next();
    const [x, y] = [f(env), g(env)];
    if (Number.isFinite(x)) largest = Math.max(largest, Math.abs(x));
    if (Number.isFinite(x) && Number.isFinite(y) && Math.abs(y) > 1e-6) ratios.push(x / y);
  }
  if (ratios.length >= ENOUGH && Math.abs(ratios[0]!) > 1e-9 && ratios.every((r) => close(r, ratios[0]!, 1e-7))) return CORRECT;
  if (largest < 1e-12) return INCORRECT; // An identity such as 0 = 0 describes no curve.
  // Not a multiple of the canonical equation: compare the solutions themselves.
  const [ab, ba] = [covers(f, g, spec.variables), covers(g, f, spec.variables)];
  if (ab === 'different' || ba === 'different') return INCORRECT;
  return ab === 'same' && ba === 'same' ? CORRECT : UNGRADED;
}

/** Is every solution of g found also a solution of f? */
function covers(f: (e: Env) => number, g: (e: Env) => number, variables: readonly string[]): Verdict {
  const next = sampler(variables);
  let found = 0;
  for (let i = 0; i < 240 && found < 30; i++) {
    const env = next();
    const v = variables[i % variables.length]!;
    const along = (h: (e: Env) => number) => (x: number) => h({ ...env, [v]: x });
    const [fv, gv] = [along(f), along(g)];
    for (let x = -10.013; x < 10; x += 0.4) {
      const root = bisect(gv, x, x + 0.4);
      if (root === null) continue;
      const scale = Math.max(Math.abs(fv(root + 0.05)), Math.abs(fv(root - 0.05)));
      const there = Math.abs(fv(root));
      if (Number.isNaN(there) || Number.isNaN(scale)) continue;
      if (there > 1e-6 * scale + 1e-11) return 'different';
      found++;
    }
  }
  return found >= ENOUGH ? 'same' : 'unknown';
}

function bisect(h: (x: number) => number, lo: number, hi: number): number | null {
  let [a, b] = [h(lo), h(hi)];
  if (!(a * b < 0)) return null;
  const size = Math.max(Math.abs(a), Math.abs(b));
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const m = h(mid);
    if (Number.isNaN(m)) return null;
    if (a * m <= 0) [hi, b] = [mid, m];
    else [lo, a] = [mid, m];
  }
  return Math.max(Math.abs(a), Math.abs(b)) <= size ? (lo + hi) / 2 : null; // A pole changes sign too, but grows.
}

// ----------------------------------------------------- lists, sets, tuples

/** Splits at top-level separators only. */
function split(text: string, separator: RegExp): string[] {
  const out: string[] = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < text.length; i++) {
    if ('([{'.includes(text[i]!)) depth++;
    else if (')]}'.includes(text[i]!)) depth--;
    else if (depth === 0) {
      const m = separator.exec(text.slice(i));
      if (m?.index === 0) {
        out.push(text.slice(from, i));
        i += m[0].length - 1;
        from = i + 1;
      }
    }
  }
  out.push(text.slice(from));
  return out;
}

const EMPTY = /^\s*(∅|\{\s*\}|no (real )?solutions?|none|empty( set)?)\s*\.?\s*$/i;
const unwrap = (text: string, open: string, close: string) => {
  const t = text.trim();
  return t.startsWith(open) && t.endsWith(close) ? t.slice(1, -1) : t;
};

function gradeSolutions(spec: Extract<AnswerSpec, { kind: 'solution-set' }>, answer: string): GradeResult {
  if (EMPTY.test(answer)) return spec.canonical.length === 0 ? CORRECT : INCORRECT;
  const items = split(unwrap(answer, '{', '}'), /^(?:,|;|\bor\b|\band\b)/i)
    .map((s) => s.replace(/^\s*(?:[a-z]|theta|θ)\s*=/i, ''))
    .flatMap((s) => (/±|\+-|\+\/-/.test(s) ? ['+', '-'].map((sign) => s.replace(/±|\+\/-|\+-/, sign)) : [s]));
  const nodes = items.map((s) => read(s, spec.period ? ['n', 'k'] : []));
  if (spec.period === undefined) {
    const got = distinct(nodes.map((n) => value(n)));
    if (got.some((z) => Number.isNaN(z[0] + z[1]))) return invalid('One of those values is undefined.');
    const want = distinct(spec.canonical.map((c) => value(parse(c))));
    if (sameSet(got, want)) return CORRECT;
    const missing = want.filter((w) => !got.some((g) => closeC(g, w))).length;
    const wrong = got.filter((g) => !want.some((w) => closeC(g, w))).length;
    if (nodes.some(usesDecimal) && got.length === want.length && got.every((g) => want.some((w) => closeC(g, w, 0.005)))) return wrongForm('Those are rounded values. Give the exact answers.');
    return wrong === 0 && missing > 0 && got.length > 0 ? { status: 'incorrect', message: 'What you have is right, but a solution is missing.' } : INCORRECT;
  }
  const period = evaluate(parse(spec.period));
  if (!nodes.some((n) => freeVariables(n).size > 0)) return { status: 'incorrect', message: 'Give every solution, using n for any whole number.' };
  const span: Vec2 = [0.0001 * period, (12 + 0.0001) * period];
  const inSpan = (xs: number[]) => distinct(xs.filter((x) => x >= span[0] && x < span[1]).map((x) => [x, 0] as const));
  const whole = Array.from({ length: 401 }, (_, i) => i - 200);
  const got = inSpan(nodes.flatMap((n) => { const f = compile(n); return whole.map((k) => f({ n: k, k })); }));
  const want = inSpan(spec.canonical.flatMap((c) => { const x = evaluate(parse(c)); return whole.map((k) => x + k * period); }));
  return sameSet(got, want) ? CORRECT : INCORRECT;
}

const distinct = (zs: readonly Complex[]) => zs.filter((z, i) => !zs.slice(0, i).some((w) => closeC(z, w)));
const sameSet = (a: readonly Complex[], b: readonly Complex[]) => a.length === b.length && a.every((x) => b.some((y) => closeC(x, y)));

function gradeTuple(spec: Extract<AnswerSpec, { kind: 'tuple' }>, answer: string): GradeResult {
  const body = answer.replace(/^\s*\(\s*[a-z](\s*,\s*[a-z])+\s*\)\s*=/i, '');
  const inner = unwrap(unwrap(unwrap(body, '(', ')'), '<', '>'), '⟨', '⟩');
  const parts = split(inner, /^,/);
  if (parts.length !== spec.canonical.length) return invalid(`Give ${spec.canonical.length} values separated by commas, like (${spec.canonical.map((_, i) => 'abc'[i] ?? '…').join(', ')}).`);
  const nodes = parts.map((p) => read(p.replace(/^\s*[a-z]\s*=/i, ''), []));
  return nodes.every((n, i) => closeC(value(n), value(parse(spec.canonical[i]!)))) ? CORRECT : INCORRECT;
}

// --------------------------------------------------------------- intervals

interface Interval { lo: number; hi: number; loIn: boolean; hiIn: boolean }

export function parseIntervals(text: string): Interval[] {
  if (EMPTY.test(text)) return [];
  if (/^\s*(all real numbers|all reals|ℝ|R)\s*$/i.test(text)) return [{ lo: -Infinity, hi: Infinity, loIn: false, hiIn: false }];
  const src = text.replace(/≤|=</g, '<=').replace(/≥|=>/g, '>=');
  const real = (s: string) => {
    const x = evaluate(read(s, []));
    if (Number.isNaN(x)) throw new Unreadable(`“${s.trim()}” is not a real number.`);
    return x;
  };
  const inequality = /[<>]/.test(src);
  const pieces = split(src, inequality ? /^(?:∪|,|\bor\b)/i : /^(?:∪|\bU\b|\bunion\b|\bor\b)/i).map((p) => p.trim());
  return normalize(pieces.map((piece): Interval => {
    if (inequality) {
      const parts = piece.split(/(<=|>=|<|>)/).map((s) => s.trim());
      const isVar = (s: string | undefined) => /^([a-z]|theta|θ)$/i.test(s ?? '');
      const range: Interval = { lo: -Infinity, hi: Infinity, loIn: false, hiIn: false };
      const bound = (op: string, limit: string, varOnLeft: boolean) => {
        const x = real(limit);
        if (op.startsWith('<') === varOnLeft) [range.hi, range.hiIn] = [x, op.endsWith('=')];
        else [range.lo, range.loIn] = [x, op.endsWith('=')];
      };
      if (parts.length === 3 && isVar(parts[0])) bound(parts[1]!, parts[2]!, true);
      else if (parts.length === 3 && isVar(parts[2])) bound(parts[1]!, parts[0]!, false);
      else if (parts.length === 5 && isVar(parts[2]) && parts[1]![0] === parts[3]![0]) {
        bound(parts[1]!, parts[0]!, false);
        bound(parts[3]!, parts[4]!, true);
      } else throw new Unreadable('Write each inequality like x < 3 or -1 <= x < 3.');
      return range;
    }
    if (/^\{.*\}$/.test(piece)) {
      const x = real(piece.slice(1, -1));
      return { lo: x, hi: x, loIn: true, hiIn: true };
    }
    const ends = split(piece.slice(1, -1), /^,/);
    if (!/^[([].*[)\]]$/.test(piece) || ends.length !== 2) throw new Unreadable('Write intervals like (-inf, 2] U (3, 5).');
    const [lo, hi] = [real(ends[0]!), real(ends[1]!)];
    if (lo > hi) throw new Unreadable('An interval lists the smaller number first.');
    const range = { lo, hi, loIn: piece.startsWith('['), hiIn: piece.endsWith(']') };
    if ((range.loIn && !Number.isFinite(lo)) || (range.hiIn && !Number.isFinite(hi))) throw new Unreadable('Infinity is never included, so it takes a round bracket.');
    return range;
  }));
}

/** Sorts and joins touching pieces, so equal sets compare equal. */
function normalize(list: Interval[]): Interval[] {
  const sorted = list.filter((r) => r.lo < r.hi || (r.lo === r.hi && r.loIn && r.hiIn)).sort((a, b) => a.lo - b.lo || Number(b.loIn) - Number(a.loIn));
  const out: Interval[] = [];
  for (const r of sorted) {
    const last = out.at(-1);
    const touching = last && (r.lo < last.hi && !close(r.lo, last.hi) || (close(r.lo, last.hi) && (r.loIn || last.hiIn)));
    if (!last || !touching) out.push({ ...r });
    else if (close(r.hi, last.hi)) last.hiIn ||= r.hiIn;
    else if (r.hi > last.hi) [last.hi, last.hiIn] = [r.hi, r.hiIn];
  }
  return out;
}

function gradeInterval(spec: Extract<AnswerSpec, { kind: 'interval' }>, answer: string): GradeResult {
  const [got, want] = [parseIntervals(answer), parseIntervals(spec.canonical)];
  const sameEnds = got.length === want.length && got.every((g, i) => close(g.lo, want[i]!.lo) && close(g.hi, want[i]!.hi));
  if (!sameEnds) return INCORRECT;
  return got.every((g, i) => g.loIn === want[i]!.loIn && g.hiIn === want[i]!.hiIn) ? CORRECT
    : { status: 'incorrect', message: 'The numbers are right. Check which endpoints are included.' };
}
