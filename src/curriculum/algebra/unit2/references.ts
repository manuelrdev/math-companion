import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['OPENSTAX_AT2E', '2.2', ['linear-equations'], 'primary', 'Do the equations with fractions. They hide most mistakes.'],
    ['LANG_BM', '2 Linear', ['linear-equations'], 'honors_challenge', 'A short, careful account of why the steps are allowed.'],
    ['OPENSTAX_AT2E', '2.7', ['absolute-value'], 'primary', 'Sketch a number line for every answer.'],
    ['MC_MATEM', 'Capítulo 3', ['absolute-value'], 'visual_intuition', 'In Portuguese. Absolute value presented through its graph.'],
    ['OPENSTAX_AT2E', '2.1', ['distance-midpoint'], 'primary', 'Draw the right triangle before using the formula.'],
    ['FME_7', 'CAPÍTULO V', ['distance-midpoint'], 'drill_ladder', 'In Portuguese. A long, graded set on circles.'],
    ['OPENSTAX_AT2E', '4.1', ['lines'], 'primary', 'Read slope with units: it is always output per input.'],
    ['STEWART_SM', '1.10', ['lines'], 'worked_examples', 'Compare your line equations with these solutions.'],
    ['OPENSTAX_AT2E', '2.4', ['complex-numbers'], 'primary', 'Plot each number as you compute with it.'],
    ['FME_6', 'II. Forma', ['complex-numbers'], 'drill_ladder', 'In Portuguese. Many operations with complex numbers in algebraic form.'],
    ['OPENSTAX_AT2E', '2.5', ['quadratic-equations'], 'primary', 'Solve one equation by all three methods and compare the work.'],
    ['LANG_BM', '4 Quadratic', ['quadratic-equations'], 'honors_challenge', 'Derives the formula in a few lines. Try it yourself first.'],
  ],
  videos: [
    ['PL_INT', 'Solving Linear Equations', ['linear-equations'], 'Keeps the balance idea in view at every step.'],
    ['PL_INT', 'Absolute Value Equations and Inequalities', ['absolute-value'], 'Explains when to use “and” and when to use “or”.'],
    ['PL_PRE', 'Distance, Midpoint and Circles', ['distance-midpoint'], 'Completes the square to find centers and radii.'],
    ['PL_CALC1', 'Lines, Angle of Inclination and Distance', ['lines'], 'The review of lines you will need for calculus.'],
    ['PL_INT', 'Complex Numbers', ['complex-numbers'], 'Careful with signs and with powers of i.'],
    ['PL_INT', 'Completing the Square and the Quadratic Formula', ['quadratic-equations'], 'Builds the formula instead of just quoting it.'],
  ],
};
