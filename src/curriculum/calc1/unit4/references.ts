import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['THOMAS_ET15', '4.1', ['extreme-values'], 'primary', 'Look at the examples of functions without a maximum.'],
    ['THOMAS_ET15', '4.2', ['mean-value'], 'primary', 'Read the corollaries. Everything later depends on them.'],
    ['THOMAS_ET15', '4.3', ['first-derivative'], 'primary', 'Make a sign table for every example.'],
    ['THOMAS_ET15', '4.4', ['concavity', 'curve-sketching'], 'primary', 'Sketch first, then compare with the figure.'],
    ['THOMAS_ET15', '4.5', ['lhopital'], 'primary', 'Name the form before each use of the rule.'],
    ['THOMAS_ET15', '4.6', ['optimization'], 'primary', 'Set up the function yourself before you read on.'],
    ['THOMAS_ET15', '4.7', ['newton'], 'primary', 'Follow one example with a calculator in hand.'],
    ['THOMAS_STD15', '4.6', ['newton'], 'primary', 'The same method in the regular edition.'],
    ['FME_8', 'CAPÍTULO VIII', ['extreme-values', 'mean-value', 'first-derivative', 'concavity'], 'drill_ladder', 'In Portuguese. Many short exercises on maxima, minima and variation.'],
    ['SPIVAK_CALC4', '11 Sig', ['mean-value', 'concavity', 'curve-sketching'], 'honors_challenge', 'Proofs, and what can go wrong without the conditions.'],
    ['THOMAS_STD15', '4.1', ['extreme-values'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '4.2', ['mean-value'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '4.3', ['first-derivative'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '4.4', ['concavity', 'curve-sketching'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '4.5', ['optimization'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '7.5', ['lhopital'], 'primary', 'The same topic in the regular edition.'],
  ],
  videos: [
    ['PL_CALC1', 'Lecture 3.1: Increasing/Decreasing and Concavity of Functions', ['extreme-values'], 'Where a function turns around, with many examples.'],
    ['PL_CALC1', 'Lecture 3.2: A BRIEF Discussion of Rolle’s Theorem and Mean-Value Theorem', ['mean-value'], 'Six minutes on what the theorem says.'],
    ['PL_CALC1', 'Lecture 3.3: The First Derivative Test for Increasing and Decreasing', ['first-derivative'], 'Sign tables step by step.'],
    ['PL_CALC1', 'Lecture 3.4: The Second Derivative Test for Concavity of Functions', ['concavity'], 'Puts slope and bend together.'],
    ['PL_CALC1', 'Lecture 3.6: How to Sketch Graphs of Functions', ['curve-sketching'], 'Complete sketches, from the domain to the last detail.'],
    ['PL_CALC1', 'Lecture 3.5: Limits of Functions at Infinity', ['lhopital'], 'The playlist has no lecture on L’Hôpital’s rule. This one covers the limits at infinity that the rule helps with.'],
    ['PL_CALC1', 'Lecture 3.7: Optimization; Max/Min Application Problems', ['optimization'], 'Setting up word problems, slowly.'],
    ['PL_CALC1', 'Lecture 2.1: Introduction to the Derivative of a Function', ['newton'], 'The playlist has no lecture on Newton’s method. Review tangent lines here, then follow the hops in the picture.'],
  ],
};
