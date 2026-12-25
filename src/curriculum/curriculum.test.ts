import katex from 'katex';
import { describe, expect, it } from 'vitest';
import type { AnimationScene, AnswerSpec, Exercise, Unit } from '../types/curriculum';
import { draw } from '../engine/primitives';
import { Viewport } from '../engine/viewport';
import { grade, type Answer } from '../math/grader';
import { previewTex } from '../math/preview';
import { expandCues } from '../theme/cueTex';
import bookIndex from '../../docs/BOOK_INDEX.json';
import type { Problem, Template, UnitParts } from './authoring';
import { disagreement } from './check';
import { LECTURES } from './lectures';
import { UNITS } from './outline';

const units = import.meta.glob<{ default: Unit }>('./*/unit*/index.ts');
const sources = import.meta.glob<{ exercises: UnitParts['exercises'] }>('./*/unit*/exercises.ts');
const only = process.env.UNIT;
const paths = Object.keys(units).filter((p) => !only || p.includes(only));

/** What a student would type for the canonical answer. */
function canonicalAnswer(a: AnswerSpec): Answer {
  switch (a.kind) {
    case 'choice': return a.correct;
    case 'proof-order': return a.steps.map((_, i) => i);
    case 'solution-set': return a.canonical.length ? a.canonical.map((c) => (a.period ? `${c} + (${a.period})n` : c)).join(', ') : 'no solution';
    case 'tuple': return `(${a.canonical.join(', ')})`;
    case 'expression': return a.upToConstant && !/\bC\b/.test(a.canonical) ? `${a.canonical} + C` : a.canonical;
    default: return a.canonical;
  }
}

const BANNED = /\b(TODO|FIXME|placeholder|lorem|NaN)\b|\S(?<![\"“(])undefined|\[object/;
const badTex: string[] = [];
function tex(where: string, src: string) {
  try {
    katex.renderToString(expandCues(src), { throwOnError: true, strict: false, trust: true, macros: { '\\cue': '\\htmlClass{cue-#1}{\\htmlData{term=#2}{#3}}' } });
  } catch (e) { badTex.push(`${where}: ${src} — ${(e as Error).message}`); }
  if (expandCues(src).includes('@')) badTex.push(`${where}: unknown color code in ${src}`);
  if (/- -|\+ -|--|\+ \+|NaN|Infinity|[^ {]undefined|\[object/.test(src)) badTex.push(`${where}: sloppy signs in ${src}`);
}
function rich(where: string, src: string) {
  const parts = src.split('$');
  if (parts.length % 2 === 0) badTex.push(`${where}: unbalanced $ in ${src}`);
  parts.forEach((p, i) => (i % 2 ? tex(where, p) : /[\\{}^]/.test(p) && badTex.push(`${where}: math outside $ in ${src}`)));
  if (BANNED.test(src)) badTex.push(`${where}: ${src}`);
}

function checkExercise(e: Exercise, where = e.id) {
  rich(where, e.prompt);
  e.hints.forEach((h) => rich(where, h));
  e.solution.forEach((s) => { tex(where, s.tex); rich(where, s.why); });
  if (!e.solution.length) badTex.push(`${where}: no solution`);
  const a = e.answer;
  if (a.kind === 'choice') {
    a.options.forEach((o) => rich(where, o));
    if (new Set(a.options).size !== a.options.length || a.options.length < 3) badTex.push(`${where}: repeated or too few options: ${a.options.join(' | ')}`);
  } else if (a.kind === 'proof-order') [...a.steps, ...a.distractors].forEach((s) => rich(where, s));
  else (typeof a.canonical === 'string' ? [a.canonical] : a.canonical).forEach((c) => tex(where, previewTex(c)));
  const r = grade(a, canonicalAnswer(a));
  if (r.status !== 'correct') badTex.push(`${where}: canonical answer ${JSON.stringify(canonicalAnswer(a))} graded ${r.status}: ${r.message}`);
}

function checkScene(s: AnimationScene) {
  const view = Viewport.fit(s.viewport, 640, 420);
  const states = ([Object.fromEntries(s.params.map((p) => [p.id, p.initial])), ...s.keyframes.map((k) => ({ ...Object.fromEntries(s.params.map((p) => [p.id, p.initial])), ...k.params })),
    ...s.params.flatMap((p) => [p.min, (p.min + p.max) / 2, p.max].map((v) => ({ ...Object.fromEntries(s.params.map((q) => [q.id, q.initial])), [p.id]: v })))]) as Record<string, number>[];
  for (const st of states) {
    const els = s.elements(st);
    const ids = els.map((e) => e.id);
    if (new Set(ids).size !== ids.length) badTex.push(`${s.id}: repeated element ids ${ids.join(' ')}`);
    els.forEach((e) => draw(e, view));
    s.handles.forEach((h) => h.position(st));
  }
  for (const k of s.keyframes) for (const [id, v] of Object.entries(k.params)) {
    const p = s.params.find((q) => q.id === id);
    if (!p || v! < p.min || v! > p.max) badTex.push(`${s.id}: keyframe ${k.at} sets ${id} = ${v}`);
  }
  s.params.forEach((p) => tex(s.id, p.labelTex));
  s.readouts?.forEach((r) => tex(s.id, r.labelTex));
}

/** Every highlighted term must exist in the picture it belongs to. */
const terms = (src: string) => [...expandCues(src).matchAll(/\\cue\{\w+\}\{([\w-]+)\}/g)].map((m) => m[1]!).filter((x) => !['input', 'output', 'slope', 'area', 'alert', 'neutral'].includes(x));
const groups = (s: AnimationScene, state: Record<string, number>) => new Set(s.elements({ ...Object.fromEntries(s.params.map((p) => [p.id, p.initial])), ...state }).filter((e) => (e.opacity ?? 1) > 0.01).map((e) => e.id.split('.')[0]!));

it('every unit in the outline has content', () => {
  if (process.env.PARTIAL || only) return;
  expect(paths.length).toBe(UNITS.length);
});

describe.each(paths)('%s', (path) => {
  it('is complete, consistent and correct', async () => {
    badTex.length = 0;
    const unit = (await units[path]!()).default;
    const outline = UNITS.find((u) => u.id === unit.id)!;
    expect(unit.lessons.map((l) => l.id)).toEqual(outline.lessons.map((l) => l.id));
    const skills = new Set(unit.skills.map((s) => s.id));

    for (const l of unit.lessons) {
      const { tier1, tier2, tier3 } = l.exercises;
      expect([l.id, tier1.length, tier2.length, tier3.length]).toEqual([l.id, 4, 6, 3]);
      const all = [...tier1, ...tier2, ...tier3];
      expect(new Set(all.map((e) => e.prompt)).size, `${l.id} repeats a problem`).toBe(13);
      expect(['proof-order', 'choice'], `${l.id} must end with a proof or synthesis problem`).toContain(tier3[2].answer.kind);
      all.forEach((e) => { checkExercise(e); expect(skills, e.id).toContain(e.skillId); });
      expect(l.examples.length).toBeGreaterThanOrEqual(2);
      expect(l.concept.steps.length).toBeGreaterThanOrEqual(3);
      expect(l.concept.pitfalls.length).toBeGreaterThanOrEqual(1);
      expect(l.formulas.length).toBeGreaterThanOrEqual(1);
      rich(l.id, l.summary); rich(l.id, l.connection.text); tex(l.id, l.connection.tex);
      l.formulas.forEach((f) => tex(l.id, f.tex));
      for (const s of l.concept.steps) {
        tex(l.id, s.tex); rich(l.id, s.text);
        const there = groups(l.scene, (s.params ?? {}) as Record<string, number>);
        [...terms(s.tex), ...(s.highlight ?? [])].forEach((x) => there.has(x) || badTex.push(`${l.id}: step ${s.tex} points at missing ${x}`));
        for (const [id, v] of Object.entries(s.params ?? {})) { const p = l.scene.params.find((q) => q.id === id); if (!p || v! < p.min || v! > p.max) badTex.push(`${l.id}: step sets ${id} = ${v}`); }
      }
      const g = l.guidedReading;
      if (!g) throw new Error(`${l.id} has no guided reading`);
      const { formalStatement: rule, solvingStrategy: how } = g;
      expect(rule?.hypotheses.length, `${l.id}: the rule states no conditions`).toBeGreaterThanOrEqual(1);
      expect(how.steps.length, l.id).toBeGreaterThanOrEqual(3);
      expect(how.spivakInsight, l.id).toBeTruthy();
      if (!l.id.startsWith('calc1')) expect(g.calc1Bridge, `${l.id} does not say where Calculus 1 uses it`).toBeTruthy();
      const prose = [g.intuition, ...rule!.hypotheses, ...how.steps, how.spivakInsight!, ...(g.calc1Bridge ? [g.calc1Bridge] : [])];
      prose.forEach((x) => rich(`${l.id} reading`, x)); tex(`${l.id} reading`, rule!.conclusion);
      expect(prose.join(' ').split(/\s+/).length, `${l.id}: guided reading is too short`).toBeGreaterThanOrEqual(80);
      l.concept.pitfalls.forEach((p) => { tex(l.id, p.wrongTex); tex(l.id, p.rightTex); rich(l.id, p.why); rich(l.id, p.counterexample); });
      expect(l.scene.keyframes.length, l.id).toBeGreaterThanOrEqual(2);
      expect(l.scene.params.length, l.id).toBeGreaterThanOrEqual(1);
      checkScene(l.scene);
      const anywhere = new Set([...l.scene.keyframes.map((k) => k.params), ...l.concept.steps.map((s) => s.params ?? {})].flatMap((p) => [...groups(l.scene, p as Record<string, number>)]));
      terms(l.connection.tex).forEach((x) => anywhere.has(x) || badTex.push(`${l.id}: connection points at missing ${x}`));
      for (const ex of l.examples) {
        rich(ex.id, ex.prompt); checkScene(ex.scene);
        ex.steps.forEach((s, i) => {
          tex(ex.id, s.tex); rich(ex.id, s.why);
          const there = groups(ex.scene, { s: i + 1 });
          terms(s.tex).forEach((x) => there.has(x) || badTex.push(`${ex.id}: step ${i + 1} points at missing ${x}`));
        });
        expect(ex.steps.length).toBeGreaterThanOrEqual(2);
      }
    }

    for (const s of skills) expect(unit.generators.some((g) => g.skillId === s), `${s} has no generator, so it cannot be reviewed`).toBe(true);
    for (const g of unit.generators) for (let seed = 1; seed <= 24; seed++) {
      expect(g.generate(seed)).toEqual(g.generate(seed));
      checkExercise(g.generate(seed), `${g.id}#${seed}`);
    }
    for (const seed of [1, 2, 77]) {
      const items = unit.test.items(seed);
      expect(items.length).toBeGreaterThanOrEqual(15);
      expect(items.length).toBeLessThanOrEqual(20);
      expect(new Set(items.map((e) => e.lessonId)).size).toBe(unit.lessons.length);
      expect(new Set(items.map((e) => e.prompt)).size, 'the unit test repeats a problem').toBe(items.length);
    }

    const pages = bookIndex.books as unknown as Record<string, { pdfPages: number }>;
    for (const b of unit.references.books) {
      expect(b.pdfPageStart, b.id).toBeGreaterThanOrEqual(1);
      expect(b.pdfPageStart, b.id).toBeLessThanOrEqual(pages[b.bookId]!.pdfPages);
    }
    for (const l of unit.lessons) {
      expect(unit.references.books.some((b) => b.lessonIds.includes(l.id)), `${l.id} has no book`).toBe(true);
      expect(unit.references.videos.some((v) => v.lessonIds.includes(l.id)), `${l.id} has no lecture`).toBe(true);
    }
    unit.references.books.forEach((b) => rich(b.id, b.studyTip));
    unit.references.videos.forEach((v) => rich(v.id, v.whyWatch));
    for (const v of unit.references.videos) expect(LECTURES[v.playlistId], `${v.id}: no such lecture`).toContain(v.recommendedLectureTitle);
    expect([...new Set(badTex)].slice(0, 25)).toEqual([]);
  }, 60_000);

  it('answers survive an independent recomputation', async () => {
    const { exercises } = await sources[path.replace('index.ts', 'exercises.ts')]!();
    const wrong: string[] = [];
    let checked = 0;
    const run = (where: string, d: ReturnType<Template['sample']>) => {
      if (!d.check) return;
      const list = (Array.isArray(d.check) && Array.isArray(d.check[0]) ? d.check : [d.check]) as Parameters<typeof disagreement>[1][];
      for (const c of list) { checked++; const w = disagreement(d.a, c); if (w) wrong.push(`${where}: ${d.q} → ${w}`); }
    };
    for (const [slug, set] of Object.entries(exercises)) {
      set.tiers.flat().forEach((p: Problem, i) => run(`${slug} #${i + 1}`, p.draft));
      for (const [name, f] of Object.entries(set.families)) for (let seed = 1; seed <= 16; seed++) run(`${slug}/${name}#${seed}`, f.sample(seed));
    }
    expect(checked).toBeGreaterThan(40);
    expect(wrong.slice(0, 25)).toEqual([]);
  }, 60_000);
});
