import type { LessonId, SubjectId, UnitId } from '../types/curriculum';
import type { PlaylistId } from '../types/references';

export interface LessonOutline { id: LessonId; title: string; topics: string }
export interface UnitOutline {
  id: UnitId;
  subject: SubjectId;
  number: number;
  title: string;
  lessons: LessonOutline[];
  /** Playlist and the part of it that covers this unit. */
  videos: { playlist: PlaylistId; part: string }[];
}

type LessonRow = readonly [slug: string, title: string, topics: string];

function unit(subject: SubjectId, number: number, title: string, videos: UnitOutline['videos'], rows: LessonRow[]): UnitOutline {
  const id: UnitId = `${subject}.u${number}`;
  return { id, subject, number, title, videos, lessons: rows.map(([slug, t, topics]) => ({ id: `${id}.${slug}`, title: t, topics })) };
}

export const SUBJECTS: readonly { id: SubjectId; title: string }[] = [
  { id: 'algebra', title: 'Algebra' },
  { id: 'trig', title: 'Trigonometry' },
  { id: 'calc1', title: 'Calculus 1' },
];

export const UNITS: readonly UnitOutline[] = [
  unit('algebra', 1, 'Foundations, Exponents and Polynomials', [
    { playlist: 'PL_TTP', part: 'Foundations and study skills' },
    { playlist: 'PL_INT', part: 'From section 6.1' },
  ], [
    ['real-numbers', 'Real Numbers and Intervals', 'The number line, order, interval notation'],
    ['exponents', 'Exponent Laws', 'Products, quotients, powers, zero and negative exponents'],
    ['radicals', 'Radicals and Rational Exponents', 'Roots as powers, simplifying, rationalizing'],
    ['polynomials', 'Polynomial Operations', 'Adding, multiplying, special products as areas'],
    ['factoring', 'Factoring', 'GCF, grouping, trinomials, squares and cubes'],
    ['rational-expressions', 'Rational Expressions', 'Simplifying, combining, excluded values'],
  ]),
  unit('algebra', 2, 'Equations, Inequalities and Coordinate Geometry', [
    { playlist: 'PL_INT', part: 'Equations and inequalities' },
    { playlist: 'PL_CALC1', part: 'Section 0.1 review' },
  ], [
    ['linear-equations', 'Linear Equations', 'Balance, solving, special cases'],
    ['absolute-value', 'Absolute Value and Inequalities', 'Distance from zero, flipping signs, solution sets'],
    ['distance-midpoint', 'Distance, Midpoint and Circles', 'Pythagorean distance and the equation of a circle'],
    ['lines', 'Slope and Lines', 'Point-slope, slope-intercept, parallel and perpendicular'],
    ['complex-numbers', 'Complex Numbers', 'The imaginary unit, arithmetic, conjugates'],
    ['quadratic-equations', 'Quadratic Equations', 'Completing the square, the formula, the discriminant'],
  ]),
  unit('algebra', 3, 'Functions, Graphs and Transformations', [
    { playlist: 'PL_PRE', part: 'College Algebra 1–15' },
  ], [
    ['functions', 'What a Function Is', 'Inputs, outputs, vertical line test'],
    ['domain-range', 'Domain and Range', 'Reading sets from formulas and graphs'],
    ['piecewise', 'Piecewise Functions', 'Rules on intervals, jumps, endpoints'],
    ['rate-of-change', 'Average Rate of Change', 'Secant slope, increasing and decreasing'],
    ['composition', 'Composition', 'Chaining functions, domain of f(g(x))'],
    ['transformations', 'Transformations', 'Shifts, stretches, reflections'],
    ['inverses', 'Inverse Functions', 'Horizontal line test, reflection in y = x'],
  ]),
  unit('algebra', 4, 'Polynomial and Rational Functions', [
    { playlist: 'PL_PRE', part: 'College Algebra 16–45' },
  ], [
    ['quadratic-functions', 'Quadratic Functions', 'Vertex form and optimization'],
    ['end-behavior', 'End Behavior and Multiplicity', 'Leading terms, bounces and crossings'],
    ['division', 'Polynomial Division', 'Long and synthetic division, remainder theorem'],
    ['rational-zeros', 'Rational Zeros', 'Candidates, testing, full factorization'],
    ['complex-zeros', 'Complex Zeros', 'Conjugate pairs, fundamental theorem of algebra'],
    ['rational-functions', 'Rational Functions', 'Vertical, horizontal and slant asymptotes, holes'],
  ]),
  unit('algebra', 5, 'Exponential and Logarithmic Functions', [
    { playlist: 'PL_PRE', part: 'College Algebra 54–65' },
  ], [
    ['exponential-functions', 'Exponential Growth and e', 'Growth, decay, compound interest'],
    ['logarithms', 'Logarithms as Inverses', 'Definition, graphs, domain'],
    ['log-laws', 'Logarithm Laws', 'Products to sums, change of base'],
    ['exp-log-equations', 'Exponential and Logarithmic Equations', 'Solving and checking for extraneous roots'],
    ['modeling', 'Exponential Models', 'Half-life, doubling time, cooling'],
  ]),
  unit('algebra', 6, 'Systems, Matrices and Conic Sections', [
    { playlist: 'PL_PRE', part: 'Systems and conics' },
  ], [
    ['systems', 'Linear and Nonlinear Systems', 'Intersections, substitution, elimination'],
    ['gaussian', 'Gaussian Elimination', 'Row operations, solution types'],
    ['matrices', 'Matrices and Determinants', 'Operations, inverses, Cramer’s rule'],
    ['partial-fractions', 'Partial Fractions', 'Decomposition used later in calculus'],
    ['parabolas', 'Parabolas', 'Focus, directrix, standard form'],
    ['ellipses', 'Ellipses', 'Foci, axes, the string construction'],
    ['hyperbolas', 'Hyperbolas', 'Foci, asymptotes, standard form'],
  ]),

  unit('trig', 1, 'Angles, Radians and Right Triangles', [
    { playlist: 'PL_PRE', part: 'Trigonometry 1–8 and 30–31' },
  ], [
    ['angles', 'Angles in Standard Position', 'Coterminal and reference angles'],
    ['radians', 'Radian Measure', 'Arc length as an angle'],
    ['arcs-sectors', 'Arc Length and Sector Area', 'Formulas that need radians'],
    ['right-triangles', 'Right-Triangle Ratios', 'Sine, cosine, tangent'],
    ['special-triangles', 'Special Triangles', '30-60-90 and 45-45-90'],
    ['inclination', 'Angle of Inclination', 'Slope as a tangent'],
  ]),
  unit('trig', 2, 'The Unit Circle and Six Functions', [
    { playlist: 'PL_PRE', part: 'Trigonometry 5–12' },
  ], [
    ['unit-circle', 'The Unit Circle', 'Coordinates as cosine and sine'],
    ['signs', 'Symmetry and Quadrant Signs', 'Reference angles in every quadrant'],
    ['six-functions', 'Six Functions as Segments', 'Tangent, cotangent, secant, cosecant'],
    ['exact-values', 'Exact Values', 'Building the table from two triangles'],
  ]),
  unit('trig', 3, 'Graphs and Inverse Functions', [
    { playlist: 'PL_PRE', part: 'Trigonometry 13–21' },
  ], [
    ['sine-cosine-graphs', 'Graphs of Sine and Cosine', 'Unrolling the circle'],
    ['sinusoids', 'Shaping Sinusoids', 'Amplitude, period, phase shift, midline'],
    ['other-graphs', 'Graphs of the Other Four', 'Asymptotes and periods'],
    ['inverse-trig', 'Inverse Trigonometric Functions', 'Restricted domains, arcsin, arccos, arctan'],
  ]),
  unit('trig', 4, 'Identities and Equations', [
    { playlist: 'PL_PRE', part: 'Trigonometry 22–29' },
  ], [
    ['fundamental-identities', 'Fundamental Identities', 'Pythagorean, even/odd, cofunction'],
    ['verifying', 'Verifying Identities', 'Strategies and valid steps'],
    ['sum-difference', 'Sum and Difference Formulas', 'A geometric proof'],
    ['double-half', 'Double, Half and Power-Reducing', 'Forms needed in calculus'],
    ['equations', 'Trigonometric Equations', 'All solutions in one turn and in general'],
  ]),
  unit('trig', 5, 'Oblique Triangles, Polar Form and Vectors', [
    { playlist: 'PL_PRE', part: 'Trigonometry 32–42' },
  ], [
    ['law-of-sines', 'Law of Sines', 'Including the ambiguous case'],
    ['law-of-cosines', 'Law of Cosines', 'Pythagoras with a correction'],
    ['polar', 'Polar Coordinates and Curves', 'Roses, limaçons, cardioids'],
    ['de-moivre', 'Complex Polar Form', 'De Moivre’s theorem and roots'],
    ['vectors', 'Vectors and Dot Products', 'Addition, components, projection'],
  ]),

  unit('calc1', 1, 'Limits and Continuity', [
    { playlist: 'PL_CALC1', part: 'Unit 1' },
  ], [
    ['intuitive-limits', 'The Idea of a Limit', 'Left, right and two-sided limits'],
    ['limit-laws', 'Limit Laws and 0/0', 'Factoring and conjugates'],
    ['squeeze', 'The Squeeze Theorem', 'Pinching sin x / x'],
    ['infinity', 'Limits and Infinity', 'Infinite limits, end behavior, asymptotes'],
    ['continuity', 'Continuity and the IVT', 'Types of discontinuity, guaranteed roots'],
    ['epsilon-delta', 'The Precise Definition', 'Epsilon and delta'],
  ]),
  unit('calc1', 2, 'The Derivative and Its Rules', [
    { playlist: 'PL_CALC1', part: 'Unit 2' },
  ], [
    ['definition', 'From Secant to Tangent', 'The limit definition'],
    ['differentiability', 'Differentiability', 'Corners, cusps, vertical tangents'],
    ['power-rule', 'Power and Sum Rules', 'Differentiating polynomials'],
    ['product-quotient', 'Product and Quotient Rules', 'Area-change proof'],
    ['trig-derivatives', 'Derivatives of Trig Functions', 'From two special limits'],
    ['exp-log-derivatives', 'Derivatives of Exponentials and Logs', 'Why e is special'],
  ]),
  unit('calc1', 3, 'Advanced Differentiation', [
    { playlist: 'PL_CALC1', part: 'Unit 3' },
  ], [
    ['chain-rule', 'The Chain Rule', 'Multiplying linked rates'],
    ['implicit', 'Implicit Differentiation', 'Slopes on curves that are not functions'],
    ['logarithmic', 'Logarithmic Differentiation', 'Products, quotients, variable powers'],
    ['inverse-derivatives', 'Derivatives of Inverses', 'Including inverse trig functions'],
    ['linear-approximation', 'Linear Approximation', 'Tangent-line estimates, differentials'],
    ['related-rates', 'Related Rates', 'Ladders, spheres, tanks'],
  ]),
  unit('calc1', 4, 'Applications of Derivatives', [
    { playlist: 'PL_CALC1', part: 'Unit 4' },
  ], [
    ['extreme-values', 'Extreme Values', 'Critical points on closed intervals'],
    ['mean-value', 'Rolle’s and Mean Value Theorems', 'A tangent parallel to the chord'],
    ['first-derivative', 'First Derivative Test', 'Increasing, decreasing, local extrema'],
    ['concavity', 'Concavity and Inflection', 'Second derivative test'],
    ['lhopital', 'L’Hôpital’s Rule', 'Indeterminate forms'],
    ['curve-sketching', 'Curve Sketching', 'Combining every clue'],
    ['optimization', 'Optimization', 'Modeling and finding the best value'],
    ['newton', 'Newton’s Method', 'Finding roots by following tangent lines'],
  ]),
  unit('calc1', 5, 'Integration and the Fundamental Theorem', [
    { playlist: 'PL_CALC1', part: 'Unit 5' },
  ], [
    ['antiderivatives', 'Antiderivatives', 'Indefinite integrals and + C'],
    ['riemann-sums', 'Riemann Sums', 'Sigma notation, left, right, midpoint, trapezoid'],
    ['definite-integral', 'The Definite Integral', 'Signed area and properties'],
    ['ftc', 'The Fundamental Theorem', 'Both parts, accumulation functions'],
    ['net-change', 'Net Change', 'Displacement, distance, totals'],
    ['substitution', 'Substitution', 'Undoing the chain rule'],
  ]),
  unit('calc1', 6, 'Applications of Integration', [
    { playlist: 'PL_CALC1', part: 'Final lectures' },
  ], [
    ['area-between', 'Area Between Curves', 'Slicing in x and in y'],
    ['average-value', 'Average Value', 'The height of an equal rectangle'],
    ['cross-sections', 'Volumes by Cross-Section', 'Stacking known shapes'],
    ['disks-washers', 'Disks and Washers', 'Solids of revolution'],
    ['cylindrical-shells', 'Cylindrical Shells', 'Volumes from unrolled tubes'],
    ['arc-length', 'Arc Length', 'Measuring a curve with tiny chords'],
    ['surface-area', 'Surfaces of Revolution', 'Areas from slanted bands'],
    ['work-moments', 'Work, Fluid Force and Balance', 'Springs, tanks, dams and centers of mass'],
  ]),
  unit('calc1', 7, 'Transcendental Functions and Differential Equations', [
    { playlist: 'PL_CALC1', part: 'Search by topic' },
  ], [
    ['ln-as-integral', 'The Logarithm as an Integral', 'Area under 1/t, and why logs add'],
    ['exp-inverse-transcendentals', 'Exponentials and Inverse Functions', 'Mirrored slopes, e^x, a^x and their integrals'],
    ['separable-ode', 'Separable Differential Equations', 'Slope fields, growth, half-life, cooling'],
    ['inverse-trig-calculus', 'Integrals with Inverse Trig Functions', 'arcsin and arctan as areas'],
    ['hyperbolic-functions', 'Hyperbolic Functions', 'sinh, cosh, tanh and hanging cables'],
    ['relative-growth', 'Relative Rates of Growth', 'Which function wins, little-o and big-O'],
  ]),
];

/** For text that mentions the size of the course. */
export const LESSON_COUNT = UNITS.reduce((n, u) => n + u.lessons.length, 0);
export const firstLesson = (id: SubjectId) => UNITS.find((u) => u.subject === id)!.lessons[0]!;

const unitsById = new Map<string, UnitOutline>(UNITS.map((u) => [u.id, u]));
const lessonsById = new Map(UNITS.flatMap((u) => u.lessons.map((l) => [l.id as string, { unit: u, lesson: l }] as const)));

export const findUnit = (id: string) => unitsById.get(id);
export const findLesson = (id: string) => lessonsById.get(id);
export const subjectTitle = (id: SubjectId) => SUBJECTS.find((s) => s.id === id)!.title;
