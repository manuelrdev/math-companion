import { findLesson, type LessonOutline } from './outline';

/** A lesson on the path, with the reason a calculus student needs it. */
export interface PathStop { id: string; payoff: string }
export interface Milestone { number: number; title: string; /** Chapters of OpenStax Algebra and Trigonometry 2e. */ chapters: string; why: string; stops: readonly PathStop[] }

const stops = (rows: Record<string, string>): PathStop[] => Object.entries(rows).map(([id, payoff]) => ({ id, payoff }));

/** The shortest way from algebra to calculus. The lessons are the ones in the full tracks, so progress counts in both places. */
export const MILESTONES: readonly Milestone[] = [
  {
    number: 1, title: 'Algebra for Limits and Derivatives', chapters: 'OpenStax ch. 1, 2 and 4',
    why: 'Most mistakes in Calculus 1 are algebra mistakes. A limit takes one idea and five lines of factoring.',
    stops: stops({
      'algebra.u1.real-numbers': 'Domains, intervals of continuity and the neighborhoods in the definition of a limit.',
      'algebra.u1.exponents': 'Rewrite fractions as powers, so the power rule applies.',
      'algebra.u1.radicals': 'Conjugates remove the 0/0 from limits with roots.',
      'algebra.u1.factoring': 'Cancel the factor behind a hole, and solve f′(x) = 0.',
      'algebra.u1.rational-expressions': 'Clean up the fraction inside a fraction in the limit definition.',
      'algebra.u2.absolute-value': 'Read |x − a| < δ and |f(x) − L| < ε as distances.',
      'algebra.u2.lines': 'Write tangent and normal lines in one step.',
      'algebra.u2.quadratic-equations': 'Find critical points and the borders of a sign chart.',
    }),
  },
  {
    number: 2, title: 'Functions, Graphs and Asymptotes', chapters: 'OpenStax ch. 3 and 5',
    why: 'Calculus asks questions about functions. You need to read them, take them apart and sketch them.',
    stops: stops({
      'algebra.u3.functions': 'Evaluate f(x + h) without a mistake.',
      'algebra.u3.domain-range': 'Know where continuity and differentiability can fail.',
      'algebra.u3.piecewise': 'One-sided limits, and whether two pieces fit together.',
      'algebra.u3.rate-of-change': 'The difference quotient is the derivative, one step before h → 0.',
      'algebra.u3.composition': 'Name the inside and the outside for the chain rule and for substitution.',
      'algebra.u3.transformations': 'Fast sketches that expose impossible answers.',
      'algebra.u3.inverses': 'The slope of an inverse, and where ln x and arctan x come from.',
      'algebra.u4.end-behavior': 'Limits at infinity, and the edges of every curve sketch.',
      'algebra.u4.rational-functions': 'Tell an infinite limit from a hole.',
    }),
  },
  {
    number: 3, title: 'Exponentials, Logarithms and Partial Fractions', chapters: 'OpenStax ch. 6 and 11',
    why: 'Growth, decay and half of all integrals end in e or ln.',
    stops: stops({
      'algebra.u5.exponential-functions': 'Base e, the only one whose slope equals its height.',
      'algebra.u5.logarithms': 'The domain and graph of ln x, and how it undoes e to the x.',
      'algebra.u5.log-laws': 'Logarithmic differentiation turns products into sums.',
      'algebra.u5.exp-log-equations': 'Critical points with exponentials, and separable differential equations.',
      'algebra.u6.partial-fractions': 'Split a fraction so that each part has an easy integral.',
    }),
  },
  {
    number: 4, title: 'Trigonometry for Calculus', chapters: 'OpenStax ch. 7 to 10',
    why: 'Sines and cosines appear in every chapter of calculus, always in radians.',
    stops: stops({
      'trig.u1.radians': 'The derivative of sin x is cos x only in radians.',
      'trig.u1.special-triangles': 'Exact values, without a calculator.',
      'trig.u1.inclination': 'A slope is the tangent of an angle.',
      'trig.u2.unit-circle': 'Values at the limits of an integral, such as π/6 and π.',
      'trig.u2.six-functions': 'Where tangent and secant do not exist.',
      'trig.u3.sine-cosine-graphs': 'Signed area under a wave, and slopes you can check by eye.',
      'trig.u3.other-graphs': 'Infinite one-sided limits at the asymptotes.',
      'trig.u3.inverse-trig': 'Principal values behind the integrals that give arctan and arcsin.',
      'trig.u4.fundamental-identities': 'sin² + cos² = 1 and 1 + tan² = sec², used in proofs and integrals.',
      'trig.u4.double-half': 'Power reduction, the way to integrate sin² x.',
      'trig.u4.equations': 'All critical numbers on [0, 2π], not just the first.',
      'trig.u5.polar': 'Curves given by an angle, for area in polar form later.',
      'trig.u5.vectors': 'Motion along a path has two velocities at once.',
    }),
  },
];

/** The last step has no lessons of its own: a review of Thomas chapter 1 and the readiness test. */
export const LAUNCH = { number: 5, title: 'Ready for Calculus 1?', chapters: 'Thomas ch. 1', why: 'Take a mixed test of everything on this path. It tells you exactly what to repeat, if anything.' } as const;
export const PATH: readonly PathStop[] = MILESTONES.flatMap((m) => m.stops);

export const lessonAt = (stop: PathStop): LessonOutline => findLesson(stop.id)!.lesson;
/** The first lesson on the path that is not completed yet. */
export const nextOnPath = (completed: ReadonlySet<string>): PathStop | undefined => PATH.find((s) => !completed.has(s.id));
