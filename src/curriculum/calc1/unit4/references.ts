import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['THOMAS_ET15', '4.1', ['extreme-values'], 'primary', 'Look at the examples of functions without a maximum.'],
    ['THOMAS_ET15', '4.2', ['mean-value'], 'primary', 'Read the corollaries. Everything later depends on them.'],
    ['THOMAS_ET15', '4.3', ['first-derivative'], 'primary', 'Make a sign table for every example.'],
    ['THOMAS_ET15', '4.4', ['concavity', 'curve-sketching'], 'primary', 'Sketch first, then compare with the figure.'],
    ['THOMAS_ET15', '4.5', ['lhopital'], 'primary', 'Name the form before each use of the rule.'],
    ['THOMAS_ET15', '4.6', ['optimization'], 'primary', 'Set up the function yourself before you read on.'],
    ['FME_8', 'CAPÍTULO VIII', ['extreme-values', 'mean-value', 'first-derivative', 'concavity'], 'drill_ladder', 'In Portuguese. Many short exercises on maxima, minima and variation.'],
    ['SPIVAK_CALC4', '11 Sig', ['mean-value', 'concavity', 'curve-sketching'], 'honors_challenge', 'Proofs, and what can go wrong without the conditions.'],
  ],
  videos: [
    ['PL_CALC1', 'Absolute Extrema', ['extreme-values'], 'The closed interval method with many examples.'],
    ['PL_CALC1', 'Mean Value Theorem', ['mean-value'], 'What the theorem says, and what it does not.'],
    ['PL_CALC1', 'First Derivative Test', ['first-derivative'], 'Sign tables step by step.'],
    ['PL_CALC1', 'Concavity and the Second Derivative Test', ['concavity', 'curve-sketching'], 'Puts slope and bend together.'],
    ['PL_CALC1', 'L’Hôpital’s Rule', ['lhopital'], 'All forms, including powers.'],
    ['PL_CALC1', 'Optimization', ['optimization'], 'Setting up word problems, slowly.'],
  ],
};
