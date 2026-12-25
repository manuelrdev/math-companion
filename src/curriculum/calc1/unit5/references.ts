import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['THOMAS_ET15', '4.8', ['antiderivatives'], 'primary', 'Check every antiderivative by differentiating it.'],
    ['THOMAS_ET15', '5.1', ['riemann-sums'], 'primary', 'Work through one estimate by hand, with a sketch.'],
    ['THOMAS_ET15', '5.2', ['riemann-sums'], 'primary', 'Sigma notation and limits of sums.'],
    ['THOMAS_ET15', '5.3', ['definite-integral'], 'primary', 'Memorize the properties with a picture for each.'],
    ['THOMAS_ET15', '5.4', ['ftc', 'net-change'], 'primary', 'Read both parts and the proof of part 1.'],
    ['THOMAS_ET15', '5.5', ['substitution'], 'primary', 'Say what u and du are before you write anything else.'],
    ['THOMAS_ET15', '5.6', ['substitution'], 'worked_examples', 'Changing the limits, and symmetric functions.'],
    ['FME_8', 'CAPÍTULO IX', ['antiderivatives', 'riemann-sums', 'definite-integral'], 'drill_ladder', 'In Portuguese. A short introduction with exercises.'],
    ['SPIVAK_CALC4', '13 Int', ['definite-integral', 'riemann-sums'], 'honors_challenge', 'A careful definition with upper and lower sums.'],
    ['SPIVAK_CALC4', '14 The', ['ftc'], 'honors_challenge', 'The full proof, and surprising consequences.'],
  ],
  videos: [
    ['PL_CALC1', 'Antiderivatives and Indefinite Integrals', ['antiderivatives'], 'The basic table, used again and again.'],
    ['PL_CALC1', 'Area and Riemann Sums', ['riemann-sums'], 'From rectangles to the limit, by hand.'],
    ['PL_CALC1', 'The Definite Integral', ['definite-integral', 'net-change'], 'Signed area and the properties.'],
    ['PL_CALC1', 'Fundamental Theorem of Calculus', ['ftc', 'net-change'], 'Both parts with examples.'],
    ['PL_CALC1', 'Integration by Substitution', ['substitution'], 'How to find u, in many examples.'],
  ],
};
