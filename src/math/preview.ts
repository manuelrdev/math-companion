import { parse } from './parser';
import { toTex } from './print';

const WORDS = /^\s*(dne|does not exist|no (real )?solutions?|all real numbers|none|empty( set)?)\s*$/i;
const RELATIONS: Record<string, string> = { '<=': '\\le', '≤': '\\le', '>=': '\\ge', '≥': '\\ge', '<': '<', '>': '>', '=': '=' };

function topLevel(text: string, separator: RegExp): { parts: string[]; seps: string[] } {
  const parts: string[] = [];
  const seps: string[] = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < text.length; i++) {
    if ('([{'.includes(text[i]!)) depth++;
    else if (')]}'.includes(text[i]!)) depth--;
    const m = depth === 0 ? separator.exec(text.slice(i)) : null;
    if (!m) continue;
    parts.push(text.slice(from, i));
    seps.push(m[0]);
    i += m[0].length - 1;
    from = i + 1;
  }
  return { parts: [...parts, text.slice(from)], seps };
}

/**
 * Typesets anything an answer box accepts: expressions, equations, inequalities,
 * intervals, lists and points. Throws MathSyntaxError if a piece cannot be read.
 */
export function previewTex(text: string): string {
  if (WORDS.test(text)) return `\\text{${text.trim()}}`;
  const unions = topLevel(text, /^(?:∪|\s+(?:U|union)\s+)/);
  if (unions.parts.length > 1) return unions.parts.map(previewTex).join(' \\cup ');
  const range = /^\s*([([{<])(.*)([)\]}>])\s*$/.exec(text);
  if (range) {
    const inner = topLevel(range[2]!, /^,/);
    if (inner.parts.length > 1) {
      const bracket = (b: string) => ({ '{': '\\{', '}': '\\}', '<': '\\langle', '>': '\\rangle' })[b] ?? b;
      return `\\left${bracket(range[1]!)}${inner.parts.map(previewTex).join(',\\, ')}\\right${bracket(range[3]!)}`;
    }
  }
  const list = topLevel(text, /^(?:,|;|\s+or\s+)/);
  if (list.parts.length > 1) return list.parts.map(previewTex).reduce((a, b, i) => a + (list.seps[i - 1]!.includes('or') ? ' \\text{ or } ' : ',\\; ') + b);
  const relation = topLevel(text, /^(?:<=|>=|≤|≥|<|>|=)/);
  if (relation.parts.length > 1) return relation.parts.map(previewTex).reduce((a, b, i) => `${a} ${RELATIONS[relation.seps[i - 1]!]} ${b}`);
  const signs = topLevel(text, /^(?:±|\+\/-|\+-)/);
  if (signs.parts.length === 2) return `${signs.parts[0]!.trim() ? previewTex(signs.parts[0]!) : ''} \\pm ${previewTex(signs.parts[1]!)}`;
  return toTex(parse(text));
}
