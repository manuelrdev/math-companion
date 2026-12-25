import { seeded } from '../math/random';
import type { Unit } from '../types/curriculum';
import type { TestPaper } from './diagnose';
import { loadUnit, unitOf } from './load';
import { MILESTONES, PATH } from './precalcPath';

export const READINESS_ID = 'precalc';
export const READY_AT = 0.85;
/** Problems from each milestone. */
const SHARE = [5, 5, 4, 6];

/** One mixed test over the whole path, made from the generators of its lessons. */
export function readinessPaper(units: readonly Unit[]): TestPaper {
  const ids = new Set(PATH.map((s) => s.id));
  const keep = <T extends { lessonIds: readonly string[] }>(xs: readonly T[]) => xs.filter((x) => x.lessonIds.some((id) => ids.has(id)));
  const generators = units.flatMap((u) => u.generators);
  return {
    lessons: units.flatMap((u) => u.lessons).filter((l) => ids.has(l.id)),
    skills: units.flatMap((u) => u.skills).filter((s) => ids.has(s.lessonId)),
    references: { books: keep(units.flatMap((u) => u.references.books)), videos: keep(units.flatMap((u) => u.references.videos)) },
    test: {
      suggestedMinutes: 60, masteryThreshold: READY_AT,
      items: (seed) => {
        const r = seeded(seed);
        return MILESTONES.flatMap(({ stops }, m) => {
          const left = stops.map((s) => s.id);
          const chosen = Array.from({ length: SHARE[m]! }, () => left.splice(r.int(0, left.length - 1), 1)[0]!);
          return chosen.map((id) => r.pick(generators.filter((g) => g.lessonId === id)).generate(r.int(1, 1e6)));
        });
      },
    },
  };
}

let paper: Promise<TestPaper> | undefined;
/** The same promise every time, so it suits React's `use`. */
export const loadReadiness = () => (paper ??= Promise.all([...new Set(PATH.map((s) => unitOf(s.id)))].map(loadUnit)).then(readinessPaper));
