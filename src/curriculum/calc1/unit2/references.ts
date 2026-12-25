import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['THOMAS_ET15', '3.1', ['definition'], 'primary', 'Compute two or three tangents with the limit before you learn any rules.'],
    ['THOMAS_ET15', '3.2', ['definition', 'differentiability'], 'primary', 'Practice matching graphs of f with graphs of its derivative.'],
    ['THOMAS_ET15', '3.3', ['power-rule', 'product-quotient', 'exp-log-derivatives'], 'primary', 'Say each rule aloud while you use it.'],
    ['THOMAS_ET15', '3.5', ['trig-derivatives'], 'primary', 'Follow the proof for the sine line by line.'],
    ['FME_8', 'CAPÍTULO VI —', ['definition'], 'drill_ladder', 'In Portuguese. Derivatives from the definition.'],
    ['FME_8', 'CAPÍTULO VII —', ['power-rule', 'product-quotient', 'trig-derivatives'], 'drill_ladder', 'In Portuguese. Good for speed with the rules.'],
    ['SPIVAK_CALC4', '9 Der', ['differentiability', 'definition'], 'honors_challenge', 'Look for the strange functions that are not differentiable.'],
    ['SPIVAK_CALC4', '10 Diff', ['product-quotient', 'power-rule'], 'honors_challenge', 'Complete proofs of all rules.'],
  ],
  videos: [
    ['PL_CALC1', 'Introduction to the Derivative', ['definition'], 'From secant slopes to the limit, at a calm pace.'],
    ['PL_CALC1', 'Differentiability', ['differentiability'], 'Corners, cusps and vertical tangents.'],
    ['PL_CALC1', 'Techniques of Differentiation', ['power-rule', 'product-quotient'], 'Long runs of examples with every step shown.'],
    ['PL_CALC1', 'Derivatives of Trigonometric Functions', ['trig-derivatives'], 'Proves the sine and builds the rest from it.'],
    ['PL_CALC1', 'Derivatives of Exponential and Logarithmic Functions', ['exp-log-derivatives'], 'Useful to compare with the pictures in this lesson.'],
  ],
};
