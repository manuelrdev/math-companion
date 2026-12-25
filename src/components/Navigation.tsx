import { useState } from 'react';
import { SUBJECTS, UNITS } from '../curriculum/outline';
import { href, type Route } from '../platform/route';
import { ProgressRing } from './ProgressRing';

export function Navigation({ route }: { route: Route }) {
  const activeUnit = 'unit' in route ? route.unit.id : null;
  const activeLesson = route.view === 'lesson' ? route.lesson.id : null;
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set(activeUnit ? [activeUnit] : []));

  // Arriving at a unit opens it; the student can still close it afterwards.
  const [seenUnit, setSeenUnit] = useState(activeUnit);
  if (activeUnit !== seenUnit) {
    setSeenUnit(activeUnit);
    if (activeUnit) setOpen(new Set(open).add(activeUnit));
  }

  const toggle = (id: string) => {
    const next = new Set(open);
    if (!next.delete(id)) next.add(id);
    setOpen(next);
  };

  return (
    <nav id="curriculum" className="sidebar" aria-label="Curriculum">
      <a className="nav-path" href={href.precalc()} aria-current={route.view === 'precalc' ? 'page' : undefined}>Pre-Calculus Path</a>
      {SUBJECTS.map((subject) => (
        <section key={subject.id}>
          <h2>{subject.title}</h2>
          <ul>
            {UNITS.filter((u) => u.subject === subject.id).map((unit) => (
              <li key={unit.id}>
                <div className="nav-unit">
                  <button className="twist" aria-expanded={open.has(unit.id)} aria-label={`Lessons in ${unit.title}`}
                    onClick={() => toggle(unit.id)}><span aria-hidden="true">›</span></button>
                  <a href={href.unit(unit.id)} aria-current={activeUnit === unit.id && route.view === 'unit' ? 'page' : undefined}>
                    <span className="num">{unit.number}</span>{unit.title}
                  </a>
                  <ProgressRing units={[unit]} />
                </div>
                {open.has(unit.id) && (
                  <ul className="nav-lessons">
                    {unit.lessons.map((lesson) => (
                      <li key={lesson.id}>
                        <a href={href.lesson(lesson.id)} aria-current={activeLesson === lesson.id ? 'page' : undefined}>{lesson.title}</a>
                      </li>
                    ))}
                    <li><a href={href.test(unit.id)} aria-current={route.view === 'test' && activeUnit === unit.id ? 'page' : undefined}>Unit test</a></li>
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}
