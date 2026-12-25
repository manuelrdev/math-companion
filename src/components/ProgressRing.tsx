import type { UnitOutline } from '../curriculum/outline';
import { useApp } from '../platform/store';

const R = 7;
const LENGTH = 2 * Math.PI * R;

export function ProgressRing({ units }: { units: readonly UnitOutline[] }) {
  const progress = useApp((s) => s.progress);
  const ids = new Set<string>(units.flatMap((u) => u.lessons.map((l) => l.id)));
  const done = progress.filter((p) => p.completedAt !== null && ids.has(p.lessonId)).length;
  return (
    <svg className="ring" viewBox="0 0 18 18" role="img" aria-label={`${done} of ${ids.size} lessons completed`}>
      <circle cx="9" cy="9" r={R} className="ring-track" />
      {done > 0 && (
        <circle cx="9" cy="9" r={R} className="ring-value" transform="rotate(-90 9 9)"
          strokeDasharray={`${(LENGTH * done) / ids.size} ${LENGTH}`} />
      )}
    </svg>
  );
}
