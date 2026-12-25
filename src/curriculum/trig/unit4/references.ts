import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['OPENSTAX_AT2E', '9.1', ['fundamental-identities', 'verifying'], 'primary', 'Work on one side only, and say which identity you use.'],
    ['OPENSTAX_AT2E', '9.2', ['sum-difference'], 'primary', 'Look for the geometric derivation of the cosine formula.'],
    ['OPENSTAX_AT2E', '9.3', ['double-half'], 'primary', 'Collect the three forms of cos 2x on one card.'],
    ['OPENSTAX_AT2E', '9.5', ['equations'], 'primary', 'Check every solution in the original equation.'],
    ['LANG_BM', '§5. ADDITION', ['sum-difference', 'double-half'], 'honors_challenge', 'A short proof with rotations, and good exercises.'],
    ['FME_3', 'CAPÍTULO IX —', ['sum-difference', 'double-half'], 'drill_ladder', 'In Portuguese. Extra practice for this lesson.'],
    ['FME_3', 'CAPÍTULO XI —', ['equations'], 'drill_ladder', 'In Portuguese. A long ladder of equations, from easy to hard.'],
    ['STEWART_SM', '7.1', ['fundamental-identities', 'verifying'], 'worked_examples', 'Many identities proved line by line.'],
    ['STEWART_SM', '7.5', ['equations'], 'worked_examples', 'Compare how they collect all solutions.'],
  ],
  videos: [
    ['PL_PRE', 'Trigonometric Identities', ['fundamental-identities', 'verifying'], 'Watch how each step is justified.'],
    ['PL_PRE', 'Sum and Difference Formulas', ['sum-difference'], 'Plenty of exact values.'],
    ['PL_PRE', 'Double-Angle and Half-Angle Formulas', ['double-half'], 'Careful with the signs of half angles.'],
    ['PL_PRE', 'Trigonometric Equations', ['equations'], 'Shows how not to lose solutions.'],
  ],
};
