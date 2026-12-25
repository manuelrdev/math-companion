import { useEffect, useState } from 'react';
import { SUBJECTS, UNITS } from '../curriculum/outline';
import { api, type DayActivity, type ExamSummary } from '../platform/api';
import { href } from '../platform/route';
import { run, useApp } from '../platform/store';
import { MasteryBar, percent } from './MasteryBar';

const DAYS = 28;
const localDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Days in a row with study, ending today or yesterday. */
export function streak(days: ReadonlySet<string>, today: Date): number {
  const d = new Date(today);
  if (!days.has(localDay(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(localDay(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function StatsView() {
  const { progress, skills, dataVersion } = useApp();
  const [activity, setActivity] = useState<DayActivity[]>([]);
  const [exams, setExams] = useState<ExamSummary[]>([]);
  const [today] = useState(() => new Date());
  useEffect(() => run(async () => {
    const [a, e] = await Promise.all([api.activity(365), api.exams()]);
    setActivity(a);
    setExams(e);
  }), [dataVersion]);

  const byDay = new Map(activity.map((a) => [a.day, a]));
  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (DAYS - 1 - i));
    return { date: d, ...(byDay.get(localDay(d)) ?? { answered: 0, correct: 0, minutes: 0 }) };
  });
  const answered = activity.reduce((s, a) => s + a.answered, 0);
  const correct = activity.reduce((s, a) => s + a.correct, 0);
  const minutes = days.reduce((s, a) => s + a.minutes, 0);
  const active = new Set(activity.filter((a) => a.answered > 0).map((a) => a.day));
  const top = Math.max(1, ...days.map((d) => d.answered));
  const best = (unitId: string) => exams.filter((e) => e.unitId === unitId).reduce((m, e) => Math.max(m, e.score), -1);
  const tick = (d: Date) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return (
    <div className="page wide">
      <h1>Your progress</h1>
      {answered === 0 ? <p className="lead">Answer a few problems and your activity will show up here.</p> : (
        <>
          <dl className="figures">
            <div><dt>Problems answered</dt><dd>{answered}</dd></div>
            <div><dt>Answered correctly</dt><dd>{percent(correct / answered)}</dd></div>
            <div><dt>Study time, last {DAYS} days</dt><dd>{minutes < 60 ? `${Math.round(minutes)} min` : `${(minutes / 60).toFixed(1)} h`}</dd></div>
            <div><dt>Days in a row</dt><dd>{streak(active, today)}</dd></div>
          </dl>
          <section>
            <h2>Problems per day</h2>
            <svg className="bars" viewBox="0 0 700 170" role="img" aria-label={`Problems answered on each of the last ${DAYS} days. The most in one day is ${top}.`}>
              <text x="0" y="12">{top}</text>
              <line x1="0" x2="700" y1="18.5" y2="18.5" className="guide" />
              <line x1="0" x2="700" y1="140.5" y2="140.5" className="base" />
              {days.map((d, i) => {
                const h = (d.answered / top) * 122;
                const good = (d.correct / top) * 122;
                return (
                  <g key={i}>
                    <title>{`${tick(d.date)}: ${d.answered} answered, ${d.correct} correct, ${Math.round(d.minutes)} min`}</title>
                    <rect x={i * 25} y="18" width="25" height="122" fill="transparent" />
                    <rect x={i * 25 + 4} y={140 - h} width="17" height={h} className="all" />
                    <rect x={i * 25 + 4} y={140 - good} width="17" height={good} className="good" />
                    {(i % 7 === 0 || i === DAYS - 1) && <text x={i * 25 + (i === DAYS - 1 ? 25 : 4)} y="160" textAnchor={i === DAYS - 1 ? 'end' : 'start'}>{i === DAYS - 1 ? 'Today' : tick(d.date)}</text>}
                  </g>
                );
              })}
            </svg>
            <p className="legend"><i className="good" /> Correct <i className="all" /> Missed</p>
          </section>
        </>
      )}
      {SUBJECTS.map((subject) => (
        <section key={subject.id}>
          <h2>{subject.title}</h2>
          <table className="skills units">
            <thead><tr><th>Unit</th><th>Lessons completed</th><th>Mastery so far</th><th>Best test</th></tr></thead>
            <tbody>
              {UNITS.filter((u) => u.subject === subject.id).map((u) => {
                const ids = u.lessons.map((l) => l.id as string);
                const score = best(u.id);
                return (
                  <tr key={u.id}>
                    <td><a href={href.unit(u.id)}>{u.number}. {u.title}</a></td>
                    <td>{progress.filter((p) => p.completedAt !== null && ids.includes(p.lessonId)).length} of {ids.length}</td>
                    <td>{skills.some((s) => s.evidence > 0 && ids.includes(s.lessonId)) ? <MasteryBar lessonIds={ids} label={u.title} /> : <span className="muted">Not started</span>}</td>
                    <td>{score < 0 ? <span className="muted">Not taken</span> : percent(score)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
