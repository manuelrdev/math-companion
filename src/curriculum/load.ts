import type { Unit } from '../types/curriculum';

// Each unit is its own chunk, loaded when first opened.
const modules = import.meta.glob<{ default: Unit }>('./*/unit*/index.ts');
const loaded = new Map<string, Promise<Unit>>();

const pathOf = (unitId: string) => `./${unitId.replace('.u', '/unit')}/index.ts`;

export const unitOf = (lessonOrSkillId: string) => lessonOrSkillId.split('.').slice(0, 2).join('.');

/** The same promise every time, so it suits React's `use`. */
export function loadUnit(unitId: string): Promise<Unit> {
  let unit = loaded.get(unitId);
  if (!unit) {
    const load = modules[pathOf(unitId)];
    unit = load ? load().then((m) => m.default) : Promise.reject(new Error(`No content for ${unitId}`));
    loaded.set(unitId, unit);
  }
  return unit;
}
