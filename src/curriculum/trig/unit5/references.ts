import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['OPENSTAX_AT2E', '10.1', ['law-of-sines'], 'primary', 'Redraw the figures of the ambiguous case yourself.'],
    ['OPENSTAX_AT2E', '10.2', ['law-of-cosines'], 'primary', 'Decide which law to use before you calculate.'],
    ['OPENSTAX_AT2E', '10.3', ['polar'], 'primary', 'Convert points and equations in both directions.'],
    ['OPENSTAX_AT2E', '10.4', ['polar'], 'visual_intuition', 'A gallery of polar curves.'],
    ['OPENSTAX_AT2E', '10.5', ['de-moivre'], 'primary', 'Polar form, powers and roots in one section.'],
    ['OPENSTAX_AT2E', '10.8', ['vectors'], 'primary', 'Components, unit vectors and the dot product.'],
    ['LANG_BM', '§2. POLAR', ['de-moivre'], 'honors_challenge', 'Compact and elegant. Read it with a pencil.'],
    ['FME_6', 'III.', ['de-moivre'], 'drill_ladder', 'In Portuguese. Practice for the trigonometric form.'],
    ['FME_6', 'IV.', ['de-moivre'], 'drill_ladder', 'In Portuguese. Powers of complex numbers.'],
    ['FME_3', 'APÊNDICE B', ['law-of-sines', 'law-of-cosines'], 'drill_ladder', 'In Portuguese. Problems on general triangles.'],
    ['STEWART_SM', '6.5', ['law-of-sines'], 'worked_examples', 'All three outcomes of the ambiguous case appear.'],
    ['STEWART_SM', '8.1', ['polar'], 'worked_examples', 'Many quick conversions.'],
  ],
  videos: [
    ['PL_PRE', 'How to Use the Law of Sines in Trigonometry (Trigonometry 32)', ['law-of-sines'], 'Goes through the ambiguous case slowly.'],
    ['PL_PRE', 'How to Use the Law of Cosines in Trigonometry (Trigonometry 33)', ['law-of-cosines'], 'Shows when each law is the right tool.'],
    ['PL_PRE', 'How to Graph Basic Polar Equations (Trigonometry 41)', ['polar'], 'Helps you see how polar graphs are traced.'],
    ['PL_PRE', 'How to Convert From Rectangular Coordinates to Polar Coordinates (Trigonometry 38)', ['de-moivre'], 'The playlist has no lecture on complex numbers in polar form. The conversion shown here is the same calculation.'],
    ['PL_PRE', 'How to Use the Law of Cosines in Trigonometry (Trigonometry 33)', ['vectors'], 'The playlist has no lecture on vectors. The law of cosines shown here is what makes the dot product work.'],
  ],
};
