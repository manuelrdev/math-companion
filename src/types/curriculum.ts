import type { CueId } from '../theme/cues';
import type { BookReference, VideoReference } from './references';

export type SubjectId = 'algebra' | 'trig' | 'calc1';
/** Where a student starts: a subject, or the short way to calculus through two of them. */
export type StartId = SubjectId | 'precalc';
/** e.g. "calc1.u1", "calc1.u1.squeeze", "calc1.u1.squeeze.t2.03" */
export type UnitId = `${SubjectId}.u${number}`;
export type LessonId = `${UnitId}.${string}`;

type Tuple<T, N extends number, R extends T[] = []> = R['length'] extends N ? R : Tuple<T, N, [...R, T]>;

/** LaTeX with cue-linked terms, which the VisualCueBus can highlight. See src/theme/cueTex.ts. */
export type CueTex = string;

/** Links one term of a formula to the scene elements that depict it. */
export interface CueLink {
  termId: string;
  cue: CueId;
  /** Scene element ids that light up with the term, and vice versa. */
  elementIds: string[];
}

// ---------------------------------------------------------------- animation

export type Vec2 = readonly [x: number, y: number];
export type ParamValues = Readonly<Record<string, number>>;

export interface ParamSpec {
  id: string;
  labelTex: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  cue: CueId;
  format?: 'decimal' | 'pi-multiple' | 'degrees' | 'integer';
  /** Driven by the lesson, not shown as a slider. */
  hidden?: boolean;
}

export interface HandleSpec {
  id: string;
  label: string;
  cue: CueId;
  position(p: ParamValues): Vec2;
  /** Maps a drag target in world space to parameter changes (constraint lives here). */
  onDrag(target: Vec2, p: ParamValues): Partial<Record<string, number>>;
}

export interface Keyframe {
  id: string;
  /** Seconds at 1x speed; strictly increasing within a scene. */
  at: number;
  caption: string;
  params: Partial<Record<string, number>>;
  ease: 'linear' | 'cubic-in-out' | 'spring';
  highlight?: string[];
}

export interface ViewportSpec {
  plane: 'cartesian' | 'polar' | 'none';
  x: Vec2;
  y: Vec2;
  xTicks: 'decimal' | 'pi';
  equalAspect: boolean;
}

/** Everything a scene can draw. Coordinates are world units. */
export interface SceneElementBase { id: string; cue: CueId; opacity?: number; label?: string }
export type SceneElement = SceneElementBase & (
  | { type: 'function'; f: (x: number) => number; domain?: Vec2; breaks?: number[]; dashed?: boolean }
  | { type: 'parametric'; at: (t: number) => Vec2; t: Vec2; dashed?: boolean }
  | { type: 'point'; at: Vec2; style: 'closed' | 'open' }
  | { type: 'segment' | 'line' | 'vector'; from: Vec2; to: Vec2; dashed?: boolean }
  | { type: 'polygon'; points: readonly Vec2[]; filled: boolean }
  | { type: 'area'; upper: (x: number) => number; lower: (x: number) => number; x: Vec2 }
  | { type: 'band'; axis: 'x' | 'y'; range: Vec2 }
  | { type: 'asymptote'; axis: 'x' | 'y'; at: number }
  | { type: 'riemann'; f: (x: number) => number; x: Vec2; n: number; rule: 'left' | 'right' | 'midpoint' | 'trapezoid' }
  | { type: 'arc'; center: Vec2; radius: number; angle: Vec2 }
  | { type: 'text'; at: Vec2; text: string }
);

export interface AnimationScene {
  id: string;
  title: string;
  /** Text alternative describing what the scene shows. */
  description: string;
  viewport: ViewportSpec;
  params: ParamSpec[];
  handles: HandleSpec[];
  keyframes: Keyframe[];
  /** Pure function of parameters, so scrubbing is deterministic. */
  elements(p: ParamValues): SceneElement[];
  readouts?: { labelTex: string; cue: CueId; value(p: ParamValues): number }[];
}

/** What a lesson step shows in its scene. */
export interface SceneState {
  params?: Partial<Record<string, number>>;
  highlight?: string[];
}

// ------------------------------------------------------------------ lessons

/**
 * Prose may hold inline formulas between dollar signs. All TeX may use the cue
 * shorthand explained in src/theme/cueTex.ts.
 */
export type RichText = string;

export interface ConceptStep {
  tex: CueTex;
  text: RichText;
  /** Scene parameters for this step. Terms in `tex` light up the elements of the same name. */
  params?: Partial<Record<string, number>>;
  highlight?: string[];
}

export interface Pitfall {
  wrongTex: string;
  rightTex: string;
  why: RichText;
  /** A concrete case that exposes the mistake. */
  counterexample: RichText;
}

export interface WorkedStep { badge: string; tex: CueTex; why: RichText }

export interface WorkedExample {
  id: string;
  level: 'basic' | 'intermediate' | 'exam';
  prompt: RichText;
  /** Has one parameter, `s`: the number of steps revealed so far. */
  scene: AnimationScene;
  steps: WorkedStep[];
}

// ---------------------------------------------------------------- exercises

/** What the grader must check. Canonical answers are parsed by /src/math. */
export type AnswerSpec =
  | { kind: 'expression'; canonical: string; variables: string[]; form?: 'any' | 'factored' | 'expanded' | 'simplified' | 'rationalized'; domain?: Record<string, Vec2>; upToConstant?: boolean }
  /** canonical may be "inf", "-inf" or "DNE". Without a tolerance the answer must be exact. */
  | { kind: 'number'; canonical: string; tolerance?: number }
  | { kind: 'equation'; canonical: string; variables: string[] }
  /** With a period, canonical lists one solution per family: x = c + period·n. */
  | { kind: 'solution-set'; canonical: string[]; period?: string }
  | { kind: 'interval'; canonical: string }
  | { kind: 'tuple'; canonical: string[] }
  | { kind: 'choice'; options: RichText[]; correct: number }
  /** Proof ordering: the student arranges steps; distractors must be left out. */
  | { kind: 'proof-order'; steps: RichText[]; distractors: RichText[] };

export interface Exercise {
  id: string;
  lessonId: LessonId;
  prompt: RichText;
  answer: AnswerSpec;
  /** A conceptual nudge, then the first step. */
  hints: readonly [concept: RichText, firstStep: RichText];
  solution: { tex: CueTex; why: RichText }[];
  skillId: string;
  /** Set when "Generate similar problem" is available. */
  generatorId?: string;
  /** Set on generated problems. */
  seed?: number;
}

export interface ProblemGenerator {
  id: string;
  lessonId: LessonId;
  skillId: string;
  /** The same seed always yields the same problem. */
  generate(seed: number): Exercise;
}

export interface LessonExercises {
  tier1: Tuple<Exercise, 4>;
  tier2: Tuple<Exercise, 6>;
  /** Notes locked. The last one is the proof or synthesis problem. */
  tier3: Tuple<Exercise, 3>;
}

export interface Formula { name: string; tex: CueTex }

/** A self-contained explanation, read before the worked examples. */
export interface GuidedReading {
  /** A mental model in plain words. */
  intuition: RichText;
  /** The rule, with what it needs kept apart from what it gives. */
  formalStatement?: { title: string; hypotheses: RichText[]; conclusion: CueTex };
  /** How to solve problems of this kind: check the conditions, split the work, test the result. */
  solvingStrategy: { title: string; steps: RichText[]; spivakInsight?: RichText };
  /** Where the topic comes back in Calculus 1. */
  calc1Bridge?: RichText;
}

export interface Lesson {
  id: LessonId;
  title: string;
  summary: RichText;
  scene: AnimationScene;
  /** "See the Connection": ties the animation to the symbols. */
  connection: { text: RichText; tex: CueTex };
  concept: { steps: ConceptStep[]; pitfalls: Pitfall[] };
  guidedReading?: GuidedReading;
  examples: WorkedExample[];
  exercises: LessonExercises;
  formulas: Formula[];
  skillIds: string[];
}

// -------------------------------------------------------------------- units

export interface Skill {
  id: string;
  title: string;
  lessonId: LessonId;
  /** The picture to go back to when this skill is weak. */
  visualConcept: string;
}

export interface UnitTest {
  suggestedMinutes: number;
  masteryThreshold: number;
  /** 15 to 20 problems covering every lesson. The same seed gives the same test. */
  items(seed: number): Exercise[];
}

export interface Unit {
  id: UnitId;
  lessons: Lesson[];
  skills: Skill[];
  test: UnitTest;
  generators: ProblemGenerator[];
  references: { books: BookReference[]; videos: VideoReference[] };
}
