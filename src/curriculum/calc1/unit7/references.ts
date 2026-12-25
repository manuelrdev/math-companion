import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['THOMAS_ET15', '7.1', ['ln-as-integral', 'exp-inverse-transcendentals'], 'primary', 'The logarithm first, then its inverse. The order is the point.'],
    ['THOMAS_ET15', '1.6', ['exp-inverse-transcendentals'], 'visual_intuition', 'Mirror images and what makes an inverse possible.'],
    ['THOMAS_ET15', '3.8', ['exp-inverse-transcendentals'], 'worked_examples', 'Slopes of inverse functions.'],
    ['THOMAS_ET15', '7.2', ['separable-ode'], 'primary', 'Separate, integrate, then use the starting value.'],
    ['THOMAS_ET15', '3.9', ['inverse-trig-calculus'], 'primary', 'Derivatives of the inverse trigonometric functions.'],
    ['THOMAS_ET15', '7.3', ['hyperbolic-functions'], 'primary', 'Compare every identity with its circular twin.'],
    ['THOMAS_ET15', '7.4', ['relative-growth'], 'primary', 'Short section. Read it with the race picture open.'],
    ['THOMAS_ET15', '4.5', ['relative-growth'], 'worked_examples', 'L’Hôpital’s rule, the main tool here.'],
    ['THOMAS_STD15', '7.1', ['exp-inverse-transcendentals'], 'primary', 'Inverse functions in the regular edition.'],
    ['THOMAS_STD15', '7.2', ['ln-as-integral'], 'primary', 'The logarithm as an integral in the regular edition.'],
    ['THOMAS_STD15', '7.3', ['exp-inverse-transcendentals'], 'worked_examples', 'Exponential functions and their integrals.'],
    ['THOMAS_STD15', '7.4', ['separable-ode'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '7.6', ['inverse-trig-calculus'], 'primary', 'Derivatives and the two integral forms.'],
    ['THOMAS_STD15', '7.7', ['hyperbolic-functions'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '7.8', ['relative-growth'], 'primary', 'The same topic in the regular edition.'],
    ['SPIVAK_CALC4', '18 The', ['ln-as-integral', 'exp-inverse-transcendentals', 'separable-ode'], 'honors_challenge', 'Why the logarithm is defined as an integral.'],
    ['SPIVAK_CALC4', '12 Inv', ['exp-inverse-transcendentals'], 'honors_challenge', 'A careful proof of the rule for inverse slopes.'],
  ],
  videos: [
    ['PL_CALC1', 'Lecture 4.5: The Fundamental Theorem of Calculus', ['ln-as-integral'], 'The playlist does not define the logarithm. This lecture explains why an area with a moving end has a derivative.'],
    ['PL_CALC1', 'Lecture 2.7: Implicit Differentiation', ['exp-inverse-transcendentals'], 'The playlist does not cover inverse functions. Implicit differentiation is the step that gives their slopes.'],
    ['PL_CALC1', 'Lecture 4.1: An Introduction to the Indefinite Integral', ['separable-ode'], 'The playlist has no lecture on separable equations. After separating, you need exactly these integrals.'],
    ['PL_CALC1', 'Lecture 4.2: Integration by Substitution', ['inverse-trig-calculus'], 'The playlist does not reach these forms. The substitutions that lead to them are explained here.'],
    ['PL_CALC1', 'Lecture 2.2: Techniques of Differentiation (Finding Derivatives of Functions Easily)', ['hyperbolic-functions'], 'The playlist does not cover hyperbolic functions. The same rules apply to their exponentials.'],
    ['PL_CALC1', 'Lecture 3.5: Limits of Functions at Infinity', ['relative-growth'], 'Limits at infinity, the tool for every comparison of growth.'],
  ],
};
