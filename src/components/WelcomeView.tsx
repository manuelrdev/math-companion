import { useState } from 'react';
import { firstLesson, LESSON_COUNT, SUBJECTS, subjectTitle, UNITS } from '../curriculum/outline';
import { api } from '../platform/api';
import { href } from '../platform/route';
import { run, useApp } from '../platform/store';
import type { SubjectId } from '../types/curriculum';
import { ThemeChoice } from './SettingsView';

const TAGLINES: Record<SubjectId, string> = {
  algebra: 'Intervals, exponents, factoring, functions, logarithms and conics.',
  trig: 'Radians, the unit circle, waves, identities, polar curves and vectors.',
  calc1: 'Limits, derivatives, related rates, optimization and integrals.',
};

const PILLARS = [
  ['See the picture first', 'Every lesson opens with a picture you can move, so the idea comes before the formula.'],
  ['Follow linked steps', 'Colors and point shapes match between formulas and graphs. Point at a term to find it in the picture.'],
  ['Practice with feedback', '13 problems per lesson, with hints, a scratchpad and new versions. Any equivalent answer counts.'],
  ['Test, then review', 'Tests without notes find the gaps. Short reviews keep earlier lessons fresh.'],
] as const;

export function WelcomeView() {
  const { booksDir, preferredSubject } = useApp((s) => s.settings);
  const setSetting = useApp((s) => s.setSetting);
  const [setup, setSetup] = useState(false);
  const [subject, setSubject] = useState<SubjectId>(preferredSubject ?? 'algebra');

  const finish = (to: string) => {
    window.location.hash = to;
    run(async () => {
      if (setup) await setSetting('preferredSubject', subject);
      await setSetting('welcomeSeen', true);
    });
  };

  if (!setup) {
    return (
      <div className="page wide welcome">
        <h1>Welcome to Math Companion</h1>
        <p className="lead">Learn Algebra, Trigonometry and Calculus 1 by moving things: pictures first, then worked examples, practice and tests.</p>
        <ol className="cards">
          {PILLARS.map(([title, body]) => <li key={title} className="card"><h2>{title}</h2><p className="muted">{body}</p></li>)}
        </ol>
        <div className="row">
          <button className="primary" onClick={() => setSetup(true)}>Set up my study space</button>
          <button onClick={() => finish(href.guide)}>Read the study guide</button>
          <button onClick={() => finish(href.home)}>Skip to the lessons</button>
        </div>
      </div>
    );
  }
  return (
    <div className="page wide welcome">
      <h1>Set up your study space</h1>
      <section>
        <h2>Where would you like to start?</h2>
        <p className="muted">All {UNITS.length} units and {LESSON_COUNT} lessons stay open, so you can switch at any time.</p>
        <div className="cards" role="radiogroup" aria-label="Starting subject">
          {SUBJECTS.map((s) => (
            <label key={s.id} className="card subject-choice">
              <input type="radio" name="subject" className="sr-only" checked={subject === s.id} onChange={() => setSubject(s.id)} />
              <strong>{s.title}</strong>
              <small>{UNITS.filter((u) => u.subject === s.id).length} units</small>
              <span className="muted">{TAGLINES[s.id]}</span>
            </label>
          ))}
        </div>
      </section>
      <section>
        <h2>Appearance</h2>
        <ThemeChoice />
      </section>
      <section>
        <h2>Textbooks (optional)</h2>
        <p className="muted">If you own the textbook PDFs, choose their folder and lessons can open the exact page. You can do this later in Settings.</p>
        <div className="row">
          <button onClick={() => run(async () => {
            const dir = await api.pickFolder();
            if (dir) await setSetting('booksDir', dir);
          })}>{booksDir ? 'Change folder' : 'Choose folder'}</button>
          {booksDir && <code>{booksDir}</code>}
        </div>
      </section>
      <div className="row">
        <button onClick={() => setSetup(false)}>Back</button>
        <span className="spacer" />
        <button onClick={() => finish(href.guide)}>Read the study guide</button>
        <button className="primary" onClick={() => finish(href.lesson(firstLesson(subject).id))}>Start {subjectTitle(subject)} lesson 1</button>
      </div>
    </div>
  );
}
