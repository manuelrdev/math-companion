import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['OPENSTAX_AT2E', '7.1', ['angles', 'radians', 'arcs-sectors'], 'primary', 'Draw every angle before you calculate with it.'],
    ['FME_3', 'CAPÍTULO III —', ['angles', 'radians'], 'drill_ladder', 'In Portuguese. Many conversions and coterminal angles.'],
    ['LANG_BM', '§1. RADIAN', ['radians'], 'honors_challenge', 'Two pages that explain why radians are the natural unit.'],
    ['STEWART_SM', '6.1', ['arcs-sectors'], 'worked_examples', 'Check your units against these solutions.'],
    ['OPENSTAX_AT2E', '7.2', ['right-triangles', 'special-triangles'], 'primary', 'Label opposite, adjacent and hypotenuse in every figure.'],
    ['FME_3', 'CAPÍTULO II —', ['right-triangles', 'special-triangles'], 'drill_ladder', 'In Portuguese. Good figures with several triangles.'],
    ['STEWART_SM', '6.2', ['right-triangles', 'inclination'], 'worked_examples', 'Heights, distances and angles of elevation.'],
    ['OPENSTAX_AT2E', '7.2', ['inclination'], 'primary', 'The tangent of an angle, which is the slope of its side.'],
  ],
  videos: [
    ['PL_PRE', 'Introduction to Angles (Trigonometry 1)', ['angles'], 'Shows coterminal and reference angles on many drawings.'],
    ['PL_PRE', 'Introduction to Radians (Trigonometry 3)', ['radians'], 'Makes clear where the number π comes from.'],
    ['PL_PRE', 'Area of a Sector, Angular Velocity, Applications (Trigonometry 5)', ['arcs-sectors'], 'Explains why the formulas need radians.'],
    ['PL_PRE', 'Introduction to Right Triangle Trigonometry (Trigonometry 30)', ['right-triangles'], 'Careful with the names of the sides.'],
    ['PL_PRE', 'How to Use the Unit Circle in Trigonometry (Trigonometry 7)', ['special-triangles'], 'Uses the special triangles to fill the unit circle.'],
    ['PL_CALC1', 'Lecture 0.1: Lines, Angle of Inclination, and the Distance Formula', ['inclination'], 'Section 0.1 of the calculus course uses exactly this idea.'],
  ],
};
