import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['OPENSTAX_AT2E', '1.1', ['real-numbers'], 'primary', 'Practice placing numbers in the smallest set that contains them.'],
    ['LANG_BM', '1 Numbers', ['real-numbers'], 'honors_challenge', 'Lang proves the everyday rules. Read it slowly and check each claim with numbers.'],
    ['OPENSTAX_AT2E', '1.2', ['exponents'], 'primary', 'Write out the factors for the first few problems, then trust the laws.'],
    ['OPENSTAX_AT2E', '1.3', ['radicals'], 'primary', 'The how-to boxes for simplifying and rationalizing are worth copying by hand.'],
    ['FME_2', 'CAPÍTULO I', ['exponents', 'radicals'], 'drill_ladder', 'In Portuguese. Dense sets on powers and roots with integer and rational exponents.'],
    ['OPENSTAX_AT2E', '1.4', ['polynomials'], 'primary', 'Draw the area rectangle beside the first five products.'],
    ['OPENSTAX_AT2E', '1.5', ['factoring'], 'primary', 'Work one example of each pattern, then mix them.'],
    ['STEWART_SM', '1.3', ['polynomials', 'factoring'], 'worked_examples', 'Solutions to the odd exercises, useful for checking each line.'],
    ['OPENSTAX_AT2E', '1.6', ['rational-expressions'], 'primary', 'Factor everything before you multiply or cancel.'],
    ['STEWART_SM', '1.4', ['rational-expressions'], 'worked_examples', 'See how each solution keeps the denominators factored.'],
  ],
  videos: [
    ['PL_TTP', 'Introduction to Linear Inequalities and Interval Notation (video 19)', ['real-numbers'], 'This playlist starts after the number sets. This video explains intervals, the notation you use in this lesson.'],
    ['PL_TTP', 'Exponent Rules -- Product Rule (video 61)', ['exponents'], 'He expands every rule into factors before naming it.'],
    ['PL_INT', 'Lecture 10.3: Simplifying Radical (Roots) Expressions', ['radicals'], 'Many examples of pulling squares out of roots.'],
    ['PL_TTP', 'Distribution of Polynomials (video 70)', ['polynomials'], 'Distribution done slowly enough to see every term.'],
    ['PL_INT', 'Lecture 6.4: Factoring Polynomials (Trinomials) in General', ['factoring'], 'One decision process for choosing a factoring method.'],
    ['PL_INT', 'Lecture 7.1: Defining and Simplifying Rational Expressions', ['rational-expressions'], 'Shows why factoring first saves work.'],
  ],
};
