import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['OPENSTAX_AT2E', '6.1', ['exponential-functions'], 'primary', 'Build a table before you write a formula.'],
    ['STEWART_SM', '4.2', ['exponential-functions'], 'worked_examples', 'Compare compound and continuous interest.'],
    ['MC_MATEM', 'Capítulo 4', ['exponential-functions'], 'visual_intuition', 'In Portuguese. Many graphs of growth and decay.'],
    ['OPENSTAX_AT2E', '6.3', ['logarithms'], 'primary', 'Rewrite every logarithm as a power until it feels automatic.'],
    ['OPENSTAX_AT2E', '6.4', ['logarithms'], 'primary', 'Find the domain first, then sketch.'],
    ['FME_2', 'CAPÍTULO III —', ['logarithms', 'log-laws'], 'drill_ladder', 'In Portuguese. The classic long set on logarithms.'],
    ['OPENSTAX_AT2E', '6.5', ['log-laws'], 'primary', 'Expand, then condense your own answer as a check.'],
    ['STEWART_SM', '4.4', ['log-laws'], 'worked_examples', 'Short solutions with every law named.'],
    ['OPENSTAX_AT2E', '6.6', ['exp-log-equations'], 'primary', 'Check each solution in the original equation.'],
    ['FME_2', 'CAPÍTULO V —', ['exp-log-equations'], 'drill_ladder', 'In Portuguese. Harder equations, including hidden quadratics.'],
    ['OPENSTAX_AT2E', '6.7', ['modeling'], 'primary', 'Write down what $t = 0$ means before you start.'],
    ['STEWART_SM', '4.6', ['modeling'], 'worked_examples', 'Good models of cooling and decay.'],
  ],
  videos: [
    ['PL_PRE', 'Graphs of Exponential Functions (College Algebra 52)', ['exponential-functions'], 'Explains where the number e comes from.'],
    ['PL_PRE', 'Introduction to Logarithms and Their Graphs (College Algebra 55)', ['logarithms'], 'Moves back and forth between logarithms and exponents.'],
    ['PL_PRE', 'Properties of Logarithms (College Algebra 58)', ['log-laws'], 'Shows how the laws follow from the exponent laws.'],
    ['PL_PRE', 'Solving Exponential Equations with Logarithms (College Algebra 64)', ['exp-log-equations'], 'Careful with false solutions.'],
    ['PL_PRE', 'Exponential Growth and Decay (College Algebra 66)', ['modeling'], 'Works through half-life and cooling problems.'],
  ],
};
