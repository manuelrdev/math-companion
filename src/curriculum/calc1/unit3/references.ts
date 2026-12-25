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
  ],
  videos: [
    ['PL_CALC1', 'The Chain Rule', ['chain-rule'], 'Many nested examples, worked from the outside in.'],
    ['PL_CALC1', 'Implicit Differentiation', ['implicit', 'logarithmic'], 'Shows how the factor dy/dx appears, again and again.'],
    ['PL_CALC1', 'Derivatives of Inverse Functions', ['inverse-derivatives'], 'Compare the algebra with the mirrored triangles here.'],
    ['PL_CALC1', 'Linear Approximation and Differentials', ['linear-approximation'], 'From tangent lines to error estimates.'],
    ['PL_CALC1', 'Related Rates', ['related-rates'], 'A steady method for word problems.'],
  ],
};
