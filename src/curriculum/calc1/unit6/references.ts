import type { UnitReferences } from '../../authoring';

export const references: UnitReferences = {
  books: [
    ['THOMAS_ET15', '5.6', ['area-between'], 'primary', 'The second half treats the area between curves.'],
    ['THOMAS_ET15', '5.3', ['average-value'], 'primary', 'The average value is at the end of the section.'],
    ['THOMAS_ET15', '6.1', ['cross-sections', 'disks-washers'], 'primary', 'Draw the slice before you write the integral.'],
    ['THOMAS_ET15', '6.2', ['cylindrical-shells'], 'primary', 'Compare the shell picture with the washer picture for the same solid.'],
    ['THOMAS_ET15', '6.3', ['arc-length'], 'primary', 'Look for the perfect square in the examples.'],
    ['THOMAS_ET15', '6.4', ['surface-area'], 'primary', 'See why the slant matters here, but not for volumes.'],
    ['THOMAS_ET15', '6.5', ['work-moments'], 'primary', 'Choose where depth 0 is before you write anything else.'],
    ['THOMAS_ET15', '6.6', ['work-moments'], 'worked_examples', 'Balance points of rods and plates.'],
    ['THOMAS_STD15', '5.6', ['area-between'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '5.3', ['average-value'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '6.1', ['cross-sections', 'disks-washers'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '6.2', ['cylindrical-shells'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '6.3', ['arc-length'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '6.4', ['surface-area'], 'primary', 'The same topic in the regular edition.'],
    ['THOMAS_STD15', '6.5', ['work-moments'], 'primary', 'Work and fluid forces in the regular edition.'],
    ['THOMAS_STD15', '6.6', ['work-moments'], 'worked_examples', 'Balance points in the regular edition.'],
    ['FME_8', 'V. Uma', ['disks-washers'], 'worked_examples', 'In Portuguese. Volumes of revolution in three pages.'],
    ['SPIVAK_CALC4', '13 Int', ['average-value', 'arc-length'], 'honors_challenge', 'What an integral is, defined with care.'],
  ],
  videos: [
    ['PL_CALC1', 'Lecture 5.1: Finding Area Between Two Curves', ['area-between'], 'Many sketches, vertical and horizontal strips.'],
    ['PL_CALC1', 'Lecture 4.5: The Fundamental Theorem of Calculus', ['average-value'], 'The theorem behind the average value of a function.'],
    ['PL_CALC1', 'Lecture 5.2: Volume of Solids By Disks and Washers Method', ['cross-sections', 'disks-washers'], 'Slices first, then different axes, step by step.'],
    ['PL_CALC1', 'Lecture 5.3: Volume of Solids By Cylindrical Shells Method', ['cylindrical-shells'], 'When shells are easier than washers.'],
    ['PL_CALC1', 'Lecture 5.4: Finding the Length of a Curve on a Plane', ['arc-length'], 'Setting up the root, slowly.'],
    ['PL_CALC1', 'Lecture 5.4: Finding the Length of a Curve on a Plane', ['surface-area'], 'The last lecture of the playlist. It does not reach surfaces, but the slanted width of a band is the length element shown here.'],
    ['PL_CALC1', 'Lecture 4.4: The Evaluation of Definite Integrals', ['work-moments'], 'The playlist has no lecture on work. Every problem in this lesson ends with a definite integral like these.'],
  ],
};
