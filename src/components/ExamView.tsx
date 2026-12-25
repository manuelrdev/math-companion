import { use, useEffect, useMemo, useRef, useState } from 'react';
import { create } from 'zustand';
import { findBook } from '../curriculum/books';
import { loadUnit } from '../curriculum/load';
import { subjectTitle, type UnitOutline } from '../curriculum/outline';
import { diagnose, type Diagnosis, type TestPaper } from '../curriculum/diagnose';
import { grade, type Answer, type GradeResult } from '../math/grader';
import { loadReadiness, READINESS_ID } from '../curriculum/readiness';
import { api, type ExamSummary } from '../platform/api';
import { href } from '../platform/route';
import { errorText, run, useApp } from '../platform/store';
import type { Exercise } from '../types/curriculum';
import { AnswerInput, isBlank } from './AnswerInput';
import { AnswerKey, Solution } from './ExerciseRunner';
import { percent } from './MasteryBar';
import { Rich } from './Rich';
import { useStudySession } from './useStudySession';

interface Exam {
  unitId: string;
  seed: number;
  startedAt: number;
  limitMs: number | null;
  answers: Record<number, Answer>;
  report: { results: GradeResult[]; diagnosis: Diagnosis; lateBy: number } | null;
}

/** Kept outside the view, so looking at another page does not lose the test. */
const useExam = create<{ exam: Exam | null }>()(() => ({ exam: null }));
const update = (change: Partial<Exam>) => useExam.setState((s) => ({ exam: s.exam && { ...s.exam, ...change } }));

/** What differs between a unit test and the readiness test. */
interface Words { id: string; lead: string; passed: string; failed: string }

export function ExamView({ unit }: { unit: UnitOutline }) {
  return (
    <div className="page wide">
      <p className="crumb"><a href={href.unit(unit.id)}>{subjectTitle(unit.subject)}, Unit {unit.number}</a></p>
      <h1>{unit.title}: unit test</h1>
      <Test content={use(loadUnit(unit.id))} words={{
        id: unit.id, lead: 'mixed problems from every lesson in this unit.', passed: 'You passed. These are the only gaps left.', failed: 'Study only the lessons below, then take a fresh test.',
      }} />
    </div>
  );
}

export function ReadinessView() {
  return (
    <div className="page wide">
      <p className="crumb"><a href={href.precalc()}>Pre-Calculus Path</a></p>
      <h1>Readiness test</h1>
      <Test content={use(loadReadiness())} words={{
        id: READINESS_ID, lead: 'mixed problems from the whole Pre-Calculus Path.', passed: 'You are ready for Calculus 1. These lessons are worth another look.', failed: 'Not yet. Repeat the lessons below, then take a fresh test.',
      }} />
    </div>
  );
}

function Test({ content, words }: { content: TestPaper; words: Words }) {
  const exam = useExam((s) => (s.exam?.unitId === words.id ? s.exam : null));
  const items = useMemo(() => (exam ? content.test.items(exam.seed) : []), [content, exam?.seed]);  
  const running = exam !== null && !exam.report;
  useEffect(() => {
    useApp.setState({ notesLocked: running });
    return () => useApp.setState({ notesLocked: false });
  }, [running]);
  if (!exam) return <Start words={words} content={content} />;
  return exam.report ? <Report words={words} content={content} items={items} exam={exam} report={exam.report} /> : <Running content={content} items={items} exam={exam} />;
}

function Start({ words, content }: { words: Words; content: TestPaper }) {
  const [timed, setTimed] = useState(true);
  const [past, setPast] = useState<ExamSummary[]>([]);
  useEffect(() => run(async () => setPast((await api.exams()).filter((e) => e.unitId === words.id))), [words.id]);
  const { suggestedMinutes, masteryThreshold } = content.test;
  const start = () => useExam.setState({ exam: {
    unitId: words.id, seed: 1 + Math.floor(Math.random() * 1e6), startedAt: Date.now(), limitMs: timed ? suggestedMinutes * 60_000 : null, answers: {}, report: null,
  } });
  return (
    <div className="exam-start">
      <p className="lead">{content.test.items(1).length} {words.lead} Notes, references and formulas are locked until you submit.</p>
      <p>Aim for {percent(masteryThreshold)}. Afterwards you get a study plan that covers only what you missed.</p>
      <fieldset className="choices">
        <legend>Time</legend>
        <label><input type="radio" name="timed" checked={timed} onChange={() => setTimed(true)} />{suggestedMinutes} minutes</label>
        <label><input type="radio" name="timed" checked={!timed} onChange={() => setTimed(false)} />No limit</label>
      </fieldset>
      <div className="row"><button className="primary" onClick={start}>Start test</button></div>
      {past.length > 0 && (
        <section>
          <h2>Earlier tests</h2>
          <ul className="past">{past.slice(0, 8).map((e) => <li key={e.id}><time>{new Date(e.submittedAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}</time> <strong>{percent(e.score)}</strong></li>)}</ul>
        </section>
      )}
    </div>
  );
}

const unreadable = (e: Exercise, a: Answer | undefined) => !isBlank(a) && grade(e.answer, a!).status === 'invalid';

function Running({ content, items, exam }: { content: TestPaper; items: Exercise[]; exam: Exam }) {
  const [at, setAt] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [saving, setSaving] = useState(false);
  useStudySession('exam');
  const exercise = items[at]!;
  const left = exam.limitMs === null ? null : exam.startedAt + exam.limitMs - now;

  const submit = () => {
    setSaving(true);
    const results = items.map((e, i): GradeResult => (isBlank(exam.answers[i]) ? { status: 'incorrect', message: 'Left blank.' } : grade(e.answer, exam.answers[i]!)));
    const diagnosis = diagnose(content, items, results);
    const perItem = Math.round((Date.now() - exam.startedAt) / items.length);
    run(async () => {
      try {
        await api.submitExam({
          unitId: exam.unitId, seed: exam.seed, timeLimitMs: exam.limitMs, startedAt: exam.startedAt, score: diagnosis.score,
          diagnosis: diagnosis.skills.map(({ skill, right, total }) => ({ skillId: skill.id, right, total })),
          items: items.map((e, i) => ({
            exerciseId: e.id, lessonId: e.lessonId, seed: e.seed ?? null, answer: String(exam.answers[i] ?? ''), correct: results[i]!.status === 'correct',
            hintsUsed: 0, durationMs: perItem, skillIds: [e.skillId],
          })).filter((_, i) => results[i]!.status !== 'ungraded'),
        });
        await useApp.getState().loadProgress();
      } catch (e) {
        useApp.getState().notify('error', `The result could not be saved: ${errorText(e)}`);
      }
      update({ report: { results, diagnosis, lateBy: 0 } });
    });
  };

  const expired = left !== null && left <= 0;
  useEffect(() => {
    if (exam.limitMs === null) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [exam.limitMs]);
  // Time is up: hand in whatever is there, once, even if this view mounts when time has already run out.
  const handedIn = useRef(false);
  const latest = useRef(submit);
  useEffect(() => { latest.current = submit; });
  useEffect(() => {
    if (!expired || saving || handedIn.current) return;
    handedIn.current = true;
    latest.current();
  }, [expired, saving]);

  const blank = items.flatMap((_, i) => (isBlank(exam.answers[i]) ? [i + 1] : []));
  const unread = items.flatMap((e, i) => (unreadable(e, exam.answers[i]) ? [i + 1] : []));
  return (
    <div className="practice">
      <nav aria-label="Test problems" className="problem-list">
        {left !== null && <p className="clock" role="timer" data-low={left < 300_000 || undefined}>{clock(left)}</p>}
        <div className="dots">
          {items.map((e, i) => (
            <button key={e.id + i} data-state={isBlank(exam.answers[i]) ? 'not tried' : 'answered'} aria-current={i === at ? 'true' : undefined}
              aria-label={`Problem ${i + 1}, ${isBlank(exam.answers[i]) ? 'blank' : 'answered'}`} onClick={() => setAt(i)}>{i + 1}</button>
          ))}
        </div>
      </nav>
      <section className="problem">
        <h2>Problem {at + 1} of {items.length}</h2>
        <p className="prompt"><Rich text={exercise.prompt} display /></p>
        <AnswerInput key={at} exercise={exercise} value={exam.answers[at]} onChange={(a) => update({ answers: { ...exam.answers, [at]: a } })}
          onSubmit={() => setAt(Math.min(items.length - 1, at + 1))} />
        <div className="row">
          <button disabled={at === 0} onClick={() => setAt(at - 1)}>Previous</button>
          <button disabled={at === items.length - 1} onClick={() => setAt(at + 1)}>Next</button>
          <span className="spacer" />
          {!confirming && <button className="primary" onClick={() => setConfirming(true)}>Submit test</button>}
        </div>
        {confirming && (
          <div className="callout">
            <p>
              {blank.length > 0 && `Still blank: ${blank.join(', ')}. `}
              {unread.length > 0 && `Cannot be read, so would count as wrong: ${unread.join(', ')}. `}
              {!blank.length && !unread.length && 'Every problem has an answer. '}You cannot change answers after submitting.
            </p>
            <div className="row">
              <button className="primary" disabled={saving} onClick={submit}>Submit now</button>
              <button onClick={() => setConfirming(false)}>Keep working</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function clock(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function Report({ words, content, items, exam, report }: { words: Words; content: TestPaper; items: Exercise[]; exam: Exam; report: NonNullable<Exam['report']> }) {
  const { diagnosis, results } = report;
  const passed = diagnosis.score >= content.test.masteryThreshold;
  const booksDir = useApp((s) => s.settings.booksDir);
  return (
    <div className="report">
      <p className="score"><strong>{percent(diagnosis.score)}</strong> {diagnosis.right} of {diagnosis.graded} correct</p>
      <p className="lead">{!diagnosis.plan.length ? words.id === READINESS_ID ? 'You are ready for Calculus 1. Everything here is solid.' : 'Everything here is solid. Nothing to restudy.' : passed ? words.passed : words.failed}</p>

      {diagnosis.plan.length > 0 && (
        <section>
          <h2>Your study plan</h2>
          <ol className="plan">
            {diagnosis.plan.map(({ lesson, weak, books, videos }) => (
              <li key={lesson.id}>
                <h3><a href={href.lesson(lesson.id)}>{lesson.title}</a></h3>
                <ul>{weak.map(({ skill, right, total }) => <li key={skill.id}>{skill.title}: {right} of {total}. Look again at {skill.visualConcept}.</li>)}</ul>
                <div className="row">
                  <a className="button" href={href.lesson(lesson.id, 2)}>Reread the concept</a>
                  <a className="button" href={href.lesson(lesson.id, 4)}>Practice again</a>
                  {books.map((b) => <button key={b.id} disabled={!booksDir} title={b.studyTip} onClick={() => run(() => api.openReader(b.bookId, b.pdfPageStart))}>{findBook(b.bookId)?.short}: {b.section}</button>)}
                  {videos.map((v) => <button key={v.id} onClick={() => run(() => api.openLink(`https://www.youtube.com/results?search_query=${encodeURIComponent(v.searchQueryFallback)}`))}>Find lecture: {v.recommendedLectureTitle}</button>)}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
      <section>
        <h2>By skill</h2>
        <table className="skills">
          <thead><tr><th>Skill</th><th>Picture behind it</th><th>Correct</th></tr></thead>
          <tbody>{diagnosis.skills.map(({ skill, right, total }) => <tr key={skill.id}><td>{skill.title}</td><td>{skill.visualConcept}</td><td>{right} of {total}</td></tr>)}</tbody>
        </table>
      </section>
      <section>
        <h2>Every problem</h2>
        <ol className="reviewed">
          {items.map((e, i) => {
            const r = results[i]!;
            return (
              <li key={i}>
                <details>
                  <summary><span className={`verdict ${r.status}`}>{r.status === 'correct' ? 'Correct' : r.status === 'ungraded' ? 'Not scored' : 'Missed'}</span> <span>{i + 1}. <Rich text={e.prompt} /></span></summary>
                  {typeof exam.answers[i] === 'string' && <p>You wrote <code>{exam.answers[i]}</code>. {r.message}</p>}
                  <p>Answer: <AnswerKey answer={e.answer} /></p>
                  <Solution exercise={e} />
                </details>
              </li>
            );
          })}
        </ol>
      </section>
      <div className="row"><button className="primary" onClick={() => useExam.setState({ exam: null })}>Take another test</button></div>
    </div>
  );
}
