import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['OPENSTAX_AT2E', '11.1', ['systems'], 'primary', 'Solve each system twice, by substitution and by elimination.'],
    ['OPENSTAX_AT2E', '11.3', ['systems'], 'primary', 'Sketch first to know how many solutions to expect.'],
    ['STEWART_SM', '9.8', ['systems'], 'worked_examples', 'Nonlinear systems worked out in full.'],
    ['OPENSTAX_AT2E', '11.6', ['gaussian'], 'primary', 'Write the row operation next to every new matrix.'],
    ['FME_4', 'CAPÍTULO VI —', ['gaussian'], 'drill_ladder', 'In Portuguese. Many systems with parameters.'],
    ['OPENSTAX_AT2E', '11.5', ['matrices'], 'primary', 'Check the sizes before you multiply.'],
    ['OPENSTAX_AT2E', '11.8', ['matrices'], 'primary', 'Compare Cramer’s rule with elimination on one system.'],
    ['LANG_BM', '17 Determinants', ['matrices'], 'honors_challenge', 'Explains why determinants behave as they do.'],
    ['OPENSTAX_AT2E', '11.4', ['partial-fractions'], 'primary', 'Set up ten forms without solving them. The setup is the hard part.'],
    ['STEWART_SM', '9.7', ['partial-fractions'], 'worked_examples', 'Includes repeated and quadratic factors.'],
    ['OPENSTAX_AT2E', '12.3', ['parabolas'], 'primary', 'Mark the focus and the directrix in every sketch.'],
    ['OPENSTAX_AT2E', '12.1', ['ellipses'], 'primary', 'Decide first which axis is the long one.'],
    ['OPENSTAX_AT2E', '12.2', ['hyperbolas'], 'primary', 'Always draw the box.'],
    ['FME_7', 'CAPÍTULO VII —', ['parabolas', 'ellipses', 'hyperbolas'], 'drill_ladder', 'In Portuguese. Derives all three curves from their distance definitions.'],
  ],
  videos: [
    ['PL_PRE', 'Solving Systems of Equations', ['systems'], 'Compares the methods on the same system.'],
    ['PL_PRE', 'Gaussian Elimination with Matrices', ['gaussian'], 'Careful row operations, one at a time.'],
    ['PL_PRE', 'Matrices and Determinants', ['matrices'], 'Look for this topic among the lectures on systems.'],
    ['PL_PRE', 'Partial Fraction Decomposition', ['partial-fractions'], 'Covers every kind of factor.'],
    ['PL_PRE', 'Parabolas as Conic Sections', ['parabolas'], 'Builds the equation from focus and directrix.'],
    ['PL_PRE', 'Ellipses', ['ellipses'], 'From the string construction to the standard form.'],
    ['PL_PRE', 'Hyperbolas', ['hyperbolas'], 'Uses the box to draw the asymptotes.'],
  ],
};
