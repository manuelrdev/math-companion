import type { SkillState } from '../platform/api';
import { unitOf } from './load';

export const REVIEW_MINUTES = 15;
const MINUTES_EACH = 1.5;
export const REVIEW_SIZE = REVIEW_MINUTES / MINUTES_EACH;

/**
 * Chooses the skills for a review: the most overdue first, and among equals
 * the weakest. Neighbours come from different units where possible, because
 * mixing topics makes the student choose a method, not just repeat one.
 */
export function reviewQueue(skills: readonly SkillState[], now: number): SkillState[] {
  const day = 86_400_000;
  const late = (s: SkillState) => Math.floor((now - s.dueAt!) / day);
  const due = skills.filter((s) => s.dueAt !== null && s.dueAt <= now)
    .sort((a, b) => late(b) - late(a) || a.mastery - b.mastery || a.skillId.localeCompare(b.skillId)).slice(0, REVIEW_SIZE);
  const out: SkillState[] = [];
  while (due.length) {
    const last = out.at(-1);
    const i = due.findIndex((s) => !last || unitOf(s.skillId) !== unitOf(last.skillId));
    out.push(...due.splice(Math.max(0, i), 1));
  }
  return out;
}

export const nextDue = (skills: readonly SkillState[]) =>
  skills.reduce<number | null>((min, s) => (s.dueAt !== null && (min === null || s.dueAt < min) ? s.dueAt : min), null);
