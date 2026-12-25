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
  ],
  videos: [
    ['PL_PRE', 'Angles in Standard Position', ['angles'], 'Shows coterminal and reference angles on many drawings.'],
    ['PL_PRE', 'Radian Measure', ['radians'], 'Makes clear where the number π comes from.'],
    ['PL_PRE', 'Arc Length and Area of a Sector', ['arcs-sectors'], 'Explains why the formulas need radians.'],
    ['PL_PRE', 'Right Triangle Trigonometry', ['right-triangles'], 'Careful with the names of the sides.'],
    ['PL_PRE', 'Special Right Triangles', ['special-triangles'], 'Builds both triangles from scratch.'],
    ['PL_CALC1', 'Lines, Angle of Inclination and Distance', ['inclination'], 'Section 0.1 of the calculus course uses exactly this idea.'],
  ],
};
