import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'area-between': {
    summary: 'Fill the region between two curves with thin strips. Each strip is as high as the distance between the curves: top minus bottom.',
    connection: [t`A = \int_a^b \left(@y:top{f(x)} - @x:bottom{g(x)}\right)dx`, 'Sweep the strip across the region. Then shift both curves down together: the area does not change, even when part of it lies below the axis.'],
    steps: [
      [t`@y:top{f(x)} = @x:bottom{g(x)}`, 'The points where the curves meet give the limits.', { x: -1, s: 0 }, ['ends']],
      [t`\left(@y:top{f(x)} - @x:bottom{g(x)}\right)\Delta x`, 'One strip: height times width.', { x: 0.5, s: 0 }, ['strip']],
      [t`A = \int_a^b (f - g)\,dx`, 'Add up all strips.', { x: 2, s: 0 }, ['region']],
      [t`(f + c) - (g + c) = f - g`, 'The position relative to the axis does not matter. Only the distance counts.', { x: 1, s: -2 }, ['strip', 'region']],
      [t`A = \int_c^d (\text{right} - \text{left})\,dy`, 'If the curves are easier as functions of $y$, use horizontal strips.'],
    ],
    pitfalls: [
      [t`\int_a^b (f - g)\,dx \text{ across a crossing}`, t`\int_a^b |f - g|\,dx: \text{ split at each crossing}`, 'After a crossing, top and bottom trade places.', '$x^3$ and $x$ on $[-1, 1]$: the simple integral is 0, but the area is $\\frac{1}{2}$.'],
      [t`\text{below the axis: subtract}`, t`\text{top} - \text{bottom, always}`, 'The difference takes care of all signs.', 'Between $y = 0$ and $y = -1$ on $[0, 1]$: $0 - (-1) = 1$.'],
    ],
    formulas: [['Vertical strips', t`\int_a^b (\text{top} - \text{bottom})\,dx`], ['Horizontal strips', t`\int_c^d (\text{right} - \text{left})\,dy`]],
    skills: { basic: ['Find areas between curves', 'a strip that sweeps a region'], split: ['Split at crossings', 'a strip that sweeps a region'], horizontal: ['Use horizontal strips', 'a strip that sweeps a region'] },
  },
  'average-value': {
    summary: 'Imagine the area under a curve as water in a tank. When the waves settle, the water stands at the average height.',
    connection: [t`@m:level{\bar{f}} = \frac{1}{b - a}@A:area{\int_a^b f(x)\,dx}`, 'Let the water settle. The hills fill the valleys, and the violet region becomes a rectangle with the same area.'],
    steps: [
      [t`\frac{f(x_1) + \dots + f(x_n)}{n}`, 'The usual average of $n$ samples.', { s: 0, b: 5 }, ['curve']],
      [t`\frac{1}{b-a}\sum f(x_i)\,\Delta x`, 'The same number, because $\\frac{1}{n} = \\frac{\\Delta x}{b - a}$. This is a Riemann sum.', { s: 0, b: 5 }, ['area']],
      [t`@m:level{\bar{f}} = \frac{1}{b-a}\int_a^b f(x)\,dx`, 'With more and more samples, the sum becomes an integral.', { s: 1, b: 5 }, ['level']],
      [t`\bar{f} \cdot (b - a) = @A:area{\int_a^b f(x)\,dx}`, 'A rectangle with the average height has the same area.', { s: 1, b: 5 }, ['area', 'level']],
      [t`f(c) = \bar{f} \text{ for some } c`, 'A continuous function takes on its average value somewhere. This is the mean value theorem for integrals.', { s: 1, b: 5 }, ['hit']],
    ],
    pitfalls: [
      [t`\bar{f} = \frac{f(a) + f(b)}{2}`, t`\bar{f} = \frac{1}{b-a}\int_a^b f\,dx`, 'The average of the two ends is right only for lines.', '$x^2$ on $[0, 3]$: the ends give 4.5, but the average is 3.'],
      [t`\bar{f} = \int_a^b f\,dx`, t`\text{divide by the length } b - a`, 'The integral is an area, not a height.', 'The constant 5 on $[0, 2]$ has the average 5, not 10.'],
    ],
    formulas: [['Average value', t`\bar{f} = \frac{1}{b-a}\int_a^b f(x)\,dx`]],
    skills: { compute: ['Compute average values', 'water that settles'], find: ['Find where the average is reached', 'water that settles'], apply: ['Use averages', 'water that settles'] },
  },
  'cross-sections': {
    summary: 'Cut a solid into thin slices like a loaf of bread. If you know the area of every slice, the volume is one integral.',
    connection: [t`V = \int_a^b @A:slice{A(x)}\,dx`, 'Sweep the slice along the axis. The base is a disk, and every slice is a square. Below, you see the area of the slice as a height.'],
    steps: [
      [t`\Delta V \approx @A:slice{A(x)}\,\Delta x`, 'A thin slice: area times thickness.', { x: -1, kind: 1 }, ['slice']],
      [t`V = \int_a^b @A:slice{A(x)}\,dx`, 'Add up all slices.', { x: 1.98, kind: 1 }, ['slice', 'graph']],
      [t`s(x) = 2\sqrt{4 - x^2}`, 'Read the side of the slice from the base: top minus bottom.', { x: 0.5, kind: 1 }, ['base', 'side']],
      [t`A(x) = s^2 = 4(4 - x^2)`, 'Square slices. For half disks it is $\\frac{\\pi}{8}s^2$, for equilateral triangles $\\frac{\\sqrt{3}}{4}s^2$.', { x: 0.5, kind: 1 }, ['slice', 'side']],
      [t`V = \int_{-2}^{2} 4(4 - x^2)\,dx = \frac{128}{3}`, 'The shape of the slice changes only a constant factor.', { x: 0.5, kind: 2 }, ['slice']],
    ],
    pitfalls: [
      [t`A(x) = 4 - x^2`, t`A(x) = \left(2\sqrt{4 - x^2}\right)^2`, 'The slice runs from the lower to the upper edge of the base, not from the axis.', 'At $x = 0$ the side is the whole diameter, 4, so the area is 16.'],
      [t`\text{Half disk: } A = \tfrac{1}{2}\pi s^2`, t`A = \tfrac{1}{2}\pi\left(\tfrac{s}{2}\right)^2 = \tfrac{\pi}{8}s^2`, '$s$ is the diameter, so the radius is half of it.', 'With $s = 2$: radius 1, area $\\frac{\\pi}{2} \\approx 1.57$.'],
    ],
    formulas: [['Volume', t`V = \int_a^b A(x)\,dx`], ['Slices with side s', t`\text{square } s^2, \; \text{half disk } \tfrac{\pi}{8}s^2, \; \text{equilateral } \tfrac{\sqrt{3}}{4}s^2`]],
    skills: { squares: ['Use square slices', 'a solid cut into slices'], shapes: ['Use other slices', 'a solid cut into slices'], classic: ['Derive classic volumes', 'a solid cut into slices'] },
  },
  'disks-washers': {
    summary: 'Turn a region around an axis, and each strip sweeps out a disk. If the strip does not touch the axis, the disk has a hole.',
    connection: [t`V = \pi\int_a^b \left(@y:outer{R(x)}^2 - @x:inner{r(x)}^2\right)dx`, 'Turn the region with the first slider. Move the slice with the second. Raise $r$ to open a hole.'],
    steps: [
      [t`\text{strip} \to \text{disk}`, 'The strip turns once around the axis.', { turn: 90, x: 2, r: 0 }, ['region', 'slice']],
      [t`A(x) = \pi\,@y:outer{R(x)}^2`, 'The slice is a full disk. Its radius is the height of the curve.', { turn: 360, x: 2, r: 0 }, ['slice', 'outer']],
      [t`V = \pi\int_a^b @y:outer{R(x)}^2\,dx`, 'The slicing method with circular slices.', { turn: 360, x: 3, r: 0 }, ['slice']],
      [t`A(x) = \pi\left(@y:outer{R}^2 - @x:inner{r}^2\right)`, 'With a hole: a washer. Subtract the areas.', { turn: 360, x: 3, r: 0.6 }, ['slice', 'inner', 'outer']],
      [t`\text{axis } y = k: \; R = |f(x) - k|`, 'For another axis, measure the radii from there. For the $y$-axis, use slices in $y$.'],
    ],
    pitfalls: [
      [t`\pi\int (R - r)^2\,dx`, t`\pi\int (R^2 - r^2)\,dx`, 'Square each radius first, then subtract.', 'With $R = 3$ and $r = 2$: the ring has area $5\\pi$, not $\\pi$.'],
      [t`\pi\int f(x)\,dx`, t`\pi\int f(x)^2\,dx`, 'The area of a disk contains the square of the radius.', 'For a cylinder with radius 2 and length 1: $4\\pi$, not $2\\pi$.'],
    ],
    formulas: [['Disks', t`V = \pi\int_a^b R(x)^2\,dx`], ['Washers', t`V = \pi\int_a^b \left(R(x)^2 - r(x)^2\right)dx`]],
    skills: { disks: ['Use disks', 'a region that turns around an axis'], washers: ['Use washers', 'a region that turns around an axis'], axis: ['Use other axes', 'a region that turns around an axis'] },
  },
};
