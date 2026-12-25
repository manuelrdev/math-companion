import { subjectTitle, type UnitOutline } from '../curriculum/outline';
import { href } from '../platform/route';
import { useApp } from '../platform/store';
import { MasteryBar } from './MasteryBar';

export function UnitView({ unit }: { unit: UnitOutline }) {
  const progress = useApp((s) => s.progress);
  return (
    <div className="page">
      <p className="crumb">{subjectTitle(unit.subject)}, Unit {unit.number}</p>
      <h1>{unit.title}</h1>
      <ol className="lesson-list">
        {unit.lessons.map((l) => {
          const p = progress.find((x) => x.lessonId === l.id);
          return (
            <li key={l.id}>
              <a href={href.lesson(l.id)}>
                <strong>{l.title}</strong>
                <span>{l.topics}</span>
                <small>{p?.completedAt ? 'Completed' : p ? 'Started' : ''}</small>
              </a>
              <MasteryBar lessonIds={[l.id]} label={l.title} />
            </li>
          );
        })}
        <li>
          <a href={href.test(unit.id)}>
            <strong>Unit test</strong>
            <span>Mixed problems from every lesson, without notes. Shows you exactly what to study next.</span>
          </a>
        </li>
      </ol>
    </div>
  );
}
