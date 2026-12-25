import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'area-between': {
    idea: t`Cut the region into thin strips. Each strip is as long as the distance between the curves at that place: top minus bottom. Then add the strips.`,
    rule: ['Area between curves', [t`$f$ and $g$ are continuous on $[a, b]$.`, t`$f(x) \ge g(x)$ there.`], t`A = \int_a^b (f(x) - g(x))\,dx`],
    solve: ['Find the area', t`Sketch and find the meeting points.`, t`Which curve is on top? Test one number between them.`, t`If the curves change places, split the integral.`, t`If upright strips need several cases, use level ones: right minus left.`],
    insight: t`The formula also holds where both curves are below the axis. Shift both up by the same amount: the difference does not change. Look for a move that leaves the question the same.`,
  },
  'average-value': {
    idea: t`Let the hills of a sandy landscape slide into the valleys until it is flat. The height of the flat sand is the average value. No sand was lost.`,
    rule: ['Mean value theorem for integrals', [t`$f$ is continuous on $[a, b]$ with $a < b$.`], t`f(c) = \frac{1}{b - a}\int_a^b f(x)\,dx \text{ for some } c \text{ in } [a, b]`],
    solve: ['Find an average', t`Integrate over the interval.`, t`Divide by its length.`, t`Compare with the graph: the average lies between the smallest and the largest value.`, t`To find $c$, solve $f(c) = $ average.`],
    insight: t`The proof combines two theorems: the average lies between minimum and maximum, and a continuous function reaches everything between them.`,
  },
  'cross-sections': {
    idea: t`Slice a loaf of bread. If you know the area of every slice, you know the volume, whatever the shape of the loaf.`,
    rule: ['Volume by slicing', [t`$A(x)$ is the area of the slice at $x$.`, t`$A$ is continuous on $[a, b]$.`], t`V = \int_a^b A(x)\,dx`],
    solve: ['Set up a volume', t`Draw the base and one slice.`, t`Find the length of the slice inside the base: top minus bottom.`, t`Use it to write the area of the slice.`, t`Integrate in the direction in which the slices are stacked.`],
    insight: t`Two solids with equal slices at every height have equal volumes, even if one leans. You can push a stack of coins sideways without changing it.`,
  },
  'disks-washers': {
    idea: t`Turn a region around a line and each thin strip at right angles to it sweeps out a coin. If the region does not touch the line, the coin has a hole.`,
    rule: ['Washers', [t`Slices are at right angles to the axis.`, t`$R(x) \ge r(x) \ge 0$ are the distances from the axis.`], t`V = \pi\int_a^b \left(R(x)^2 - r(x)^2\right)dx`],
    solve: ['Set up washers', t`Draw the region, the axis and one strip at right angles to it.`, t`Outer radius: from the axis to the far edge. Inner radius: to the near edge.`, t`Square each radius separately, then subtract.`, t`For another axis, adjust both radii.`],
    insight: t`$R^2 - r^2$ is not $(R - r)^2$. In the second form you would melt the hole shut. Attach a picture to each part of a formula and such mistakes become visible.`,
  },
  'cylindrical-shells': {
    idea: t`Think of the rings of an onion or a tree trunk. Unroll one thin ring and you have a flat sheet: as long as its circumference, as high as the curve.`,
    rule: ['Shells', [t`Strips are parallel to the axis.`, t`The region lies on one side of the axis.`], t`V = \int_a^b 2\pi\,(\text{radius})(\text{height})\,dx`],
    solve: ['Set up shells', t`Draw one strip parallel to the axis.`, t`Radius: its distance from the axis.`, t`Height: the length of the strip.`, t`Compare with washers. Take the method that does not force you to solve for the other variable.`],
    insight: t`Two correct methods must give the same volume. Compute an easy case both ways. That tests your setup better than reading it again.`,
  },
  'arc-length': {
    idea: t`Lay a chain along the curve. Each small link is almost straight, so Pythagoras gives its length. Shorter links follow the curve better.`,
    rule: ['Arc length', [t`$f'$ is continuous on $[a, b]$.`], t`L = \int_a^b \sqrt{1 + f'(x)^2}\,dx`],
    solve: ['Compute a length', t`Differentiate and square.`, t`Add 1 and try to write the result as a perfect square.`, t`If that fails, substitute, or estimate with a computer.`, t`Compare with the straight distance. The length must be larger.`],
    insight: t`Getting close is not enough. A staircase with tiny steps comes as close to the diagonal of a square as you like, but its length stays 2. The slopes have to approach as well.`,
  },
  'surface-area': {
    idea: t`Paint the surface with a brush that goes around once for each thin ring. The brush must be as wide as the slanted piece of the curve, not as wide as its shadow on the axis.`,
    rule: ['Surface of revolution', [t`$f'$ is continuous and $f \ge 0$ on $[a, b]$.`, t`The curve turns around the $x$-axis.`], t`S = \int_a^b 2\pi f(x)\sqrt{1 + f'(x)^2}\,dx`],
    solve: ['Set up the integral', t`Radius: the distance from the axis of rotation.`, t`Width: $ds = \sqrt{1 + f'(x)^2}\,dx$.`, t`Multiply by $2\pi$ and simplify before you integrate.`, t`Try to pull the radius under the root.`],
    insight: t`For volumes, the slant could be ignored, for surfaces it cannot. In the first case the error shrinks faster than the slice, in the second it does not. Ask how fast an error goes to 0.`,
  },
  'work-moments': {
    idea: t`Lifting a bucket that leaks gets easier on the way up. No single force describes the job. So cut the way into tiny pieces, on which the force hardly changes, and add.`,
    rule: ['Work of a changing force', [t`The force $F(x)$ is continuous and points along the way.`], t`W = \int_a^b F(x)\,dx`],
    solve: ['Slice a physical problem', t`Choose an axis and say where 0 is.`, t`Take one thin slice at $x$.`, t`Write its weight, and the way it travels, or its pressure and area.`, t`Multiply, integrate over all slices, and check the units.`],
    insight: t`The formula is the last step, not the first. Every one of these integrals comes from the same thought: small piece, simple law, sum, limit.`,
  },
};
