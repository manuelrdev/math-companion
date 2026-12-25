/**
 * Shorthand for writing formulas:
 *   @x{h}       input colour       @y output   @m slope   @A area   @e alert   @n neutral
 *   @x:run{h}   the same, linked to the scene element "run" (and "run.1", "run.2", …)
 *   @c{x-2}     cancelled          @s{-3} sign just flipped     @g{4} just moved or added
 * A term without a name is linked to the elements named after its colour.
 */
const CUE = { x: 'input', y: 'output', m: 'slope', A: 'area', e: 'alert', n: 'neutral' } as const;
const CHANGE = { c: 'cancelled', s: 'flipped', g: 'moved' } as const;

export function expandCues(tex: string): string {
  return tex
    .replace(/@([xymAen])(?::([\w-]+))?\{/g, (_, c: keyof typeof CUE, term?: string) => `\\cue{${CUE[c]}}{${term ?? CUE[c]}}{`)
    .replace(/@([csg])\{/g, (_, c: keyof typeof CHANGE) => `\\htmlClass{diff ${CHANGE[c]}}{`);
}
