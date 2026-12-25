import { t, type ReadingText } from '../../authoring';

export const readings: Record<string, ReadingText> = {
  'exponential-functions': {
    idea: t`Linear growth adds the same amount in each step. Exponential growth multiplies by the same factor. At first you hardly see the difference. Later nothing else matters.`,
    rule: ['Exponential functions', [t`$b > 0$ and $b \ne 1$.`], t`b^{x + s} = b^x \cdot b^s: \text{ equal steps, equal factors}`],
    solve: ['Build a model', t`Check that equal steps give equal quotients.`, t`Starting value: the value at $x = 0$.`, t`Factor per step: 5% more means $1.05$, 5% less means $0.95$.`, t`Continuous growth at rate $r$: use $e^{rt}$.`],
    insight: t`The number $e$ is where $\left(1 + \frac{1}{n}\right)^n$ settles. That it settles at all needs a proof: the sequence rises, and it stays below 3.`,
    bridge: t`$e^x$ is the one exponential function whose slope equals its height. That is why calculus prefers base $e$.`,
  },
  logarithms: {
    idea: t`A logarithm answers one question: which exponent? $\log_2 8 = 3$ because $2^3 = 8$. It turns huge ranges into small numbers.`,
    rule: ['Definition', [t`$b > 0$ and $b \ne 1$.`, t`$x > 0$.`], t`y = \log_b x \iff b^y = x`],
    solve: ['Evaluate and sketch', t`Rewrite the logarithm as a power.`, t`Write both sides with the same base.`, t`For a domain, set the inside greater than 0.`, t`For a graph, mirror the exponential curve. It passes through $(1, 0)$.`],
    insight: t`A logarithm is defined as an inverse. So each fact about it is a fact about exponents, read from right to left.`,
    bridge: t`$\ln x$ has the derivative $\frac{1}{x}$, and its domain $x > 0$ decides where that is true. In Unit 7 the logarithm returns as an area.`,
  },
  'log-laws': {
    idea: t`Exponents add when powers multiply. A logarithm is an exponent. So logarithms turn products into sums and powers into factors.`,
    rule: ['Laws of logarithms', [t`$x > 0$ and $y > 0$.`, t`The base is the same everywhere.`], t`\log(xy) = \log x + \log y, \quad \log(x^p) = p\log x`],
    solve: ['Expand or combine', t`Expand from the outside in: quotient, product, then powers.`, t`Combine in the other direction: first move the factors up as exponents.`, t`There is no law for $\log(x + y)$.`, t`Change of base: $\log_b x = \frac{\ln x}{\ln b}$.`],
    insight: t`The law for powers with $p = 2$ needs $x > 0$. For negative $x$, $\ln x^2 = 2\ln|x|$. A law without its condition is only half a law.`,
    bridge: t`Logarithmic differentiation starts with these laws. A product of five factors becomes a sum of five easy terms.`,
  },
  'exp-log-equations': {
    idea: t`When the unknown sits in an exponent, a logarithm brings it down. When it sits in a logarithm, an exponential sets it free. Each undoes the other.`,
    rule: ['Equal powers', [t`$b > 0$ and $b \ne 1$.`], t`b^u = b^v \iff u = v`],
    solve: ['Solve the equation', t`Isolate the exponential or combine the logarithms into one.`, t`Apply the inverse function to both sides.`, t`Solve what is left.`, t`Put logarithm solutions back into the original. The inside must be positive.`],
    insight: t`Combining logarithms can make the domain larger, so false solutions slip in. The check is a part of the proof, not a courtesy.`,
    bridge: t`Critical points of $xe^{-x}$ and times in growth problems need exactly these steps. A factor $e^{x}$ is never 0, so you may divide by it.`,
  },
  modeling: {
    idea: t`Radioactive atoms, coffee and bacteria share one rule: the change is proportional to what is there. That rule always gives an exponential function.`,
    rule: ['Half-life', [t`The amount follows $A(t) = A_0e^{kt}$.`, t`$k < 0$.`], t`t_{1/2} = \frac{\ln 2}{|k|}, \quad A(t) = A_0\left(\tfrac{1}{2}\right)^{t/t_{1/2}}`],
    solve: ['Use a model', t`Write what you know as points: time and amount.`, t`Use the start for $A_0$ and the second point for $k$.`, t`Keep $k$ exact until the end.`, t`Ask whether the answer is plausible: more than one half-life means less than half.`],
    insight: t`Separate the model from its consequences. The mathematics is certain. Whether the coffee obeys the model is a question for a thermometer.`,
    bridge: t`"The change is proportional to the amount" is the differential equation $y' = ky$. You solve it in Unit 7.`,
  },
};
