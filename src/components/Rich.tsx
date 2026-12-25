import type { VisualCueBus } from '../engine/cueBus';
import { Formula } from './Formula';

/** Prose with formulas between dollar signs. `display` sets fractions and limits at full size. */
export function Rich({ text, bus, display = false }: { text: string; bus?: VisualCueBus; display?: boolean }) {
  const parts = text.split('$');
  return parts.map((part, i) => {
    if (i % 2 === 0) return i === 0 ? part : part.replace(/^[.,;:!?)]+/, '');
    // Closing punctuation must not wrap onto its own line.
    const tail = /^[.,;:!?)]+/.exec(parts[i + 1] ?? '')?.[0] ?? '';
    const formula = <Formula key={i} tex={display ? `\\displaystyle ${part}` : part} bus={bus} />;
    return tail && part.length < 60 ? <span key={i} className="keep">{formula}{tail}</span> : [formula, tail];
  });
}
