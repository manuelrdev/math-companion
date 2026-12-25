import { t, type LessonText } from '../../authoring';

const M = (a: string, b: string, c: string, d: string) => t`\begin{pmatrix} ${a} & ${b} \\ ${c} & ${d} \end{pmatrix}`;

export const lessons: Record<string, LessonText> = {
  systems: {
    summary: 'A solution of a system satisfies every equation at once. In the picture, it is a point that lies on every curve.',
    connection: [t`@x:one{y = mx + b} \;\text{ and }\; @y:two{\text{second curve}} \iff @m:sol{(x, y)}`, 'Move the cyan line. The emerald points are the solutions. A line and a circle can share two points, one, or none.'],
    steps: [
      [t`@x:one{y = x} \;\text{ and }\; @y:two{x + 2y = 6}`, 'Two lines usually cross once. That point is the only pair that fits both equations.', { part: 1, m: 1, b: 0 }, ['one', 'two', 'sol']],
      [t`x + 2(@x{x}) = 6 \Rightarrow x = 2`, 'Substitution: solve one equation for a variable and put it into the other.', { part: 1, m: 1, b: 0 }, ['sol']],
      [t`m = -\tfrac{1}{2}: \text{ parallel}`, 'With equal slopes the lines never meet, or they are the same line. Then the system has no solution, or infinitely many.', { part: 1, m: -0.5, b: 0 }, ['one', 'two']],
      [t`@x:one{y = x + 1}, \quad @y:two{x^2 + y^2 = 25}`, 'A nonlinear system. Substitution still works and gives a quadratic, so expect up to two solutions.', { part: 2, m: 1, b: 1 }, ['sol', 'two']],
      [t`x^2 + (x + 1)^2 = 25 \Rightarrow x = 3 \text{ or } -4`, 'Find $y$ for each $x$ and give pairs: $(3, 4)$ and $(-4, -3)$.', { part: 2, m: 1, b: 1 }, ['sol']],
    ],
    pitfalls: [
      [t`x = 3 \text{ or } x = -4 \text{, done}`, t`(3, 4), \; (-4, -3)`, 'A solution of a system is a pair, not a number.', 'The point $(3, -3)$ has a correct $x$ but satisfies neither equation.'],
      [t`0 = 0 \Rightarrow \text{no solution}`, t`0 = 0 \Rightarrow \text{infinitely many}, \quad 0 = 5 \Rightarrow \text{none}`, 'A true statement does not restrict anything. A false one rules out everything.', '$x + y = 1$ and $2x + 2y = 2$ describe the same line.'],
    ],
    formulas: [['Substitution', t`y = g(x) \Rightarrow F(x, g(x)) = 0`], ['Elimination', t`E_2 \to E_2 + kE_1`]],
    skills: { linear: ['Solve linear systems', 'the point two lines share'], nonlinear: ['Solve nonlinear systems', 'points where a line meets a circle'], count: ['Count the solutions', 'the point two lines share'], model: ['Set up a system', 'the point two lines share'] },
  },
  gaussian: {
    summary: 'Adding a multiple of one equation to another changes the lines but not their common point. Gaussian elimination does this until the lines are easy to read.',
    connection: [t`@y:two{E_2} + k\,@x:one{E_1}`, 'As $k$ changes, the amber line turns around the solution. For one special $k$ it lies level, and one variable is gone.'],
    steps: [
      [t`\left(\begin{array}{rr|r} 1 & 2 & 5 \\ 3 & 1 & 5 \end{array}\right)`, 'Write only the coefficients. Each row is one equation, here $x + 2y = 5$ and $3x + y = 5$.', { k: 0, j: 0 }, ['one', 'two']],
      [t`R_2 \to R_2 - 3R_1`, 'Choose the multiple that makes the entry below the first 1 equal to 0. The amber line turns level.', { k: -3, j: 0 }, ['two']],
      [t`\left(\begin{array}{rr|r} 1 & 2 & 5 \\ 0 & -5 & -10 \end{array}\right) \Rightarrow @y:two{y = 2}`, 'The matrix is in echelon form. The last row has only one unknown.', { k: -3, j: 0 }, ['two', 'sol']],
      [t`R_1 \to R_1 - 2R_2 \Rightarrow @x:one{x = 1}`, 'Substitute back, or eliminate upward. The cyan line turns upright.', { k: -3, j: 1 }, ['one', 'sol']],
      [t`(0 \; 0 \mid 5): \text{ none}, \quad (0 \; 0 \mid 0): \text{ free variable}`, 'Read a zero row carefully. It means either a contradiction or a missing condition.', { k: 0, j: 0 }],
    ],
    pitfalls: [
      [t`R_2 \to 0 \cdot R_2 + R_1`, t`R_2 \to cR_2 + kR_1, \; c \ne 0`, 'Multiplying a row by 0 throws an equation away.', 'Afterwards both rows say the same, and extra solutions appear.'],
      [t`R_1 \to R_1 - R_2, \; R_2 \to R_2 - R_1 \text{ at once}`, t`\text{one operation at a time}`, 'The second step must use the new first row.', 'With both at once, each row becomes minus the other.'],
    ],
    formulas: [['Row operations', t`R_i \leftrightarrow R_j, \quad cR_i \; (c \ne 0), \quad R_i + kR_j`]],
    skills: { step: ['Carry out a row operation', 'lines that turn around their common point'], solve: ['Solve by elimination', 'lines that turn around their common point'], types: ['Classify solutions', 'lines that turn around their common point'] },
  },
  matrices: {
    summary: 'A matrix moves the whole plane at once. Its columns say where the two unit arrows land, and its determinant says how areas change.',
    connection: [t`${M('@x:col1{a}', '@y:col2{b}', '@x:col1{c}', '@y:col2{d}')}, \quad @A:area{\det = ad - bc}`, 'The unit square turns into the violet parallelogram. Its area is the determinant. If the two arrows line up, the area is 0 and the motion cannot be undone.'],
    steps: [
      [t`${M('a', 'b', 'c', 'd')}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = @x:col1{\begin{pmatrix} a \\ c \end{pmatrix}}`, 'Row times column. The first column is the image of the first unit arrow, and the second column of the other.', { a: 2, b: 1, c: 0, d: 1 }, ['col1', 'col2']],
      [t`(AB)_{ij} = \text{row } i \text{ of } A \cdot \text{column } j \text{ of } B`, 'A product does one motion after the other: first $B$, then $A$. The order matters.', { a: 1, b: 1, c: 0, d: 1 }],
      [t`@A:area{\det A = ad - bc}`, 'The factor by which areas grow. A negative sign means that the plane was flipped over.', { a: 2, b: 1, c: 1, d: 2 }, ['area']],
      [t`A^{-1} = \frac{1}{ad - bc}${M('d', '-b', '-c', 'a')}`, 'The inverse undoes the motion. It exists exactly when the determinant is not 0.', { a: 2, b: 1, c: 1, d: 2 }, ['area']],
      [t`x = \frac{\det A_x}{\det A}, \quad y = \frac{\det A_y}{\det A}`, 'Cramer’s rule: replace the column of the unknown by the right side of the system.', { a: 2, b: 1, c: 1, d: 3 }, ['area']],
    ],
    pitfalls: [
      [t`AB = BA`, t`AB \ne BA \text{ in general}`, 'Turning and then stretching is not the same as stretching and then turning.', t`$${M('1', '1', '0', '1')}${M('1', '0', '1', '1')} = ${M('2', '1', '1', '1')}$, but the other order gives $${M('1', '1', '1', '2')}$.`],
      [t`\det${M('1', '2', '3', '4')} = 4 + 6`, t`1 \cdot 4 - 2 \cdot 3 = -2`, 'Subtract the second diagonal product.', 'With a plus sign, the matrix with two equal rows would not get 0.'],
    ],
    formulas: [['Determinant', t`\det${M('a', 'b', 'c', 'd')} = ad - bc`], ['Inverse', t`A^{-1} = \frac{1}{ad - bc}${M('d', '-b', '-c', 'a')}`], ['Cramer’s rule', t`x_i = \frac{\det A_i}{\det A}`]],
    skills: { product: ['Multiply matrices', 'the unit square and its image'], determinant: ['Compute determinants', 'the area of the image'], inverse: ['Find an inverse', 'the unit square and its image'], cramer: ['Use Cramer’s rule', 'the area of the image'] },
  },
  'partial-fractions': {
    summary: 'Adding fractions hides their simple parts. Partial fractions run the addition backward, which makes many integrals easy later on.',
    connection: [t`\frac{x + 5}{(x - 1)(x + 2)} = @x:p1{\frac{A}{x - 1}} + @y:p2{\frac{B}{x + 2}}`, 'Near each wall only one piece is large. The numbers $A$ and $B$ control the pieces, and their sum is the emerald curve. Find the pair that lands on the dashed violet target.'],
    steps: [
      [t`\frac{x + 5}{x^2 + x - 2} = \frac{x + 5}{(x - 1)(x + 2)}`, 'Check that the top has the smaller degree. If not, divide first. Then factor the bottom.', { A: 1, B: 1 }, ['target']],
      [t`@x:p1{\frac{A}{x - 1}} + @y:p2{\frac{B}{x + 2}}`, 'One piece for each linear factor.', { A: 1, B: 1 }, ['p1', 'p2']],
      [t`x + 5 = A(x + 2) + B(x - 1)`, 'Multiply by the whole denominator. This must hold for every $x$.', { A: 1, B: -1 }],
      [t`x = 1: \; 6 = 3A, \qquad x = -2: \; 3 = -3B`, 'Choose the $x$ that removes one unknown. So $A = 2$ and $B = -1$.', { A: 2, B: -1 }, ['sum', 'target']],
      [t`\frac{A}{x - r} + \frac{B}{(x - r)^2}, \qquad \frac{Bx + C}{x^2 + 1}`, 'A repeated factor needs a piece for each power. A quadratic that does not factor needs a linear top.', { A: 2, B: -1 }],
    ],
    pitfalls: [
      [t`\frac{1}{(x - 1)^2(x + 2)} = \frac{A}{(x - 1)^2} + \frac{B}{x + 2}`, t`\frac{A}{x - 1} + \frac{B}{(x - 1)^2} + \frac{C}{x + 2}`, 'A repeated factor needs every power up to its exponent.', 'Two unknowns cannot match three coefficients.'],
      [t`\frac{x^2}{x^2 - 1} = \frac{A}{x - 1} + \frac{B}{x + 1}`, t`1 + \frac{A}{x - 1} + \frac{B}{x + 1}`, 'Divide first when the top is not smaller.', 'Far out the left side approaches 1, and the right side without the 1 approaches 0.'],
    ],
    formulas: [['Distinct factors', t`\frac{p(x)}{(x - r)(x - s)} = \frac{A}{x - r} + \frac{B}{x - s}`], ['Repeated factor', t`\frac{A}{x - r} + \frac{B}{(x - r)^2}`], ['Quadratic factor', t`\frac{Bx + C}{x^2 + px + q}`]],
    skills: { linear: ['Decompose with distinct factors', 'pieces that rule near their own walls'], repeated: ['Decompose with repeated factors', 'pieces that rule near their own walls'], quadratic: ['Decompose with quadratic factors', 'pieces that rule near their own walls'], setup: ['Set up the right form', 'pieces that rule near their own walls'] },
  },
  parabolas: {
    summary: 'A parabola is every point that is equally far from a point (the focus) and a line (the directrix).',
    connection: [t`@A:toF{PF} = @m:toD{PD} \iff y = \frac{x^2}{4@x:focus{p}}`, 'The violet and emerald segments have the same length for every point $P$. That one condition draws the curve.'],
    steps: [
      [t`@A:toF{PF} = @m:toD{PD}`, 'Take a focus $(0, p)$ and the directrix $y = -p$.', { p: 1, x: 3 }, ['toF', 'toD']],
      [t`\sqrt{x^2 + (y - p)^2} = y + p`, 'Write both distances with coordinates.', { p: 1, x: 3 }, ['focus', 'directrix']],
      [t`x^2 = 4@x:focus{p}y`, 'Square both sides and cancel. The number $p$ is the distance from the vertex to the focus.', { p: 1, x: -2 }, ['curve', 'focus']],
      [t`p \text{ large} \Rightarrow \text{wide}`, 'A focus farther away makes a wider curve. A negative $p$ turns it downward.', { p: 2.2, x: 4 }, ['curve', 'focus']],
      [t`(x - h)^2 = 4p(y - k), \qquad (y - k)^2 = 4p(x - h)`, 'Shift the vertex to $(h, k)$. If $y$ is squared, the parabola opens to the side.', { p: 1, x: 2 }],
    ],
    pitfalls: [
      [t`x^2 = 8y \Rightarrow p = 8`, t`4p = 8 \Rightarrow p = 2`, 'The coefficient is $4p$, not $p$.', 'The point $(4, 2)$ is 4 away from the focus $(0, 2)$ and 4 away from the line $y = -2$.'],
      [t`y^2 = 4x \text{ opens up}`, t`y^2 = 4x \text{ opens right}`, 'The axis belongs to the variable that is not squared.', '$x = \\frac{y^2}{4}$ is never negative.'],
    ],
    formulas: [['Vertical axis', t`(x - h)^2 = 4p(y - k)`], ['Focus and directrix', t`F(h, k + p), \quad y = k - p`], ['Horizontal axis', t`(y - k)^2 = 4p(x - h)`]],
    skills: { features: ['Find focus and directrix', 'two equal distances'], write: ['Write the equation of a parabola', 'two equal distances'], standard: ['Change to standard form', 'two equal distances'] },
  },
  ellipses: {
    summary: 'Pin the two ends of a string, pull it tight with a pencil, and go around. The curve you draw is an ellipse.',
    connection: [t`@x:d1{PF_1} + @y:d2{PF_2} = 2@A:axisA{a}`, 'The two parts of the string change, but the total length is always $2a$.'],
    steps: [
      [t`@x:d1{PF_1} + @y:d2{PF_2} = 2a`, 'The pins are the foci. The string is longer than the distance between them.', { a: 5, c: 3, th: 1 }, ['d1', 'd2']],
      [t`@m:axisB{b}^2 = @A:axisA{a}^2 - c^2`, 'At the top both parts of the string have length $a$. They make a right triangle with legs $b$ and $c$.', { a: 5, c: 3, th: 1.571 }, ['axisB', 'd1', 'd2']],
      [t`\frac{x^2}{@A:axisA{a}^2} + \frac{y^2}{@m:axisB{b}^2} = 1`, 'The standard equation, with center at the origin. The larger denominator shows the long axis.', { a: 5, c: 3, th: 0.6 }, ['curve', 'axisA', 'axisB']],
      [t`e = \frac{c}{a}`, 'Eccentricity measures how flat it is. With $c = 0$ both pins are together and you get a circle.', { a: 5, c: 0, th: 0.6 }, ['curve']],
      [t`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`, 'Shift the center to $(h, k)$. If the larger number stands under $y$, the ellipse is tall.', { a: 5, c: 4.4, th: 2 }],
    ],
    pitfalls: [
      [t`c^2 = a^2 + b^2`, t`c^2 = a^2 - b^2`, 'For an ellipse $a$ is the hypotenuse, so it is the largest.', 'The foci lie inside the curve, so $c < a$.'],
      [t`\frac{x^2}{9} + \frac{y^2}{25} = 1: \; a = 3`, t`a = 5, \; b = 3`, 'The number $a$ always belongs to the longer axis. Here it is vertical.', 'The curve reaches $(0, 5)$ but only $(3, 0)$.'],
    ],
    formulas: [['Ellipse', t`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \; a > b`], ['Foci', t`c^2 = a^2 - b^2`], ['Eccentricity', t`e = \frac{c}{a} < 1`]],
    skills: { features: ['Find axes and foci', 'a string around two pins'], write: ['Write the equation of an ellipse', 'a string around two pins'], standard: ['Change to standard form', 'a string around two pins'] },
  },
  hyperbolas: {
    summary: 'Keep the difference of two distances constant instead of the sum, and the curve breaks into two branches that run toward two crossing lines.',
    connection: [t`|@x:d1{PF_1} - @y:d2{PF_2}| = 2@A:axisA{a}`, 'Both segments grow without limit, but their difference stays $2a$. Far out, the curve hugs the coral lines.'],
    steps: [
      [t`|@x:d1{PF_1} - @y:d2{PF_2}| = 2a`, 'The same two foci, but now a constant difference.', { a: 3, b: 2, u: 1 }, ['d1', 'd2']],
      [t`\frac{x^2}{@A:axisA{a}^2} - \frac{y^2}{b^2} = 1`, 'The minus sign makes two branches. There are no points with $|x| < a$.', { a: 3, b: 2, u: 0 }, ['curve', 'axisA']],
      [t`c^2 = a^2 + b^2`, 'The corner of the box is as far from the center as the foci are. So $c$ is the largest number here.', { a: 3, b: 2, u: 0.6 }, ['box']],
      [t`@e:lines{y = \pm\frac{b}{a}x}`, 'The diagonals of the box are the asymptotes. Draw the box first, then the lines, then the curve.', { a: 3, b: 2, u: 1.6 }, ['lines', 'box']],
      [t`\frac{y^2}{a^2} - \frac{x^2}{b^2} = 1`, 'If $y^2$ has the plus sign, the branches open up and down, with asymptotes $y = \\pm\\frac{a}{b}x$.', { a: 2, b: 3, u: 1 }],
    ],
    pitfalls: [
      [t`\frac{x^2}{9} - \frac{y^2}{25} = 1: \; a = 5`, t`a = 3`, 'For a hyperbola $a^2$ is under the positive term. Size does not matter.', 'The curve crosses the axis at $(\\pm 3, 0)$.'],
      [t`c^2 = a^2 - b^2`, t`c^2 = a^2 + b^2`, 'That is the rule for the ellipse.', 'The foci of a hyperbola lie beyond the vertices, so $c > a$.'],
    ],
    formulas: [['Hyperbola', t`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1`], ['Foci', t`c^2 = a^2 + b^2`], ['Asymptotes', t`y = \pm\frac{b}{a}x`]],
    skills: { features: ['Find vertices, foci and asymptotes', 'a box with its diagonals'], write: ['Write the equation of a hyperbola', 'a box with its diagonals'], classify: ['Recognize a conic', 'a box with its diagonals'] },
  },
};
