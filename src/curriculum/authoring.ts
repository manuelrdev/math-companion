import type { CueId } from '../theme/cues';
import type {
  AnimationScene, AnswerSpec, ConceptStep, Exercise, Formula, GuidedReading, HandleSpec, Keyframe, Lesson, LessonExercises, LessonId, ParamSpec,
  ParamValues, Pitfall, ProblemGenerator, RichText, SceneElement, Unit, UnitId, Vec2, ViewportSpec, WorkedExample,
} from '../types/curriculum';
export type { SceneElement } from '../types/curriculum';
import { PLAYLIST_URLS, type BookId, type BookReference, type PlaylistId } from '../types/references';
import { compile } from '../math/evaluate';
import { parse } from '../math/parser';
import { previewTex } from '../math/preview';
import { seeded, type Rng } from '../math/random';
import { BOOKS, READINGS } from './books';
import { findUnit } from './outline';
import type { Check } from './check';

/** TeX and rich text without doubled backslashes. */
export const t = String.raw;

// ------------------------------------------------------------- small helpers

/** Typesets plain math input: tx('x^2/2') is \frac{x^{2}}{2}. */
export const tx = (src: string | number) => previewTex(String(src));

type Fn = (x: number) => number;
export const F = (src: string, v = 'x'): Fn => { const run = compile(parse(src)); return (x) => run({ [v]: x }); };
const fnOf = (f: string | Fn): Fn => (typeof f === 'string' ? F(f) : f);

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
/** n/d in lowest terms, as math input. */
export function fr(n: number, d = 1): string {
  const g = gcd(n, d) * Math.sign(d);
  return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`;
}
/** "+ 3" or "- 3", for joining a term to what comes before. */
export const sg = (n: number) => `${n < 0 ? '-' : '+'} ${Math.abs(n)}`;
/** Coefficients from the highest power down, as math input. */
export function poly(coefficients: readonly number[], v = 'x'): string {
  const degree = coefficients.length - 1;
  const out = coefficients.reduce((s, c, i) => {
    if (c === 0) return s;
    const p = degree - i;
    const size = Math.abs(c) === 1 && p > 0 ? '' : String(Math.abs(c));
    const term = p === 0 ? size : `${size}${v}${p === 1 ? '' : `^${p}`}`;
    return s ? `${s} ${c < 0 ? '-' : '+'} ${term}` : `${c < 0 ? '-' : ''}${term}`;
  }, '');
  return out || '0';
}
/** (x - r), or x when r is 0. */
export const root = (r: number, v = 'x') => (r === 0 ? v : `(${v} ${sg(-r)})`);

export { gcd };

// ------------------------------------------------------------------ answers

export const ex = (canonical: string, more: Partial<Extract<AnswerSpec, { kind: 'expression' }>> = {}): AnswerSpec =>
  ({ kind: 'expression', canonical, variables: ['x'], ...more });
export const num = (canonical: string | number, tolerance?: number): AnswerSpec =>
  ({ kind: 'number', canonical: String(canonical), ...(tolerance !== undefined && { tolerance }) });
/** An exact number that must be written in simplest form, such as 3sqrt(2). */
export const val = (canonical: string, form: 'simplified' | 'rationalized' = 'simplified'): AnswerSpec => ex(canonical, { variables: [], form });
export const eqn = (canonical: string, variables = ['x', 'y']): AnswerSpec => ({ kind: 'equation', canonical, variables });
export const set = (canonical: (string | number)[], period?: string): AnswerSpec =>
  ({ kind: 'solution-set', canonical: canonical.map(String), ...(period && { period }) });
export const iv = (canonical: string): AnswerSpec => ({ kind: 'interval', canonical });
export const tup = (...canonical: (string | number)[]): AnswerSpec => ({ kind: 'tuple', canonical: canonical.map(String) });
/** The right option goes first; options are shuffled when the exercise is built. */
export const pick = (right: RichText, ...wrong: RichText[]): AnswerSpec => ({ kind: 'choice', options: [right, ...wrong], correct: 0 });
/** Steps in order; distractors do not belong in the proof. */
export const proof = (steps: RichText[], distractors: RichText[]): AnswerSpec => ({ kind: 'proof-order', steps, distractors });

// ------------------------------------------------------------------- scenes

type Extra = { label?: string; opacity?: number; dashed?: boolean };
type P2 = readonly [number, number];
const more = (o: string | Extra | undefined): Extra => (typeof o === 'string' ? { label: o } : o ?? {});

export const el = {
  fn: (id: string, cue: CueId, f: string | Fn, o?: string | Extra & { domain?: Vec2; breaks?: number[] }): SceneElement =>
    ({ id, cue, type: 'function', f: fnOf(f), ...more(o) }),
  par: (id: string, cue: CueId, at: (t: number) => Vec2, range: P2, o?: string | Extra): SceneElement => ({ id, cue, type: 'parametric', at, t: range, ...more(o) }),
  pt: (id: string, cue: CueId, at: P2, o?: string | Extra): SceneElement => ({ id, cue, type: 'point', at, style: 'closed', ...more(o) }),
  hole: (id: string, cue: CueId, at: P2, o?: string | Extra): SceneElement => ({ id, cue, type: 'point', at, style: 'open', ...more(o) }),
  seg: (id: string, cue: CueId, from: P2, to: P2, o?: string | Extra): SceneElement => ({ id, cue, type: 'segment', from, to, ...more(o) }),
  line: (id: string, cue: CueId, from: P2, to: P2, o?: string | Extra): SceneElement => ({ id, cue, type: 'line', from, to, ...more(o) }),
  vec: (id: string, cue: CueId, from: P2, to: P2, o?: string | Extra): SceneElement => ({ id, cue, type: 'vector', from, to, ...more(o) }),
  poly: (id: string, cue: CueId, points: readonly P2[], o?: string | Extra & { filled?: boolean }): SceneElement => ({ id, cue, type: 'polygon', points, filled: true, ...more(o) }),
  rect: (id: string, cue: CueId, x: number, y: number, w: number, h: number, o?: string | Extra & { filled?: boolean }): SceneElement =>
    el.poly(id, cue, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], o),
  area: (id: string, cue: CueId, upper: string | Fn, lower: string | Fn, x: P2, o?: string | Extra): SceneElement =>
    ({ id, cue, type: 'area', upper: fnOf(upper), lower: fnOf(lower), x, ...more(o) }),
  band: (id: string, cue: CueId, axis: 'x' | 'y', range: P2, o?: string | Extra): SceneElement => ({ id, cue, type: 'band', axis, range, ...more(o) }),
  asym: (id: string, axis: 'x' | 'y', at: number, o?: string | Extra): SceneElement => ({ id, cue: 'alert', type: 'asymptote', axis, at, ...more(o) }),
  arc: (id: string, cue: CueId, center: P2, radius: number, angle: P2, o?: string | Extra): SceneElement => ({ id, cue, type: 'arc', center, radius, angle, ...more(o) }),
  circle: (id: string, cue: CueId, [cx, cy]: P2, r: number, o?: string | Extra): SceneElement =>
    ({ id, cue, type: 'parametric', at: (a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)], t: [0, 2 * Math.PI], ...more(o) }),
  txt: (id: string, cue: CueId, at: P2, text: string): SceneElement => ({ id, cue, type: 'text', at, text }),
  riemann: (id: string, cue: CueId, f: string | Fn, x: P2, n: number, rule: Extract<SceneElement, { type: 'riemann' }>['rule'] = 'left'): SceneElement =>
    ({ id, cue, type: 'riemann', f: fnOf(f), x, n, rule }),
};

type View = readonly [x0: number, x1: number, y0: number, y1: number];
interface ViewOptions { plane?: ViewportSpec['plane']; pi?: boolean; equal?: boolean }
const viewport = ([x0, x1, y0, y1]: View, o: ViewOptions): ViewportSpec =>
  ({ plane: o.plane ?? 'cartesian', x: [x0, x1], y: [y0, y1], xTicks: o.pi ? 'pi' : 'decimal', equalAspect: o.equal ?? o.plane === 'polar' });

type Slider = readonly [labelTex: string, min: number, max: number, step: number, initial: number, cue: CueId, format?: ParamSpec['format']];
type Frame = readonly [at: number, caption: string, params: Record<string, number>, ease?: Keyframe['ease']];
type Drag = readonly [id: string, label: string, cue: CueId, position: (p: ParamValues) => Vec2, onDrag: HandleSpec['onDrag']];

export interface SceneDef extends ViewOptions {
  title: string;
  desc: string;
  view: View;
  params: Record<string, Slider>;
  drag?: Drag[];
  frames: Frame[];
  draw: (p: Record<string, number>) => (SceneElement | false | null)[];
  readouts?: (readonly [tex: string, cue: CueId, value: (p: Record<string, number>) => number])[];
}

const present = <T>(xs: (T | false | null)[]): T[] => xs.filter((x): x is T => Boolean(x));

export function scene(id: string, d: SceneDef): AnimationScene {
  return {
    id, title: d.title, description: d.desc, viewport: viewport(d.view, d),
    params: Object.entries(d.params).map(([pid, [labelTex, min, max, step, initial, cue, format]]) =>
      ({ id: pid, labelTex, min, max, step, initial, cue, ...(format && { format }) })),
    handles: (d.drag ?? []).map(([hid, label, cue, position, onDrag]) => ({ id: hid, label, cue, position, onDrag })),
    keyframes: d.frames.map(([at, caption, params, ease], i) => ({ id: `k${i}`, at, caption, params, ease: ease ?? 'cubic-in-out' })),
    elements: (p) => present(d.draw(p)),
    ...(d.readouts && { readouts: d.readouts.map(([labelTex, cue, value]) => ({ labelTex, cue, value: (p) => value(p) })) }),
  };
}

/** A picture revealed along with the steps of an example: each part appears at its step, and may leave at another. */
type Part = readonly [from: number | readonly [from: number, until: number], ...elements: SceneElement[]];
export interface Figure extends ViewOptions { view: View; parts: Part[] }
export const fig = (view: View, parts: Part[], o: ViewOptions = {}): Figure => ({ view, parts, ...o });

function figureScene(id: string, title: string, steps: number, f: Figure): AnimationScene {
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  return {
    id, title, description: title, viewport: viewport(f.view, f), handles: [], keyframes: [],
    params: [{ id: 's', labelTex: 's', min: 0, max: steps, step: 1, initial: 0, cue: 'neutral', hidden: true }],
    elements: ({ s }) => f.parts.flatMap(([when, ...elements]) => {
      const [from, until] = typeof when === 'number' ? [when, Infinity] : when;
      const opacity = clamp(s! - from + 1) * clamp(until - s!);
      return elements.map((e) => ({ ...e, opacity: (e.opacity ?? 1) * opacity }));
    }),
  };
}

// ---------------------------------------------------------------- exercises

export interface Draft {
  q: RichText;
  a: AnswerSpec;
  /** A conceptual nudge, then the first step. */
  h: readonly [RichText, RichText];
  s: readonly (readonly [tex: string, why: RichText])[];
  /** Recomputes the answer in a different way. Run by the curriculum tests. */
  check?: Check | Check[];
}

export interface Problem { skill: string; draft: Draft; template?: Template }
export interface Template { skill: string; sample: (seed: number) => Draft }
export type Family<A extends unknown[]> = ((...args: A) => Problem) & Template;

/** A kind of problem: `make` picks fresh numbers, `build` writes the problem for them. */
export function family<A extends [] | unknown[]>(skill: string, make: (r: Rng) => A, build: (...args: A) => Draft): Family<A> {
  const self: Family<A> = Object.assign(
    (...args: A): Problem => ({ skill, draft: build(...args), template: self }),
    { skill, sample: (seed: number) => build(...make(seeded(seed))) },
  );
  return self;
}
/** A single problem, with no generated variants. */
export const one = (skill: string, draft: Draft): Problem => ({ skill, draft });
/** A set of fixed problems on one idea; "similar" picks another from the set. */
export function bank(skill: string, drafts: readonly Draft[]): Family<[number]> {
  return family(skill, (r) => [r.int(0, drafts.length - 1)], (i) => drafts[i]!);
}

export interface ExerciseSet { families: Record<string, Template>; tiers: readonly [Problem[], Problem[], Problem[]] }

/** Fresh nonzero whole number. */
export const nz = (r: Rng, lo: number, hi: number): number => { for (;;) { const n = r.int(lo, hi); if (n !== 0) return n; } };

function finish(id: string, lessonId: LessonId, skillId: string, d: Draft, seed: number, more: Partial<Exercise>): Exercise {
  let { a } = d;
  if (a.kind === 'choice') {
    // Shuffled, but always the same way for the same problem.
    const r = seeded(seed);
    const order = a.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = r.int(0, i); [order[i], order[j]] = [order[j]!, order[i]!]; }
    a = { kind: 'choice', options: order.map((i) => (a as Extract<AnswerSpec, { kind: 'choice' }>).options[i]!), correct: order.indexOf(a.correct) };
  }
  return { id, lessonId, skillId, prompt: d.q, answer: a, hints: d.h, solution: d.s.map(([tex, why]) => ({ tex, why })), ...more };
}
const hash = (s: string) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);

// -------------------------------------------------------------------- units

export interface LessonText {
  summary: RichText;
  connection: readonly [tex: string, text: RichText];
  /** [tex, explanation, scene parameters?, highlighted elements?] */
  steps: (readonly [tex: string, text: RichText, params?: ConceptStep['params'], highlight?: string[]])[];
  /** [wrong, right, why, counterexample] */
  pitfalls: (readonly [string, string, RichText, RichText])[];
  formulas: (readonly [name: string, tex: string])[];
  /** Skill key → [title, picture to go back to] */
  skills: Record<string, readonly [string, string]>;
}
/** The guided reading of a lesson, in compact form. */
export interface ReadingText {
  idea: RichText;
  /** [title, what must hold, what follows] */
  rule?: readonly [title: string, hypotheses: RichText[], conclusion: string];
  solve: readonly [title: string, ...steps: RichText[]];
  /** A habit of careful proof that helps here. */
  insight?: RichText;
  /** Algebra and trigonometry only: where Calculus 1 uses this. */
  bridge?: RichText;
}
const guided = (r: ReadingText): GuidedReading => ({
  intuition: r.idea,
  ...(r.rule && { formalStatement: { title: r.rule[0], hypotheses: r.rule[1], conclusion: r.rule[2] } }),
  solvingStrategy: { title: r.solve[0], steps: r.solve.slice(1), ...(r.insight && { spivakInsight: r.insight }) },
  ...(r.bridge && { calc1Bridge: r.bridge }),
});

export interface ExampleDef { level: WorkedExample['level']; q: RichText; fig: Figure; steps: (readonly [badge: string, tex: string, why: RichText])[] }

export interface UnitReferences {
  /** [book, start of the section title, lessons, role, tip] — pages come from the verified index. */
  books: (readonly [BookId, string, string[], BookReference['role'], string])[];
  /** [playlist, topic to look for, lessons, why] */
  videos: (readonly [PlaylistId, string, string[], string])[];
}

export interface UnitParts {
  lessons: Record<string, LessonText>;
  visuals: Record<string, SceneDef>;
  examples: Record<string, ExampleDef[]>;
  exercises: Record<string, ExerciseSet>;
  /** "lesson/family", 15 to 20 of them. */
  test: { minutes: number; items: string[] };
  references: UnitReferences;
  readings?: Record<string, ReadingText>;
}

export function unit(id: UnitId, parts: UnitParts): Unit {
  const outline = findUnit(id)!;
  const lessonId = (slug: string): LessonId => {
    const lid: LessonId = `${id}.${slug}`;
    if (!outline.lessons.some((l) => l.id === lid)) throw new Error(`Unknown lesson ${lid}`);
    return lid;
  };
  const generators: ProblemGenerator[] = [];
  const generatorOf = new Map<Template, string>();
  for (const [slug, set] of Object.entries(parts.exercises)) for (const [name, template] of Object.entries(set.families)) {
    const lid = lessonId(slug);
    const gid = `${lid}.g.${name}`;
    generatorOf.set(template, gid);
    generators.push({ id: gid, lessonId: lid, skillId: `${lid}.${template.skill}`,
      generate: (seed) => finish(gid, lid, `${lid}.${template.skill}`, template.sample(seed), seed, { generatorId: gid, seed }) });
  }

  const lessons = outline.lessons.map(({ id: lid, title }): Lesson => {
    const slug = lid.slice(id.length + 1);
    const text = parts.lessons[slug]!;
    const tiers = parts.exercises[slug]!.tiers.map((tier, i) => tier.map((p, j) => {
      const eid = `${lid}.t${i + 1}.${j + 1}`;
      const gid = p.template && generatorOf.get(p.template);
      if (p.template && !gid) throw new Error(`${eid} uses a family that is not listed`);
      return finish(eid, lid, `${lid}.${p.skill}`, p.draft, hash(eid), gid ? { generatorId: gid } : {});
    }));
    return {
      id: lid, title, summary: text.summary, scene: scene(`${lid}.lab`, parts.visuals[slug]!),
      connection: { tex: text.connection[0], text: text.connection[1] },
      concept: {
        steps: text.steps.map(([tex, body, params, highlight]) => ({ tex, text: body, ...(params && { params }), ...(highlight && { highlight }) })),
        pitfalls: text.pitfalls.map(([wrongTex, rightTex, why, counterexample]): Pitfall => ({ wrongTex, rightTex, why, counterexample })),
      },
      ...(parts.readings?.[slug] && { guidedReading: guided(parts.readings[slug]) }),
      examples: parts.examples[slug]!.map((e, i) => ({
        id: `${lid}.e${i + 1}`, level: e.level, prompt: e.q, scene: figureScene(`${lid}.e${i + 1}`, `Example ${i + 1}`, e.steps.length, e.fig),
        steps: e.steps.map(([badge, tex, why]) => ({ badge, tex, why })),
      })),
      // The curriculum tests hold every lesson to 4, 6 and 3.
      exercises: { tier1: tiers[0], tier2: tiers[1], tier3: tiers[2] } as unknown as LessonExercises,
      formulas: text.formulas.map(([name, tex]): Formula => ({ name, tex })),
      skillIds: Object.keys(text.skills).map((k) => `${lid}.${k}`),
    };
  });

  const testFamilies = parts.test.items.map((path) => {
    const [slug, name] = path.split('/');
    const g = generators.find((x) => x.id === `${id}.${slug}.g.${name}`);
    if (!g) throw new Error(`Unknown test family ${path} in ${id}`);
    return g;
  });

  return {
    id, lessons, generators,
    skills: outline.lessons.flatMap((l) => Object.entries(parts.lessons[l.id.slice(id.length + 1)]!.skills)
      .map(([k, [title, visualConcept]]) => ({ id: `${l.id}.${k}`, title, visualConcept, lessonId: l.id }))),
    test: {
      suggestedMinutes: parts.test.minutes, masteryThreshold: 0.8,
      items(seed) {
        const seen = new Set<string>();
        return testFamilies.map((g, i) => {
          let e = g.generate(seed * 1000 + i);
          for (let k = 1; seen.has(e.prompt) && k < 50; k++) e = g.generate(seed * 1000 + i + 100 * k);
          seen.add(e.prompt);
          return e;
        });
      },
    },
    references: {
      books: parts.references.books.map(([bookId, start, slugs, role, studyTip]) => {
        const r = READINGS[id]!.find((x) => x.bookId === bookId && x.section.startsWith(start));
        if (!r) throw new Error(`No verified section “${start}” of ${bookId} for ${id}`);
        return {
          id: `${bookId}:${r.pdfPageStart}`, bookId, title: BOOKS.find((b) => b.id === bookId)!.title, chapter: /^[\d.§ ]*\d/.exec(r.section)?.[0].split('.')[0] ?? r.section,
          section: r.section, printedPages: r.printedStart ? `from ${r.printedStart}` : '', pdfPageStart: r.pdfPageStart, role, studyTip, lessonIds: slugs.map(lessonId),
        };
      }),
      videos: parts.references.videos.map(([playlistId, topic, slugs, whyWatch]) => ({
        id: `${playlistId}:${topic}`, playlistId, playlistUrl: PLAYLIST_URLS[playlistId], instructor: 'Professor Leonard',
        recommendedLectureTitle: topic, searchQueryFallback: `Professor Leonard ${topic}`, whyWatch, lessonIds: slugs.map(lessonId),
      })),
    },
  };
}

// ----------------------------------------------------------- TeX fragments

/** \lim with its arrow. */
export const lim = (at: string | number, side: '' | '+' | '-' = '', v = 'x') => t`\lim_{${v} \to ${at === 'inf' ? t`\infty` : at === '-inf' ? t`-\infty` : at}${side && `^{${side}}`}}`;
/** A piecewise rule from [formula, condition] rows, both in TeX. */
export const cases = (...rows: (readonly [string, string])[]) => t`\begin{cases}${rows.map(([f, c]) => t`${f} & ${c}`).join(t`\\[2pt]`)}\end{cases}`;
/** (ax + b) as math input. */
export const lin = (a: number, b: number, v = 'x') => (b === 0 && a === 1 ? v : `(${poly([a, b], v)})`);
/** Two different nonzero whole numbers. */
export const two = (r: Rng, lo: number, hi: number): [number, number] => { const a = nz(r, lo, hi); for (;;) { const b = nz(r, lo, hi); if (b !== a) return [a, b]; } };
/** Drops a coefficient of 1: co(1) is '', co(-1) is '-'. */
export const co = (n: number) => (n === 1 ? '' : n === -1 ? '-' : String(n));
/** Removes the largest square: √n = out·√in. */
export function root2(n: number): [out: number, inside: number] { let k = Math.floor(Math.sqrt(n)); while (n % (k * k)) k--; return [k, n / (k * k)]; }
/** out·√in as math input, leaving out a factor of 1. */
export const surd = (out: number, inside: number) => (inside === 1 ? `${out}` : `${co(out)}sqrt(${inside})`);
