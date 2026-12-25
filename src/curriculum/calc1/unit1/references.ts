import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['THOMAS_ET15', '2.1', ['intuitive-limits'], 'visual_intuition', 'Look at how secant lines turn as the points merge. That picture is why limits were invented.'],
    ['THOMAS_ET15', '2.2', ['intuitive-limits', 'limit-laws', 'squeeze'], 'primary', 'Cover each solution and try the example first. The Squeeze Theorem closes the section.'],
    ['THOMAS_ET15', '2.4', ['intuitive-limits', 'squeeze'], 'worked_examples', 'Read the proof of the sin θ/θ limit with the lesson animation open.'],
    ['THOMAS_ET15', '2.6', ['infinity'], 'primary', 'Work the asymptote examples and check each sign with a test value.'],
    ['THOMAS_ET15', '2.5', ['continuity'], 'primary', 'Focus on the continuity test and the Intermediate Value Theorem.'],
    ['THOMAS_ET15', '2.3', ['epsilon-delta'], 'primary', 'Do the graph-reading examples before the algebraic ones.'],
    ['FME_8', 'CAPÍTULO II —', ['limit-laws'], 'drill_ladder', 'In Portuguese. Short graded sets of factoring and conjugate limits.'],
    ['FME_8', 'CAPÍTULO III', ['infinity'], 'drill_ladder', 'In Portuguese. Many limits at infinity of rational functions.'],
    ['SPIVAK_CALC4', '5 Limits', ['epsilon-delta'], 'honors_challenge', 'Slow, careful reading of the definition. Read it after you can do linear proofs.'],
    ['SPIVAK_CALC4', '7 Three', ['continuity'], 'honors_challenge', 'What continuity buys you, stated with full rigor.'],
  ],
  videos: [
    ['PL_CALC1', 'Introduction to Limits', ['intuitive-limits'], 'He builds the idea from secant lines and one-sided approaches, with every table worked by hand.'],
    ['PL_CALC1', 'Computing Limits with Algebraic Techniques', ['limit-laws'], 'A long run of 0/0 limits, factoring and conjugates, with the reasoning said aloud.'],
    ['PL_CALC1', 'Limits of Trigonometric Functions', ['squeeze'], 'Uses the sin x over x limit in many disguises.'],
    ['PL_CALC1', 'Limits at Infinity', ['infinity'], 'Shows why only the leading terms survive.'],
    ['PL_CALC1', 'Continuity', ['continuity'], 'Walks through the three conditions on graphs and piecewise functions.'],
    ['PL_CALC1', 'Formal Definition of a Limit', ['epsilon-delta'], 'Several complete epsilon and delta proofs, one line at a time.'],
  ],
};
