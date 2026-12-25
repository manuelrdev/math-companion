# Applications of Integration

Unit `calc1.u6`, 4 lessons.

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
