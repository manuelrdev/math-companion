import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  functions: {
    idea: t`A function is a machine: one input, exactly one output. The name $f$ stands for the machine, and $f(x)$ for what comes out.`,
    rule: ['Vertical line test', [t`A set of points in the plane is given.`], t`\text{graph of a function} \iff \quad \text{each vertical line meets it at most once}`],
    solve: ['Evaluate a function', t`Write the rule with an empty box in place of $x$.`, t`Put the whole input into every box, in parentheses.`, t`Simplify.`, t`Do not split $f(a + b)$ into $f(a) + f(b)$. For most functions that is false.`],
    insight: t`A function is the pairing itself, not the formula. Two different formulas with the same pairs, on the same domain, are the same function.`,
    bridge: t`Nearly every definition in calculus needs $f(x + h)$. If you can write that without a mistake, the derivative is only algebra.`,
  },
  'domain-range': {
    idea: t`The domain is the shadow of a graph on the $x$-axis, the range its shadow on the $y$-axis. In a formula, you find the domain by looking for trouble.`,
    rule: ['Natural domain', [t`Only real outputs are allowed.`], t`\tfrac{1}{u}: u \ne 0, \quad \sqrt{u}: u \ge 0, \quad \ln u: u > 0`],
    solve: ['Find a domain', t`List every denominator, even root and logarithm.`, t`Write one condition for each.`, t`Solve them and keep what satisfies all of them at once.`, t`For the range, ask which $y$ can be reached: solve $y = f(x)$ for $x$.`],
    insight: t`State the domain together with the function. A theorem about $f$ can be true on $[0, 1]$ and false on $(0, 1)$.`,
    bridge: t`A function can be continuous or differentiable only at points of its domain. Holes, asymptotes and end points are found here first.`,
  },
  piecewise: {
    idea: t`Different rules for different inputs, like a price list with a discount above 100 pieces. For each input, first ask which line of the list applies.`,
    rule: ['Joining two pieces', [t`$f$ follows one rule for $x < c$ and another for $x \ge c$.`, t`Both rules make sense up to $c$.`], t`\text{no jump at } c \iff \text{both rules give the same value at } c`],
    solve: ['Work with pieces', t`Mark the borders on the $x$-axis.`, t`Sketch each rule only on its own interval.`, t`At each border, compute the value from both sides.`, t`Closed dot where the point belongs, open dot where it does not.`],
    insight: t`Strange examples are usually built from pieces. When you doubt a statement, try to break it with a function made of two simple rules.`,
    bridge: t`One-sided limits are the two values at a border. Continuity asks whether they agree, differentiability whether the slopes agree too.`,
  },
  'rate-of-change': {
    idea: t`Drive 120 km in 2 hours and your average speed is 60 km/h, whatever happened on the way. On a graph, the average rate is the slope of the straight line between two points.`,
    rule: ['Average rate of change', [t`$f$ is defined at $a$ and at $b$.`, t`$a \ne b$.`], t`\frac{\Delta y}{\Delta x} = \frac{f(b) - f(a)}{b - a}`],
    solve: ['Find a difference quotient', t`Write $f(x + h)$ in full.`, t`Subtract all of $f(x)$, in parentheses.`, t`Every term without $h$ must cancel. If not, look for a mistake.`, t`Factor out $h$ and divide.`],
    insight: t`Say what stays fixed and what moves. In $\frac{f(x + h) - f(x)}{h}$, $x$ is fixed and only $h$ will move.`,
    bridge: t`This is the derivative, one step before the end. Let $h \to 0$ and the average rate becomes the rate at one moment.`,
  },
  composition: {
    idea: t`Two machines in a row: the output of the first is the input of the second. The order matters. Socks then shoes is not shoes then socks.`,
    rule: ['Domain of a composition', [t`$x$ is in the domain of $g$.`, t`$g(x)$ is in the domain of $f$.`], t`(f \circ g)(x) = f(g(x))`],
    solve: ['Take a function apart', t`Ask what you would compute first with a number. That is the inner function.`, t`Ask what you would do last. That is the outer function.`, t`Check by putting them together again.`, t`Find the domain before you simplify.`],
    insight: t`Simplifying can hide a condition: $\left(\sqrt{x}\right)^2$ looks like $x$, but exists only for $x \ge 0$.`,
    bridge: t`The chain rule needs the inner and the outer function by name. Substitution in integrals runs the same idea backward.`,
  },
  transformations: {
    idea: t`Change a formula a little, and its graph moves or stretches. Changes outside act on the height, as you expect. Changes inside act on the input, and work the opposite way.`,
    rule: ['Shifts and stretches', [t`The graph of $f$ is known.`, t`$a \ne 0$ and $b \ne 0$.`], t`y = a\,f(b(x - h)) + k`],
    solve: ['Sketch from a known graph', t`Name the basic graph.`, t`Do the inside first: shift by $h$, squeeze by $b$.`, t`Then the outside: stretch by $a$, shift by $k$.`, t`Follow two or three key points through every step.`],
    insight: t`Why "opposite"? $f(x - 3)$ needs a larger $x$ to receive the same input. The graph has to wait 3 units longer.`,
    bridge: t`A quick sketch protects you from impossible answers. An area that you see above the axis cannot be negative.`,
  },
  inverses: {
    idea: t`An inverse runs the machine backward: from the output to the input. That works only if no output came from two different inputs. In the graph, $x$ and $y$ swap roles.`,
    rule: ['Existence of an inverse', [t`$f$ is one-to-one: $f(a) = f(b)$ only when $a = b$.`], t`f^{-1}(f(x)) = x \quad \text{and} \quad f(f^{-1}(y)) = y`],
    solve: ['Find an inverse', t`Check that $f$ is one-to-one, or restrict its domain.`, t`Write $y = f(x)$ and solve for $x$.`, t`Swap the letters.`, t`Check one pair: if $f(2) = 7$, then $f^{-1}(7) = 2$.`],
    insight: t`A function that always increases is one-to-one. That is often the shortest proof that an inverse exists, even when you cannot write it down.`,
    bridge: t`$\ln x$ and $\arctan x$ are defined as inverses. Their derivatives come from the rule for mirrored slopes.`,
  },
};
