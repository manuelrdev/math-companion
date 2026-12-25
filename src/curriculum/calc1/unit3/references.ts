import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['THOMAS_ET15', '3.6', ['chain-rule'], 'primary', 'Name the inner function u in every example until it is automatic.'],
    ['THOMAS_ET15', '3.7', ['implicit'], 'primary', 'Watch where each dy/dx comes from.'],
    ['THOMAS_ET15', '3.8', ['logarithmic', 'inverse-derivatives'], 'primary', 'Logarithmic differentiation is explained near the end.'],
    ['THOMAS_ET15', '3.9', ['inverse-derivatives'], 'primary', 'Derive one formula yourself before you read the table.'],
    ['THOMAS_ET15', '3.11', ['linear-approximation'], 'primary', 'Compare each estimate with a calculator.'],
    ['THOMAS_ET15', '3.10', ['related-rates'], 'primary', 'Draw the picture before you read the solution.'],
    ['FME_8', 'IV. Derivada de uma', ['chain-rule'], 'drill_ladder', 'In Portuguese. A compact set for speed.'],
    ['FME_8', 'V. Derivada da', ['inverse-derivatives'], 'drill_ladder', 'In Portuguese. Inverse functions, with practice.'],
    ['SPIVAK_CALC4', '12 Inv', ['inverse-derivatives'], 'honors_challenge', 'When does an inverse exist, and when is it differentiable?'],
    ['THOMAS_STD15', '3.6', ['chain-rule'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '3.7', ['implicit'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '3.8', ['related-rates'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '3.9', ['linear-approximation'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '7.1', ['inverse-derivatives'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '7.2', ['logarithmic'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '7.6', ['inverse-derivatives'], 'worked_examples', 'The same topic in the regular edition.'],
  ],
  videos: [
    ['PL_CALC1', 'Lecture 2.6: Discussion of the Chain Rule for Derivatives of Functions', ['chain-rule'], 'Many nested examples, worked from the outside in.'],
    ['PL_CALC1', 'Lecture 2.7: Implicit Differentiation', ['implicit', 'logarithmic', 'inverse-derivatives'], 'Shows how the factor dy/dx appears. Logarithmic and inverse derivatives use the same step.'],
    ['PL_CALC1', 'Lecture 1.5: Slope of a Curve, Velocity, and Rates of Change', ['linear-approximation'], 'The playlist has no lecture on linear approximation. This one prepares the tangent line that you use for it.'],
    ['PL_CALC1', 'Lecture 2.8: Related Rates', ['related-rates'], 'A steady method for word problems.'],
  ],
};
