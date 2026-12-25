import { t, type LessonText } from '../../authoring';

export const lessons: Record<string, LessonText> = {
  'sine-cosine-graphs': {
    summary: 'Unroll the circle. Plot the height of the moving point against the angle, and you get the sine wave. The cosine wave is the same shape, a quarter turn earlier.',
    connection: [t`y = @y:height{\sin} @x:angle{\theta}`, 'The point on the circle and the point on the wave always have the same height. The cyan arc on the circle is as long as the cyan segment under the wave.'],
    steps: [
      [t`@x:angle{\theta} \mapsto @y:height{\sin\theta}`, 'The angle, in radians, becomes the horizontal coordinate. The height stays the height.', { th: 1, f: 1 }, ['angle', 'height']],
      [t`0 \to 1 \to 0 \to -1 \to 0`, 'Five key points, one every quarter turn: $0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}, 2\\pi$.', { th: 6.28, f: 1 }, ['wave']],
      [t`\sin(\theta + 2\pi) = \sin\theta`, 'After a full turn the point is back, so the wave repeats. Its period is $2\\pi$.', { th: 6.28, f: 1 }, ['wave']],
      [t`@y:height{\cos\theta}: \; 1 \to 0 \to -1 \to 0 \to 1`, 'Turn the circle by 90° so that the horizontal coordinate becomes the height. Now the wave starts at the top.', { th: 6.28, f: 2 }, ['height', 'wave']],
      [t`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`, 'The cosine wave is the sine wave moved to the left by a quarter turn.', { th: 3, f: 2 }, ['wave']],
    ],
    pitfalls: [
      [t`\text{period of } \sin x \text{ is } \pi, \text{ because } \sin\pi = \sin 0`, t`\text{period } 2\pi`, 'The whole curve must repeat, not just one value.', 'After 0 the wave rises, after $\\pi$ it falls.'],
      [t`\sin x \text{ grows for all } x \in [0, \pi]`, t`\text{it grows on } \left[0, \tfrac{\pi}{2}\right] \text{ and falls on } \left[\tfrac{\pi}{2}, \pi\right]`, 'The top of the circle is reached after a quarter turn.', '$\\sin\\frac{\\pi}{2} = 1$, but $\\sin\\pi = 0$.'],
    ],
    formulas: [['Period', t`\sin(x + 2\pi) = \sin x, \quad \cos(x + 2\pi) = \cos x`], ['Shift', t`\cos x = \sin\left(x + \tfrac{\pi}{2}\right)`]],
    skills: { features: ['Read zeros, tops and bottoms', 'a circle that unrolls into a wave'], monotone: ['Find where the waves rise and fall', 'a circle that unrolls into a wave'], relate: ['Relate sine and cosine graphs', 'a circle that unrolls into a wave'] },
  },
  sinusoids: {
    summary: 'Four numbers describe every wave: how high, how fast, how far shifted, and around which level.',
    connection: [t`y = @y:amp{A}\sin\big(@m:period{B}(x - @x:shift{C})\big) + @A:mid{D}`, 'One slider for each number. The amber arrow is the amplitude, the emerald bar one period, the cyan point the start of a cycle, and the violet line the middle level.'],
    steps: [
      [t`@y:amp{|A|}`, 'Amplitude: the distance from the middle line to a top. A negative $A$ flips the wave.', { A: 2.5, B: 1, C: 0, D: 0 }, ['amp']],
      [t`\text{period} = \frac{2\pi}{@m:period{B}}`, 'As $x$ runs through one period, $Bx$ must grow by $2\\pi$. A larger $B$ means a shorter period.', { A: 2, B: 2, C: 0, D: 0 }, ['period']],
      [t`@A:mid{y = D}`, 'The middle line is halfway between tops and bottoms.', { A: 2, B: 1, C: 0, D: 1 }, ['mid']],
      [t`@x:shift{C}`, 'The phase shift: here a cycle of the sine starts, on the middle line and going up.', { A: 2, B: 1, C: 1.5, D: 1 }, ['shift']],
      [t`\sin(2x - 3) = \sin\left(2\left(x - \tfrac{3}{2}\right)\right)`, 'Factor out $B$ first. The shift is $\\frac{3}{2}$, not 3.', { A: 1, B: 2, C: 1.5, D: 0 }, ['shift']],
    ],
    pitfalls: [
      [t`\sin(2x - \pi): \text{ shift } \pi`, t`\sin\left(2\left(x - \tfrac{\pi}{2}\right)\right): \text{ shift } \tfrac{\pi}{2}`, 'The cycle starts where the whole inside is 0.', '$2x - \\pi = 0$ gives $x = \\frac{\\pi}{2}$.'],
      [t`B = 3 \Rightarrow \text{period } 3 \cdot 2\pi`, t`\text{period } \tfrac{2\pi}{3}`, 'A faster wave needs less room.', '$\\sin 3x$ finishes three cycles between 0 and $2\\pi$.'],
    ],
    formulas: [['Amplitude and middle line', t`|A| = \frac{\max - \min}{2}, \quad D = \frac{\max + \min}{2}`], ['Period', t`\frac{2\pi}{|B|}`], ['Phase shift', t`Bx - E = B\left(x - \tfrac{E}{B}\right)`]],
    skills: { amplitude: ['Find amplitude and middle line', 'four sliders on one wave'], period: ['Find periods', 'four sliders on one wave'], shift: ['Find phase shifts', 'four sliders on one wave'], build: ['Write the equation of a wave', 'four sliders on one wave'] },
  },
  'other-graphs': {
    summary: 'The other four graphs are built from sine and cosine. Wherever a denominator is 0, there is a wall.',
    connection: [t`@m:tan{\tan\theta} = \frac{\sin\theta}{\cos\theta}`, 'The arm hits the vertical line at height $\\tan\\theta$. Near a quarter turn it shoots off, and the graph gets a vertical asymptote.'],
    steps: [
      [t`@m:tan{\tan\theta}: \text{ height on the line } x = 1`, 'The triangle there has run 1, so the rise is the slope of the arm.', { th: 0.7 }, ['tan']],
      [t`@e:wall{\theta = \tfrac{\pi}{2} + k\pi}`, 'The cosine is 0. The arm is parallel to the line and never meets it.', { th: 1.3 }, ['wall', 'tan']],
      [t`\tan(\theta + \pi) = \tan\theta`, 'Half a turn gives the same line through the center. The period is $\\pi$, not $2\\pi$.', { th: 3.8 }, ['tan', 'wave']],
      [t`\sec x = \frac{1}{\cos x}`, 'Where the cosine is 1, the secant touches it. Where the cosine is 0, the secant has a wall. It never takes values between $-1$ and 1.'],
      [t`\cot x = \frac{\cos x}{\sin x}, \quad \csc x = \frac{1}{\sin x}`, 'Both have walls at the zeros of the sine: $x = k\\pi$.'],
    ],
    pitfalls: [
      [t`\text{period of } \tan 2x: \; \tfrac{2\pi}{2} = \pi`, t`\tfrac{\pi}{2}`, 'The tangent repeats after $\\pi$, so divide $\\pi$ by $B$.', '$\\tan 2x$ is 0 at 0 and again at $\\frac{\\pi}{2}$, rising both times.'],
      [t`\text{range of } \sec x: \; [-1, 1]`, t`(-\infty, -1] \cup [1, \infty)`, 'The reciprocal of a number of size at most 1 has size at least 1.', '$\\sec 60^\\circ = 2$.'],
    ],
    formulas: [['Periods', t`\tan Bx: \frac{\pi}{|B|}, \quad \sec Bx: \frac{2\pi}{|B|}`], ['Walls', t`\tan x, \sec x: \; x = \tfrac{\pi}{2} + k\pi \qquad \cot x, \csc x: \; x = k\pi`]],
    skills: { period: ['Find periods of the other graphs', 'an arm that hits a vertical line'], asymptotes: ['Find the walls', 'an arm that hits a vertical line'], range: ['Know shapes and ranges', 'an arm that hits a vertical line'] },
  },
  'inverse-trig': {
    summary: 'An inverse function answers “which angle has this sine?”. There are infinitely many, so we agree on one stretch of the curve and answer only from there.',
    connection: [t`@A:angle{\theta} = \arcsin @y:value{y} \iff \sin@A:angle{\theta} = @y:value{y}, \; -\tfrac{\pi}{2} \le \theta \le \tfrac{\pi}{2}`, 'Raise the amber level. It meets the wave many times, but only one meeting point is on the thick emerald part.'],
    steps: [
      [t`\sin\theta = @y:value{y}`, 'A horizontal line meets the sine wave again and again. The sine is not one-to-one.', { y: 0.5 }, ['value', 'others']],
      [t`-\tfrac{\pi}{2} \le @A:angle{\theta} \le \tfrac{\pi}{2}`, 'On this stretch the sine rises from $-1$ to 1 and takes each value once.', { y: 0.5 }, ['part', 'angle']],
      [t`\arcsin\left(-\tfrac{1}{2}\right) = -\tfrac{\pi}{6}`, 'Not $\\frac{7\\pi}{6}$: the answer must come from the chosen stretch.', { y: -0.5 }, ['angle', 'value']],
      [t`\arccos: [0, \pi], \quad \arctan: \left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right)`, 'The cosine uses the stretch from 0 to $\\pi$, where it falls from 1 to $-1$.'],
      [t`\sin\left(\arccos\tfrac{3}{5}\right) = \tfrac{4}{5}`, 'Name the angle: $\\cos\\theta = \\frac{3}{5}$. Then draw a triangle and read the sine.'],
    ],
    pitfalls: [
      [t`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \tfrac{5\pi}{6}`, t`\arcsin\tfrac{1}{2} = \tfrac{\pi}{6}`, 'The inverse undoes the sine only on the chosen stretch.', '$\\frac{5\\pi}{6}$ is larger than $\\frac{\\pi}{2}$, so arcsin can never return it.'],
      [t`\arctan x = \frac{\arcsin x}{\arccos x}`, t`\arctan 1 = \tfrac{\pi}{4}`, 'Inverse functions do not follow the quotient rule for tangent.', '$\\frac{\\arcsin 1}{\\arccos 1}$ would divide by 0.'],
    ],
    formulas: [['Ranges', t`\arcsin: \left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right], \; \arccos: [0, \pi], \; \arctan: \left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right)`], ['Undoing', t`\sin(\arcsin x) = x \text{ for } |x| \le 1`]],
    skills: { evaluate: ['Evaluate inverse functions', 'one marked stretch of the sine wave'], compose: ['Evaluate compositions', 'one marked stretch of the sine wave'], algebraic: ['Write compositions without trig', 'one marked stretch of the sine wave'] },
  },
};
