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
  'cylindrical-shells': {
    summary: 'Turn a thin upright strip around the axis next to it, and it sweeps out a tube. Cut the tube open and roll it flat: a thin sheet, as long as the circle was.',
    connection: [t`V = \int_a^b @x:circ{2\pi x}\cdot @y:height{f(x)}\,dx`, 'Unroll the tube with the first slider. Its length is the circumference $2\\pi x$ and its height is the height of the curve. Then choose another radius.'],
    steps: [
      [t`\text{strip at } x \to \text{tube}`, 'The strip runs parallel to the axis. Turning it gives a hollow cylinder with radius $x$.', { u: 0, x: 1.2 }, ['wall', 'region']],
      [t`@x:circ{2\pi x}`, 'Cut the tube and unroll it. The circle becomes a straight edge.', { u: 1, x: 1.2 }, ['circ', 'wall']],
      [t`\Delta V \approx @x:circ{2\pi x}\cdot @y:height{f(x)}\cdot \Delta x`, 'Length times height times thickness, as for a sheet of paper.', { u: 1, x: 1.2 }, ['circ', 'height']],
      [t`V = 2\pi\int_a^b x\,f(x)\,dx`, 'Add up all tubes, from the inside to the outside.', { u: 0, x: 1.9 }, ['wall']],
      [t`\text{axis } x = k: \; \text{radius } |x - k|`, 'For another axis, only the radius changes. The height is still top minus bottom.'],
    ],
    pitfalls: [
      [t`2\pi\int f(x)\,dx`, t`2\pi\int x\,f(x)\,dx`, 'Each tube has its own radius. Strips farther out sweep a longer way.', 'A cylinder with radius 3 and height 1: $2\\pi\\int_0^3 x\\,dx = 9\\pi$ is right, but $2\\pi\\int_0^3 1\\,dx = 6\\pi$.'],
      [t`\pi\int (R^2 - r^2)\,dx \text{ with upright strips}`, t`\text{strip parallel to the axis: shells}`, 'A strip at right angles to the axis gives a washer. A parallel strip gives a shell.', 'Under $y = x^2$ on $[0, 1]$, around the $y$-axis: shells give $\\frac{\\pi}{2}$.'],
    ],
    formulas: [['Shells around the y-axis', t`V = 2\pi\int_a^b x\,f(x)\,dx`], ['General shell', t`V = \int 2\pi\,(\text{radius})(\text{height})\,dx`]],
    skills: { shells: ['Use shells', 'a tube that unrolls'], axis: ['Use shells around other axes', 'a tube that unrolls'], choose: ['Choose shells or washers', 'a tube that unrolls'] },
  },
  'arc-length': {
    summary: 'How long is a curve? Lay straight sticks along it and add their lengths. With more and shorter sticks, the sum approaches the true length.',
    connection: [t`L = \int_a^b \sqrt{1 + f'(x)^2}\,dx, \quad @m:ds{ds}^2 = @x:dx{dx}^2 + @y:dy{dy}^2`, 'Add chords with the first slider and compare the two lengths. The second slider shows one chord as the hypotenuse of a small right triangle.'],
    steps: [
      [t`L \approx \sum \text{chords}`, 'A polygon with its corners on the curve is a little too short.', { n: 3, x: 1 }, ['chord', 'curve']],
      [t`@m:ds{\Delta s} = \sqrt{@x:dx{\Delta x}^2 + @y:dy{\Delta y}^2}`, 'Each chord comes from the Pythagorean theorem.', { n: 4, x: 1.5 }, ['ds', 'dx', 'dy']],
      [t`\Delta s = \sqrt{1 + \left(\frac{\Delta y}{\Delta x}\right)^2}\,\Delta x`, 'Take $\\Delta x$ out of the root. What stays inside is a slope.', { n: 4, x: 1.5 }, ['ds', 'dx', 'dy']],
      [t`L = \int_a^b \sqrt{1 + f'(x)^2}\,dx`, 'With shorter chords, the slope of the chord becomes the slope of the curve.', { n: 24, x: 1.5 }, ['chord', 'curve']],
      [t`L \ge \sqrt{(b - a)^2 + (f(b) - f(a))^2}`, 'A quick check: no curve is shorter than the straight line between its ends.', { n: 1, x: 1.5 }, ['chord', 'curve']],
    ],
    pitfalls: [
      [t`\sqrt{1 + f'(x)^2} = 1 + f'(x)`, t`\sqrt{1 + f'(x)^2} \text{ stays, unless it is a perfect square}`, 'The root of a sum is not the sum of the roots.', 'For $y = x$ on $[0, 1]$: the length is $\\sqrt{2} \\approx 1.41$, not 2.'],
      [t`\int_a^b \sqrt{1 + f(x)^2}\,dx`, t`\int_a^b \sqrt{1 + f'(x)^2}\,dx`, 'The slope decides the length, not the height.', 'The level line $y = 5$ on $[0, 1]$ has length 1, not $\\sqrt{26}$.'],
    ],
    formulas: [['Arc length', t`L = \int_a^b \sqrt{1 + f'(x)^2}\,dx`], ['Length element', t`ds = \sqrt{dx^2 + dy^2}`]],
    skills: { setup: ['Set up a length', 'chords along a curve'], compute: ['Compute lengths', 'chords along a curve'], square: ['Spot perfect squares', 'chords along a curve'] },
  },
  'surface-area': {
    summary: 'Turn a curve around an axis and it sweeps out a surface, like a vase on a wheel. Cut the surface into narrow bands. Each band is almost a flat strip.',
    connection: [t`S = \int_a^b 2\pi\,@y:radius{f(x)}\,@m:ds{\sqrt{1 + f'(x)^2}\,dx}`, 'Turn the curve, then move the band. Its area is the way around times its slanted width.'],
    steps: [
      [t`\text{piece of the curve} \to \text{band}`, 'A short piece of the curve sweeps out a band.', { turn: 200, x: 2, w: 0.6 }, ['band', 'ds']],
      [t`2\pi\,@y:radius{f(x)}`, 'The way around: the circumference at the height of the curve.', { turn: 360, x: 2, w: 0.6 }, ['band', 'radius']],
      [t`@m:ds{ds} = \sqrt{1 + f'(x)^2}\,dx`, 'The width of the band is measured along the curve, not along the axis.', { turn: 360, x: 0.4, w: 0.6 }, ['ds']],
      [t`S = \int_a^b 2\pi\,@y:radius{f(x)}\sqrt{1 + f'(x)^2}\,dx`, 'Add up all bands.', { turn: 360, x: 3, w: 0.6 }, ['band']],
      [t`\text{around the } y\text{-axis: } S = \int 2\pi x\,ds`, 'The radius is always the distance from the axis. The factor $ds$ stays the same.'],
    ],
    pitfalls: [
      [t`\int 2\pi f(x)\,dx`, t`\int 2\pi f(x)\sqrt{1 + f'(x)^2}\,dx`, 'For volumes, the slant does not matter in the limit. For surfaces, it does.', 'A cone from $y = x$ on $[0, 1]$: the surface is $\\pi\\sqrt{2}$, but without the root you get $\\pi$.'],
      [t`\text{around the } y\text{-axis: } 2\pi f(x)\,ds`, t`\text{around the } y\text{-axis: } 2\pi x\,ds`, 'Use the distance from the axis you turn around.', 'A level disk $y = 3$, $0 \\le x \\le 1$ has area $\\pi$: $\\int_0^1 2\\pi x\\,dx = \\pi$.'],
    ],
    formulas: [['Around the x-axis', t`S = \int_a^b 2\pi f(x)\sqrt{1 + f'(x)^2}\,dx`], ['Around the y-axis', t`S = \int_a^b 2\pi x\sqrt{1 + f'(x)^2}\,dx`]],
    skills: { setup: ['Set up a surface area', 'a curve on a potter’s wheel'], compute: ['Compute surfaces', 'a curve on a potter’s wheel'], yaxis: ['Turn around the y-axis', 'a curve on a potter’s wheel'] },
  },
  'work-moments': {
    summary: 'Force times distance is easy when nothing changes. When the force or the distance changes along the way, cut the job into thin slices and add. Balance points work the same way.',
    connection: [t`W = \int_a^b @y:force{F(x)}\,@x:way{dx}`, 'Picture 1 stretches a spring, and the shaded area is the work. Picture 2 lifts a layer of water out of a tank. Picture 3 looks for the point where a plate balances.'],
    steps: [
      [t`@y:force{F(x)} = kx`, 'A spring pulls back harder the farther you stretch it.', { kind: 1, s: 0.6 }, ['force']],
      [t`@A:work{W} = \int_0^{x} kt\,dt = \tfrac{1}{2}kx^2`, 'For a short stretch, the force is almost constant. Add up force times distance: an area.', { kind: 1, s: 1 }, ['work', 'force']],
      [t`W = \int (\text{weight of the layer}) \cdot @x:way{(\text{way up})}`, 'In a tank, each layer has its own way to the top.', { kind: 2, s: 0.7 }, ['layer', 'way']],
      [t`F = \int (\text{pressure}) \cdot (\text{width})\,dy`, 'Fluid force on a dam: the pressure grows with the depth, so slice the wall into level strips.', { kind: 2, s: 0.3 }, ['layer']],
      [t`@m:center{\bar{x}} = \frac{\int x\,dm}{\int dm}`, 'The balance point is the average position, weighted by mass.', { kind: 3, s: 0.667 }, ['center', 'plate']],
    ],
    pitfalls: [
      [t`W = F(b) \cdot b`, t`W = \int_0^b F(x)\,dx`, 'The largest force acts only at the end.', 'A spring with $F = 2x$, stretched by 3: the work is 9, not 18.'],
      [t`\text{every layer is lifted by the full height}`, t`\text{a layer at depth } y \text{ is lifted by } y`, 'Water near the top has almost no way to go.', 'For a full box-shaped tank, the average way is half the depth.'],
    ],
    formulas: [['Work', t`W = \int_a^b F(x)\,dx`], ['Fluid force', t`F = \int \rho g\,(\text{depth})(\text{width})\,dy`], ['Center of a plate', t`\bar{x} = \frac{1}{A}\int_a^b x f(x)\,dx, \quad \bar{y} = \frac{1}{A}\int_a^b \tfrac{1}{2}f(x)^2\,dx`]],
    skills: { work: ['Compute work', 'a spring, a tank and a balance'], pumping: ['Lift liquids and chains', 'a spring, a tank and a balance'], force: ['Compute fluid forces', 'a spring, a tank and a balance'], balance: ['Find balance points', 'a spring, a tank and a balance'] },
  },
};
