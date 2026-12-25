import { useApp } from '../platform/store';

export const percent = (x: number) => `${Math.round(100 * x)}%`;

/** Average mastery of the skills practiced so far in these lessons. */
export function MasteryBar({ lessonIds, label, named = false }: { lessonIds: readonly string[]; label: string; named?: boolean }) {
  const skills = useApp((s) => s.skills).filter((s) => s.evidence > 0 && lessonIds.includes(s.lessonId));
  if (!skills.length) return null;
  const level = skills.reduce((sum, s) => sum + s.mastery, 0) / skills.length;
  return (
    <div className="mastery" role="img" aria-label={`Mastery of ${label}: ${percent(level)}`}>
      <span className="mastery-track"><span style={{ width: percent(level) }} /></span>
      <small>{percent(level)}{named && ' mastery'}</small>
    </div>
  );
}
