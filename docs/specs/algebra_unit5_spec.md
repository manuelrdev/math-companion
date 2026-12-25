# Exponential and Logarithmic Functions

Unit `algebra.u5`, 5 lessons.

## Exponential Growth and e

Linear growth adds the same amount each step. Exponential growth multiplies by the same factor. If you split the growth into ever smaller steps, the number $e$ appears.

- **Scene:** Interest on interest. A staircase that pays interest n times per year, climbing toward the curve e to the x.
- **Controls:** $n$ from 1 to 60
- **Formulas:** Exponential function: $f(x) = a b^x, \; b > 0, \; b \ne 1$; Compound interest: $A = P\left(1 + \frac{r}{n}\right)^{nt}$; Continuous growth: $A = Pe^{rt}$
- **Skills:** Evaluate exponential functions; Find an exponential function; Compute compound interest; Read exponential graphs
- **Pitfalls:** The exponent belongs to the base only. Percent changes multiply. The second one acts on a different amount.
- **Examples:** A town has 5000 people and grows by 3 % per year. Write a model and predict the size after 10 years. · Find $f(x) = ab^x$ through $(1, 6)$ and $(3, 54)$, with $b > 0$. · Which is better after 10 years: 5 % per year compounded monthly, or 5.1 % compounded once a year?

## Logarithms as Inverses

A logarithm is an exponent. $\log_b y$ answers the question “to what power must I raise $b$ to get $y$?”.

- **Scene:** Powers in the mirror. The curve b to the x and its mirror image in the line y = x, the logarithm.
- **Controls:** $b$ from 1.3 to 4, $a$ from -3 to 3
- **Formulas:** Definition: $\log_b y = a \iff b^a = y$; Inverse pair: $\log_b(b^x) = x, \quad b^{\log_b x} = x$
- **Skills:** Evaluate logarithms; Change between forms; Find the domain of a logarithm
- **Pitfalls:** A logarithm may be negative. Its input may not. The answer is the exponent, not the quotient $9 \div 3$.
- **Examples:** Evaluate $\log_2 32$ and $\log_5 \frac{1}{25}$. · Find the domain of $f(x) = \log_3(6 - 2x)$ and its zero. · Find the inverse of $f(x) = 2\ln(x - 1) + 3$.

## Logarithm Laws

Logarithms are exponents, so they follow the exponent laws. Multiplying numbers means adding their logarithms, and that is how a slide rule works.

- **Scene:** The logarithmic ruler. A ruler on which equal distances mean equal factors, with a length for a and a length for b placed end to end.
- **Controls:** $a$ from 1 to 10, $b$ from 1 to 10
- **Formulas:** Product: $\log_b(xy) = \log_b x + \log_b y$; Quotient: $\log_b\frac{x}{y} = \log_b x - \log_b y$; Power: $\log_b x^n = n\log_b x$; Change of base: $\log_b x = \frac{\log_c x}{\log_c b}$
- **Skills:** Expand logarithms; Condense logarithms; Compute with the laws; Recognize valid laws
- **Pitfalls:** There is no law for the logarithm of a sum. A quotient of logarithms is a change of base. A difference is a logarithm of a quotient.
- **Examples:** Expand $\log_2(8x^3)$ for $x > 0$. · Write $2\ln x - \frac{1}{2}\ln(x + 1) + \ln 3$ as one logarithm. · Evaluate $\log_2 3 \cdot \log_3 4 \cdot \log_4 8$ without a calculator.

## Exponential and Logarithmic Equations

To free an exponent, take a logarithm. To free the inside of a logarithm, raise the base to both sides. Then check, because logarithms are choosy about inputs.

- **Scene:** Where the curve meets the level. The curve b to the x, a horizontal level c and the input where they meet.
- **Controls:** $b$ from 1.2 to 4, $c$ from -2 to 9.5
- **Formulas:** Free an exponent: $b^x = c \iff x = \frac{\ln c}{\ln b} \quad (c > 0)$; Free an input: $\log_b x = a \iff x = b^a$
- **Skills:** Solve by matching bases; Solve by taking logarithms; Solve logarithmic equations; Solve hidden quadratics
- **Pitfalls:** Divide first to isolate the power. Pulling the 2 out front assumes $x > 0$.
- **Examples:** Solve $9^{x - 1} = 27$. · Solve $5 \cdot 2^{x} - 3 = 32$. · Solve $\log_2(x + 2) + \log_2(x - 5) = 3$.

## Exponential Models

Half-life, doubling time and cooling all follow one pattern: in equal times, the same fraction is lost or gained.

- **Scene:** Equal steps, equal fractions. A decay curve with half-life h that sinks to a floor T. Steps of width h halve the distance to the floor.
- **Controls:** $h$ from 1 to 5, $T$ from 0 to 4, $t$ from 0 to 12
- **Formulas:** Half-life: $y = y_0 \left(\tfrac{1}{2}\right)^{t/h}$; Doubling time: $y = y_0 \cdot 2^{t/d}$; Newton cooling: $T(t) = T_s + (T_0 - T_s)e^{kt}$
- **Skills:** Predict an amount; Find a rate or half-life; Find a time; Model cooling
- **Pitfalls:** Each half-life takes half of what is still there. Coffee cools to room temperature, not to 0.
- **Examples:** Iodine-131 has a half-life of 8 days. What fraction is left after 24 days? · A culture grows from 500 to 2000 cells in 6 hours. When does it reach 10,000? · Coffee at 90 °C cools in a 20 °C room to 60 °C in 10 minutes. When does it reach 40 °C?
