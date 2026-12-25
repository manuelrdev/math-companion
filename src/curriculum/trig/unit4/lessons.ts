import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'fundamental-identities': {
    summary: 'An identity is an equation that is true for every allowed angle. Three facts carry all the others: the quotient, the reciprocals, and Pythagoras.',
    connection: [t`@x:cos2{\cos^2\theta} + @y:sin2{\sin^2\theta} = 1`, 'Each square stands on one leg of the triangle. Turn the angle: one square takes from the other what it gains. Together they always have area 1.'],
    steps: [
      [t`@x:cos2{\cos^2\theta} + @y:sin2{\sin^2\theta} = 1`, 'Pythagoras for a triangle with hypotenuse 1.', { th: 35 }, ['cos2', 'sin2']],
      [t`\sin^2\theta = 1 - \cos^2\theta = (1 - \cos\theta)(1 + \cos\theta)`, 'Solve for one square. The difference of squares is often the key to a simplification.', { th: 60 }, ['sin2']],
      [t`\frac{\sin^2\theta + \cos^2\theta}{\cos^2\theta} = \frac{1}{\cos^2\theta} \Rightarrow \tan^2\theta + 1 = \sec^2\theta`, 'Divide by $\\cos^2\\theta$. Dividing by $\\sin^2\\theta$ gives $1 + \\cot^2\\theta = \\csc^2\\theta$.', { th: 60 }],
      [t`\frac{1}{\sec x - \tan x} \cdot \frac{\sec x + \tan x}{\sec x + \tan x} = \sec x + \tan x`, 'The conjugate works here too, because $\\sec^2 x - \\tan^2 x = 1$.'],
      [t`(\sin x + \cos x)^2 = 1 + 2\sin x \cos x`, 'Square a sum and the two squares add to 1.'],
    ],
    pitfalls: [
      [t`\sqrt{1 - \sin^2 x} = \cos x`, t`\sqrt{1 - \sin^2 x} = |\cos x|`, 'A square root is never negative.', 'At $x = \\pi$ the left side is 1 and $\\cos\\pi = -1$.'],
      [t`\sin x + \cos x = 1`, t`\sin^2 x + \cos^2 x = 1`, 'Only the squares add to 1.', '$\\sin 45^\\circ + \\cos 45^\\circ = \\sqrt{2}$.'],
    ],
    formulas: [['Pythagorean', t`\sin^2 x + \cos^2 x = 1, \; 1 + \tan^2 x = \sec^2 x, \; 1 + \cot^2 x = \csc^2 x`], ['Reciprocals', t`\sec x = \frac{1}{\cos x}, \; \csc x = \frac{1}{\sin x}, \; \cot x = \frac{1}{\tan x}`]],
    skills: { simplify: ['Simplify trig expressions', 'two squares that always add to 1'], rewrite: ['Rewrite with one function', 'two squares that always add to 1'], symmetric: ['Use sums and products', 'two squares that always add to 1'] },
  },
  verifying: {
    summary: 'To prove an identity, take one side and turn it into the other, one legal step at a time. A picture can refute a claim, but it cannot prove one.',
    connection: [t`@x:left{\frac{\sin^2 x}{1 - \cos x}} \overset{?}{=} @y:right{\text{claim}}`, 'The cyan curve is the left side. Choose a claim for the right side and move the probe. One gap is enough to throw a claim out.'],
    steps: [
      [t`@x:left{\frac{\sin^2 x}{1 - \cos x}} = @y:right{1 + \sin x} \; ?`, 'The coral gap shows a single $x$ where the sides differ. The claim is false.', { k: 2, x: 2 }, ['left', 'right', 'gap']],
      [t`@x:left{\frac{\sin^2 x}{1 - \cos x}} = @y:right{1 + \cos x} \; ?`, 'No gap anywhere. That is a good reason to look for a proof, but not a proof.', { k: 1, x: 2 }, ['left', 'right']],
      [t`\frac{\sin^2 x}{1 - \cos x} = \frac{1 - \cos^2 x}{1 - \cos x}`, 'Start with the more complicated side. Replace $\\sin^2 x$.'],
      [t`= \frac{@c{(1 - \cos x)}(1 + \cos x)}{@c{1 - \cos x}} = 1 + \cos x`, 'Factor and cancel. The other side is reached, wherever $\\cos x \\ne 1$.'],
      [t`\text{Strategies: sine and cosine} \mid \text{common denominator} \mid \text{factor} \mid \text{conjugate}`, 'Try them in this order when you are stuck.'],
    ],
    pitfalls: [
      [t`\text{“Multiply both sides by } \cos x \text{ … so } 0 = 0\text{”}`, t`\text{left side} = \dots = \text{right side}`, 'Working on both sides assumes what you want to prove.', 'Multiplying $1 = 2$ by 0 also gives $0 = 0$.'],
      [t`\frac{\sin x}{\sin x + \cos x} = \frac{1}{1 + \cos x}`, t`\frac{\sin x}{\sin x + \cos x} = \frac{1}{1 + \cot x}`, 'Divide every term, not only the ones that look alike.', 'At $x = \\frac{\\pi}{4}$ the left side is $\\frac{1}{2}$ and $\\frac{1}{1 + \\cos x} \\approx 0.59$.'],
    ],
    formulas: [['Proof pattern', t`L = \dots = \dots = R`], ['Conjugate', t`(1 - \sin x)(1 + \sin x) = \cos^2 x`]],
    skills: { refute: ['Refute a false identity', 'two graphs and a probe'], step: ['Choose the next step', 'two graphs and a probe'], prove: ['Prove an identity', 'two graphs and a probe'] },
  },
  'sum-difference': {
    summary: 'The sine of a sum is not the sum of the sines. One picture with two stacked triangles shows what it is instead.',
    connection: [t`\sin(\alpha + \beta) = @y:low{\sin\alpha\cos\beta} + @m:high{\cos\alpha\sin\beta}`, 'The point sits at the angle $\\alpha + \\beta$ on the unit circle. Its height is made of two pieces. Change either angle and watch both.'],
    steps: [
      [t`@A:first{\cos\beta}, \; @e:second{\sin\beta}`, 'Go along the first ray for $\\cos\\beta$, then turn left by a right angle and go $\\sin\\beta$. You arrive at the point at angle $\\alpha + \\beta$.', { a: 35, b: 30 }, ['first', 'second', 'P']],
      [t`@y:low{\sin\alpha\cos\beta}`, 'The height of the corner: opposite side in the triangle with hypotenuse $\\cos\\beta$.', { a: 35, b: 30 }, ['low', 'first']],
      [t`@m:high{\cos\alpha\sin\beta}`, 'The second segment is perpendicular to the first, so it leans by $\\alpha$ from the vertical. Its height is $\\cos\\alpha\\sin\\beta$.', { a: 35, b: 30 }, ['high', 'second']],
      [t`\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta`, 'The same picture sideways: the second segment goes back to the left, hence the minus sign.', { a: 35, b: 30 }],
      [t`\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}`, 'Divide the two formulas and then divide top and bottom by $\\cos\\alpha\\cos\\beta$. For differences, replace $\\beta$ by $-\\beta$.', { a: 25, b: 40 }],
    ],
    pitfalls: [
      [t`\sin(30^\circ + 60^\circ) = \sin 30^\circ + \sin 60^\circ`, t`\sin 90^\circ = 1`, 'Sine is not linear.', '$\\frac{1}{2} + \\frac{\\sqrt{3}}{2} \\approx 1.37$, more than any sine can be.'],
      [t`\cos(\alpha - \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta`, t`\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta`, 'For the cosine the sign in the middle is the opposite one.', 'With $\\alpha = \\beta$ the right formula gives $\\cos 0 = \\cos^2\\alpha + \\sin^2\\alpha = 1$.'],
    ],
    formulas: [['Sine', t`\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta`], ['Cosine', t`\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta`], ['Tangent', t`\tan(\alpha \pm \beta) = \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}`]],
    skills: { exact: ['Find new exact values', 'two stacked right triangles'], given: ['Combine two known angles', 'two stacked right triangles'], collapse: ['Read the formulas backward', 'two stacked right triangles'] },
  },
  'double-half': {
    summary: 'Put the same angle twice into the sum formulas and you get the double-angle formulas. Read them backward and you get half angles and lower powers.',
    connection: [t`\tfrac{1}{2}\sin 2\theta = @x:cos{\cos\theta} \cdot @y:sin{\sin\theta}`, 'The violet triangle has two sides of length 1 with the angle $2\\theta$ between them. Cut it along the axis: base $2\\sin\\theta$, height $\\cos\\theta$.'],
    steps: [
      [t`\sin 2\theta = 2@y:sin{\sin\theta}@x:cos{\cos\theta}`, 'Compute the area in two ways, or put $\\alpha = \\beta = \\theta$ into the sum formula.', { th: 35 }, ['tri', 'sin', 'cos']],
      [t`\cos 2\theta = \cos^2\theta - \sin^2\theta`, 'From the sum formula for the cosine.', { th: 35 }],
      [t`= 2\cos^2\theta - 1 = 1 - 2\sin^2\theta`, 'Replace one square with Pythagoras. Choose the version that fits your problem.'],
      [t`\cos^2 x = \frac{1 + \cos 2x}{2}, \quad \sin^2 x = \frac{1 - \cos 2x}{2}`, 'Solved for the squares. In calculus this makes $\\sin^2 x$ easy to integrate.'],
      [t`\sin\tfrac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{2}}`, 'Put $x = \\frac{\\theta}{2}$ and take roots. The quadrant of $\\frac{\\theta}{2}$ decides the sign.'],
    ],
    pitfalls: [
      [t`\sin 2\theta = 2\sin\theta`, t`\sin 2\theta = 2\sin\theta\cos\theta`, 'The factor $\\cos\\theta$ is needed.', '$2\\sin 90^\\circ = 2$, but $\\sin 180^\\circ = 0$.'],
      [t`\theta = 300^\circ: \; \cos 150^\circ = +\sqrt{\tfrac{1 + \cos 300^\circ}{2}}`, t`\cos 150^\circ = -\sqrt{\tfrac{1 + \cos 300^\circ}{2}}`, 'Take the sign from the half angle, not from the angle.', '150° lies in quadrant II, where the cosine is negative.'],
    ],
    formulas: [['Double angle', t`\sin 2x = 2\sin x\cos x, \quad \cos 2x = \cos^2 x - \sin^2 x`], ['Squares', t`\sin^2 x = \frac{1 - \cos 2x}{2}, \quad \cos^2 x = \frac{1 + \cos 2x}{2}`], ['Tangent', t`\tan 2x = \frac{2\tan x}{1 - \tan^2 x}`]],
    skills: { double: ['Use double-angle formulas', 'a triangle cut along the axis'], half: ['Use half-angle formulas', 'a triangle cut along the axis'], power: ['Lower powers', 'a triangle cut along the axis'] },
  },
  equations: {
    summary: 'First find one angle, then use the circle to find its partner, then add full turns. If the inside is $kx$, the solutions are $k$ times as many.',
    connection: [t`\sin(@m:wave{k}x) = @y:level{c}`, 'The emerald points are the solutions between 0 and $2\\pi$: on the wave at the right, and as directions on the circle at the left. Raise $k$ and count them.'],
    steps: [
      [t`\sin x = @y:level{\tfrac{1}{2}} \Rightarrow @m:sol{x = \tfrac{\pi}{6}, \tfrac{5\pi}{6}}`, 'One solution from the inverse sine, one from the symmetry $\\pi - x$.', { k: 1, c: 0.5 }, ['level', 'sol']],
      [t`x = \tfrac{\pi}{6} + 2\pi n, \quad x = \tfrac{5\pi}{6} + 2\pi n`, 'All solutions, with $n$ any whole number.', { k: 1, c: 0.5 }, ['sol']],
      [t`\sin 2x = \tfrac{1}{2}: \; 2x = \tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{13\pi}{6}, \tfrac{17\pi}{6}`, 'For $x$ in one turn, $2x$ makes two turns. Collect all of them before you divide.', { k: 2, c: 0.5 }, ['wave', 'sol']],
      [t`@m:sol{x = \tfrac{\pi}{12}, \tfrac{5\pi}{12}, \tfrac{13\pi}{12}, \tfrac{17\pi}{12}}`, 'Now divide by 2. Four solutions.', { k: 2, c: 0.5 }, ['sol']],
      [t`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`, 'A quadratic in $\\sin x$: factor it, then solve $\\sin x = -\\frac{1}{2}$ and $\\sin x = 1$.'],
    ],
    pitfalls: [
      [t`\sin x \cos x = \cos x \Rightarrow \sin x = 1`, t`\cos x(\sin x - 1) = 0`, 'Dividing by $\\cos x$ throws away the solutions of $\\cos x = 0$.', '$x = \\frac{3\\pi}{2}$ is a solution: both sides are 0.'],
      [t`\sin 2x = \tfrac{1}{2} \Rightarrow x = \tfrac{\pi}{12}, \tfrac{5\pi}{12} \text{ only}`, t`x = \tfrac{\pi}{12}, \tfrac{5\pi}{12}, \tfrac{13\pi}{12}, \tfrac{17\pi}{12}`, 'Add full turns before you divide by 2.', '$2 \\cdot \\frac{13\\pi}{12} = \\frac{\\pi}{6} + 2\\pi$.'],
    ],
    formulas: [['Sine', t`\sin x = c: \; x = \arcsin c + 2\pi n \text{ or } \pi - \arcsin c + 2\pi n`], ['Cosine', t`\cos x = c: \; x = \pm\arccos c + 2\pi n`], ['Tangent', t`\tan x = c: \; x = \arctan c + \pi n`]],
    skills: { basic: ['Solve basic equations', 'solutions on the wave and on the circle'], multiple: ['Solve equations with multiples of x', 'solutions on the wave and on the circle'], quadratic: ['Solve by factoring', 'solutions on the wave and on the circle'], identity: ['Use identities to solve', 'solutions on the wave and on the circle'] },
  },
};
