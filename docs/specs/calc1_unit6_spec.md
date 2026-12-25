# Applications of Integration

Unit `calc1.u6`, 8 lessons.

## Area Between Curves

Fill the region between two curves with thin strips. Each strip is as high as the distance between the curves: top minus bottom.

- **Scene:** Sweeping strips. The region between a parabola and a line, with a movable strip. Both curves can be shifted together.
- **Controls:** $\text{sweep}$ from -1 to 2, $\text{shift}$ from -3 to 0
- **Formulas:** Vertical strips: $\int_a^b (\text{top} - \text{bottom})\,dx$; Horizontal strips: $\int_c^d (\text{right} - \text{left})\,dy$
- **Skills:** Find areas between curves; Split at crossings; Use horizontal strips
- **Pitfalls:** After a crossing, top and bottom trade places. The difference takes care of all signs.
- **Examples:** Find the area between $y = 4 - x^2$ and $y = x + 2$. · Find the area between $\sin x$ and $\cos x$ for $0 \le x \le \frac{\pi}{2}$. · Find the area between $y^2 = x$ and $y = x - 2$.

## Average Value

Imagine the area under a curve as water in a tank. When the waves settle, the water stands at the average height.

- **Scene:** Settling water. The area under a wave, drawn as water that settles to a level surface.
- **Controls:** $\text{settle}$ from 0 to 1, $b$ from 1.5 to 6
- **Formulas:** Average value: $\bar{f} = \frac{1}{b-a}\int_a^b f(x)\,dx$
- **Skills:** Compute average values; Find where the average is reached; Use averages
- **Pitfalls:** The average of the two ends is right only for lines. The integral is an area, not a height.
- **Examples:** Find the average value of $f(x) = x^2$ on $[0, 3]$ and where it is reached. · Find the average height of a half circle with radius 2. · Find all $b > 0$ for which the average value of $f(x) = 2 + 6x - 3x^2$ on $[0, b]$ is 3.

## Volumes by Cross-Section

Cut a solid into thin slices like a loaf of bread. If you know the area of every slice, the volume is one integral.

- **Scene:** Slicing sweeper. A solid with a disk as its base, drawn in perspective. A movable slice stands on the base. Its area is plotted below.
- **Controls:** $x$ from -1.98 to 1.98, $\text{slice shape}$ from 1 to 3
- **Formulas:** Volume: $V = \int_a^b A(x)\,dx$; Slices with side s: $\text{square } s^2, \; \text{half disk } \tfrac{\pi}{8}s^2, \; \text{equilateral } \tfrac{\sqrt{3}}{4}s^2$
- **Skills:** Use square slices; Use other slices; Derive classic volumes
- **Pitfalls:** The slice runs from the lower to the upper edge of the base, not from the axis. $s$ is the diameter, so the radius is half of it.
- **Examples:** The base of a solid is the triangle under $y = 2 - x$ in the first quadrant. Slices at right angles to the $x$-axis are squares. Find the volume. · The base is the region between $y = x^2$ and $y = 1$. Slices at right angles to the $y$-axis are squares. Find the volume. · A wedge is cut from a cylinder of radius 3 by two planes. One is horizontal, the other meets it at 45° along a diameter. Find the volume of the wedge.

## Disks and Washers

Turn a region around an axis, and each strip sweeps out a disk. If the strip does not touch the axis, the disk has a hole.

- **Scene:** Solid of revolution. A region that turns around a horizontal axis and forms a solid, drawn in perspective, with a movable slice.
- **Controls:** $\text{turn}$ from 0 to 360, $x$ from 0.1 to 4, $r$ from 0 to 0.7
- **Formulas:** Disks: $V = \pi\int_a^b R(x)^2\,dx$; Washers: $V = \pi\int_a^b \left(R(x)^2 - r(x)^2\right)dx$
- **Skills:** Use disks; Use washers; Use other axes
- **Pitfalls:** Square each radius first, then subtract. The area of a disk contains the square of the radius.
- **Examples:** The region under $y = \sqrt{x}$ for $0 \le x \le 4$ turns around the $x$-axis. Find the volume. · The region between $y = \sqrt{x}$ and $y = x$ turns around the $x$-axis. Find the volume. · The region between $y = x^2$ and $y = 4$ turns around the line $y = 5$. Find the volume.

## Cylindrical Shells

Turn a thin upright strip around the axis next to it, and it sweeps out a tube. Cut the tube open and roll it flat: a thin sheet, as long as the circle was.

- **Scene:** Unrolling a tube. A region next to an upright axis and the tube that one of its strips sweeps out, drawn in perspective. The tube can be cut open and unrolled into a flat sheet.
- **Controls:** $\text{unroll}$ from 0 to 1, $x$ from 0.3 to 1.9
- **Formulas:** Shells around the y-axis: $V = 2\pi\int_a^b x\,f(x)\,dx$; General shell: $V = \int 2\pi\,(\text{radius})(\text{height})\,dx$
- **Skills:** Use shells; Use shells around other axes; Choose shells or washers
- **Pitfalls:** Each tube has its own radius. Strips farther out sweep a longer way. A strip at right angles to the axis gives a washer. A parallel strip gives a shell.
- **Examples:** The region under $y = x^2$ for $0 \le x \le 2$ turns around the $y$-axis. Find the volume. · The region under $y = 3x - x^2$ (above the $x$-axis) turns around the $y$-axis. Find the volume. · The region between $y = \sqrt{x}$ and $y = \frac{x}{2}$ turns around the line $x = 4$. Find the volume.

## Arc Length

How long is a curve? Lay straight sticks along it and add their lengths. With more and shorter sticks, the sum approaches the true length.

- **Scene:** Chords along a curve. A curved road and a chain of chords with corners on it. One chord is shown as the hypotenuse of a right triangle.
- **Controls:** $\text{chords}$ from 1 to 24, $\text{triangle at}$ from 0.05 to 4.95
- **Formulas:** Arc length: $L = \int_a^b \sqrt{1 + f'(x)^2}\,dx$; Length element: $ds = \sqrt{dx^2 + dy^2}$
- **Skills:** Set up a length; Compute lengths; Spot perfect squares
- **Pitfalls:** The root of a sum is not the sum of the roots. The slope decides the length, not the height.
- **Examples:** Find the length of $y = \frac{3}{4}x + 1$ from $x = 0$ to $x = 4$. · Find the length of $y = \frac{2}{3}x^{3/2}$ from $x = 0$ to $x = 3$. · Find the length of $y = \frac{x^3}{6} + \frac{1}{2x}$ from $x = 1$ to $x = 2$.

## Surfaces of Revolution

Turn a curve around an axis and it sweeps out a surface, like a vase on a wheel. Cut the surface into narrow bands. Each band is almost a flat strip.

- **Scene:** A band on a vase. A curve that turns around a horizontal axis and forms the surface of a vase, drawn in perspective, with one movable band.
- **Controls:** $\text{turn}$ from 0 to 360, $x$ from 0 to 3.2, $\text{band}$ from 0.1 to 0.8
- **Formulas:** Around the x-axis: $S = \int_a^b 2\pi f(x)\sqrt{1 + f'(x)^2}\,dx$; Around the y-axis: $S = \int_a^b 2\pi x\sqrt{1 + f'(x)^2}\,dx$
- **Skills:** Set up a surface area; Compute surfaces; Turn around the y-axis
- **Pitfalls:** For volumes, the slant does not matter in the limit. For surfaces, it does. Use the distance from the axis you turn around.
- **Examples:** The line $y = \frac{3}{4}x$ for $0 \le x \le 4$ turns around the $x$-axis. Find the area of the cone, without its base. · The curve $y = \sqrt{9 - x^2}$ for $-1 \le x \le 2$ turns around the $x$-axis. Find the area of this zone of a sphere. · The curve $y = \frac{x^2}{2}$ for $0 \le x \le \sqrt{8}$ turns around the $y$-axis. Find the area of the bowl.

## Work, Fluid Force and Balance

Force times distance is easy when nothing changes. When the force or the distance changes along the way, cut the job into thin slices and add. Balance points work the same way.

- **Scene:** Spring, tank and balance. Three pictures: a stretched spring above the graph of its force, a tank with one layer of water on its way up, and a triangular plate on a movable support.
- **Controls:** $\text{picture}$ from 1 to 3, $\text{move}$ from 0 to 1
- **Formulas:** Work: $W = \int_a^b F(x)\,dx$; Fluid force: $F = \int \rho g\,(\text{depth})(\text{width})\,dy$; Center of a plate: $\bar{x} = \frac{1}{A}\int_a^b x f(x)\,dx, \quad \bar{y} = \frac{1}{A}\int_a^b \tfrac{1}{2}f(x)^2\,dx$
- **Skills:** Compute work; Lift liquids and chains; Compute fluid forces; Find balance points
- **Pitfalls:** The largest force acts only at the end. Water near the top has almost no way to go.
- **Examples:** A force of 12 N stretches a spring by 0.3 m. How much work does it take to stretch it by 0.5 m from its natural length? · A box-shaped tank has a base of 2 m by 3 m and is filled 4 m deep, up to the rim. How much work does it take to pump all the water over the rim? One cubic meter of water weighs 9800 N. · Find the center of mass of a thin plate in the shape of the region under $y = 4 - x^2$ (above the $x$-axis).
