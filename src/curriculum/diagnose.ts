import type { GradeResult } from '../math/grader';
import type { Exercise, Lesson, Skill, Unit } from '../types/curriculum';
import type { BookReference, VideoReference } from '../types/references';

/** What a test needs to know. A unit has all of it. */
export type TestPaper = Pick<Unit, 'lessons' | 'skills' | 'test' | 'references'>;

export interface SkillResult { skill: Skill; right: number; total: number }
export interface Diagnosis {
  score: number;
  right: number;
  graded: number;
  skills: SkillResult[];
  /** Only lessons with a missed skill, worst first. */
  plan: { lesson: Lesson; weak: SkillResult[]; books: BookReference[]; videos: VideoReference[] }[];
}

/** Turns a graded test into a study plan. Problems the grader could not decide are left out of the score. */
export function diagnose(unit: TestPaper, items: readonly Exercise[], results: readonly GradeResult[]): Diagnosis {
  const skills = new Map<string, SkillResult>();
  let right = 0;
  let graded = 0;
  items.forEach((e, i) => {
    if (results[i]!.status === 'ungraded') return;
    const correct = results[i]!.status === 'correct';
    graded++;
    if (correct) right++;
    const s = skills.get(e.skillId) ?? { skill: unit.skills.find((k) => k.id === e.skillId)!, right: 0, total: 0 };
    skills.set(e.skillId, { ...s, right: s.right + Number(correct), total: s.total + 1 });
  });
  const list = [...skills.values()];
  const plan = unit.lessons.flatMap((lesson) => {
    const weak = list.filter((s) => s.skill.lessonId === lesson.id && s.right / s.total < unit.test.masteryThreshold);
    if (!weak.length) return [];
    return [{
      lesson, weak,
      books: unit.references.books.filter((b) => b.lessonIds.includes(lesson.id)).slice(0, 2),
      videos: unit.references.videos.filter((v) => v.lessonIds.includes(lesson.id)).slice(0, 1),
    }];
  });
  const share = (p: Diagnosis['plan'][number]) => p.weak.reduce((s, w) => s + w.right, 0) / p.weak.reduce((s, w) => s + w.total, 0);
  return { score: graded ? right / graded : 0, right, graded, skills: list, plan: plan.sort((a, b) => share(a) - share(b)) };
}
