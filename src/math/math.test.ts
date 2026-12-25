import { describe, expect, it } from 'vitest';
import type { AnswerSpec } from '../types/curriculum';
import { bin, fn, num, variable, type Node } from './ast';
import { evaluate, evaluateComplex } from './evaluate';
import { grade, type GradeResult } from './grader';
import { MathSyntaxError, parse } from './parser';
import { simplify } from './polynomial';
import { toTex, toText } from './print';
import { seeded } from './random';

const at = (src: string, x = 0.7) => evaluate(parse(src), { x, y: 2, a: 3 });

describe('parser and evaluator', () => {
  it.each<[string, number]>([
    ['2+3*4', 14], ['2^3^2', 512], ['-3^2', -9], ['(-3)^2', 9], ['2^-1', 0.5], ['6/2*3', 9], ['8-3-2', 3], ['1/2a', 1.5],
    ['.5+1.25', 1.75], ['2pi', 2 * Math.PI], ['e^2', Math.E ** 2], ['√9', 3], ['3x²', 3 * 0.49], ['5·2÷4', 2.5], ['2−5', -3],
    ['sin x', Math.sin(0.7)], ['sin 2x', Math.sin(1.4)], ['sin2x cos x', Math.sin(1.4) * Math.cos(0.7)], ['sin x / x', Math.sin(0.7) / 0.7],
    ['xsinx', 0.7 * Math.sin(0.7)], ['sin^2 x', Math.sin(0.7) ** 2], ['sin^2(x)+cos^2(x)', 1], ['sin(x)^2', Math.sin(0.7) ** 2],
    ['sin^-1(1/2)', Math.PI / 6], ['arctan 1', Math.PI / 4], ['ln x^2', Math.log(0.49)], ['ln(x)^2', Math.log(0.7) ** 2],
    ['sinh(ln 2)', 0.75], ['cosh 0', 1], ['tanh(ln 3)', 0.8], ['cosh^2(x) - sinh^2(x)', 1], ['sinh^-1(3/4)', Math.LN2], ['arcosh(1)', 0], ['atanh(0.8)', Math.log(3)], ['xsinh x', 0.7 * Math.sinh(0.7)],
    ['log 100', 2], ['log_2(8)', 3], ['log_2 8', 3], ['log_(1/2)(4)', -2],
    ['|-3|', 3], ['2|x-1|', 0.6], ['|x-1||x+1|', 0.3 * 1.7], ['|(|-2|-5)|', 3], ['||-2|-5|', 3],
    ['(-8)^(1/3)', -2], ['(-8)^(2/3)', 4], ['cbrt(-27)', -3], ['x(x+1)', 0.7 * 1.7], ['(x+1)(x-1)', 0.49 - 1], ['[2+(3)]{4}', 20],
    ['int(x^2, x, 0, 3)', 9], ['int(sin x, x, 0, pi)', 2], ['exp(1)', Math.E], ['2 sin x', 2 * Math.sin(0.7)],
  ])('%s', (src, want) => expect(at(src)).toBeCloseTo(want, 10));

  it.each(['1/0', 'ln(0)', 'ln(-1)', 'sqrt(-1)', '(-4)^(1/2)', '0^0', '0^-1', 'arcsin 2', 'log_1(5)', 'lim(x, x, 0)', 'i'])('%s is undefined over the reals', (src) => {
    expect(at(src)).toBeNaN();
  });

  it('works with complex numbers', () => {
    const z = (s: string) => evaluateComplex(parse(s)).map((v) => Math.round(v * 1e9) / 1e9 + 0);
    expect(z('i^2')).toEqual([-1, 0]);
    expect(z('(2+3i)(1-i)')).toEqual([5, 1]);
    expect(z('(1+i)/(1-i)')).toEqual([0, 1]);
    expect(z('sqrt(-4)')).toEqual([0, 2]);
    expect(z('e^(i pi)')).toEqual([-1, 0]);
    expect(z('i^-3')).toEqual([0, 1]);
  });

  it.each<[string, number, number]>([
    ['', 0, 0], ['2+', 1, 2], ['(x+1', 0, 1], ['x+1)', 3, 4], ['3 $ 4', 2, 3], ['*2', 0, 1], ['sin', 0, 3], ['|x', 0, 1],
    ['(x]', 2, 3], ['int(x, 2, 0, 1)', 0, 3], ['2 + + ', 4, 5],
  ])('points at the problem in %j', (src, start, end) => {
    try {
      parse(src);
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(MathSyntaxError);
      expect([(e as MathSyntaxError).start, (e as MathSyntaxError).end]).toEqual([start, end]);
    }
  });

  it('prints text that reads back with the same value', () => {
    const rng = seeded(11);
    const make = (depth: number): Node => {
      if (depth === 0) return rng.pick([num(rng.int(1, 9)), variable('x'), num(rng.int(1, 5), rng.int(2, 7)), parse('2.5')]);
      const kind = rng.int(0, 7);
      if (kind === 0) return { k: 'neg', a: make(depth - 1) };
      if (kind === 1) return fn(rng.pick(['sin', 'sqrt', 'abs', 'ln'] as const), make(depth - 1));
      if (kind === 2) return bin('^', make(depth - 1), num(rng.int(1, 3)));
      return bin(rng.pick(['+', '-', '*', '/'] as const), make(depth - 1), make(depth - 1));
    };
    for (let i = 0; i < 400; i++) {
      const node = make(4);
      const [a, b] = [evaluate(node, { x: 1.3 }), evaluate(parse(toText(node)), { x: 1.3 })];
      if (Number.isNaN(a)) expect(b).toBeNaN();
      else expect(Math.abs(a - b), toText(node)).toBeLessThanOrEqual(1e-9 * Math.max(1, Math.abs(a)));
    }
  });

  it.each([
    ['1/2x', '\\frac{1}{2} x'], ['x^2+1', 'x^{2} + 1'], ['(x+1)^2', '\\left(x + 1\\right)^{2}'], ['sqrt(x+1)', '\\sqrt{x + 1}'],
    ['sin(x)^2', '\\sin^{2}\\left(x\\right)'], ['sinh(x)^2', '\\sinh^{2}\\left(x\\right)'], ['arcsinh(x)', '\\sinh^{-1}\\left(x\\right)'], ['2*3', '2 \\cdot 3'], ['int(x,x,0,1)', '\\int_{0}^{1} x\\,dx'], ['log_2(x)', '\\log_{2}\\left(x\\right)'],
    ['lim(1/x,x,inf)', '\\lim_{x \\to \\infty} \\frac{1}{x}'], ['-x^2', '-x^{2}'], ['-5x^2 - 8', '-5 x^{2} - 8'], ['3 + (-5x)', '3 + \\left(-5 x\\right)'], ['3 - (-5x)', '3 - \\left(-5 x\\right)'], ['(-5x)^2', '\\left(-5 x\\right)^{2}'], ['2*(-3)', '2 \\left(-3\\right)'], ['(-x)^2', '\\left(-x\\right)^{2}'], ['a-(b-c)', 'a - \\left(b - c\\right)'],
  ])('typesets %s', (src, tex) => expect(toTex(parse(src))).toBe(tex));

  it.each([
    ['2x+3x', '5*x'], ['(x+1)^2-1', 'x^2 + 2*x'], ['(x^2-1)/(x-1)', 'x + 1'], ['(x^2-1)/(x^2+2x+1)', '(x - 1)/(x + 1)'],
    ['x-x', '0'], ['sin(2x-x)+sin(x)', '2*sin(x)'], ['-(3-x)', 'x - 3'], ['6/4', '3/2'], ['(2x)/(4x^2)', '1/2/x'],
  ])('simplifies %s', (src, want) => {
    const out = simplify(parse(src));
    if (src !== '(2x)/(4x^2)') expect(toText(out)).toBe(want);
    expect(evaluate(out, { x: 1.7 })).toBeCloseTo(evaluate(parse(src), { x: 1.7 }), 10);
  });
});

type Case = [answer: string, status: GradeResult['status']];
const table = (name: string, spec: AnswerSpec, cases: Case[]) => describe(name, () => {
  it.each(cases)('%s → %s', (answer, status) => expect(grade(spec, answer)).toMatchObject({ status }));
});
const expr = (canonical: string, more: Partial<Extract<AnswerSpec, { kind: 'expression' }>> = {}): AnswerSpec => ({ kind: 'expression', canonical, variables: ['x'], ...more });

table('any equivalent form', expr('2x+2'), [
  ['2(x+1)', 'correct'], ['f(x) = 2x + 2', 'correct'], ['y=2+x*2', 'correct'], ['2x+2.0000001', 'incorrect'], ['2x', 'incorrect'], ['2y+2', 'invalid'], ['2x+', 'invalid'], [' ', 'invalid'],
  ['lim(2x+2,x,0)', 'invalid'],
]);
table('trig identity', expr('sin(2x)'), [['2 sin x cos x', 'correct'], ['2sin(x)', 'incorrect'], ['cos(pi/2 - 2x)', 'correct'], ['2tan(x)/(1+tan^2 x)', 'correct']]);
table('undefined points must match', expr('ln(x)'), [['ln(|x|)', 'incorrect'], ['ln(x^2)/2', 'incorrect'], ['log_2(x) ln(2)', 'correct'], ['-ln(1/x)', 'correct']]);
table('undefined points outside the stated domain do not matter', expr('ln(x)', { domain: { x: [0.1, 9] } }), [['ln(x^2)/2', 'correct'], ['ln x + 1', 'incorrect']]);
table('narrow domains are still checked', expr('sqrt(1-x^2)'), [['(1-x^2)^(1/2)', 'correct'], ['1-x', 'incorrect'], ['cos(arcsin x)', 'correct']]);
table('small values are not waved through', expr('x/10^12'), [['x*10^-12', 'correct'], ['2x/10^12', 'incorrect'], ['0', 'incorrect']]);
table('cancellation is tolerated', expr('(x+5)^8'), [['x^8+40x^7+700x^6+7000x^5+43750x^4+175000x^3+437500x^2+625000x+390625', 'correct'], ['x^8+40x^7+700x^6+7000x^5+43750x^4+175000x^3+437500x^2+625000x+390626', 'incorrect']]);
table('never defined', expr('sqrt(-1-x^2)'), [['sqrt(-1-x^2)', 'ungraded']]);
table('antiderivative', expr('x^3/3', { upToConstant: true }), [['x^3/3 + C', 'correct'], ['x^3/3 + 5 + C', 'correct'], ['x^3/3', 'wrong-form'], ['x^3/3 + C x', 'incorrect'], ['x^2+C', 'incorrect'], ['(x^3 + C)/3', 'correct']]);

table('factored', expr('(x-2)(x-3)', { form: 'factored' }), [
  ['(x-3)(x-2)', 'correct'], ['(2-x)(3-x)', 'correct'], ['-(2-x)(x-3)', 'correct'], ['x^2-5x+6', 'wrong-form'], ['x(x-5)+6', 'wrong-form'], ['(x-2)(x-4)', 'incorrect'], ['1/2(2x-4)(x-3)', 'wrong-form'],
]);
table('factored completely', expr('2x^4-32', { form: 'factored' }), [
  ['2(x-2)(x+2)(x^2+4)', 'correct'], ['2(x^2-4)(x^2+4)', 'wrong-form'], ['(2x-4)(x+2)(x^2+4)', 'wrong-form'], ['2(x^4-16)', 'wrong-form'],
]);
table('quartic with no rational roots', expr('x^4+4', { form: 'factored' }), [['x^4+4', 'wrong-form'], ['(x^2+2x+2)(x^2-2x+2)', 'correct']]);
table('irreducible is already factored', expr('x^2+1', { form: 'factored' }), [['x^2+1', 'correct']]);
table('repeated and common factors', expr('x^3+2x^2+x', { form: 'factored' }), [['x(x+1)^2', 'correct'], ['x(x+1)(x+1)', 'correct'], ['x(x^2+2x+1)', 'wrong-form'], ['x^2(x+2)+x', 'wrong-form']]);
table('factoring in two variables', expr('x^2-y^2', { variables: ['x', 'y'], form: 'factored' }), [['(x-y)(x+y)', 'correct'], ['x^2-y^2', 'wrong-form'], ['(x-y)(x-y)', 'incorrect']]);
table('factoring by grouping', expr('x y + 2x + 3y + 6', { variables: ['x', 'y'], form: 'factored' }), [['(x+3)(y+2)', 'correct'], ['x(y+2)+3(y+2)', 'wrong-form'], ['xy+2x+3y+6', 'wrong-form']]);
table('factoring out an exponential', expr('x e^x + e^x', { form: 'factored' }), [['e^x (x+1)', 'correct'], ['x e^x + e^x', 'wrong-form']]);

table('expanded', expr('x^2-5x+6', { form: 'expanded' }), [['6-5x+x^2', 'correct'], ['(x-2)(x-3)', 'wrong-form'], ['x^2-2x-3x+6', 'wrong-form'], ['x(x-5)+6', 'wrong-form'], ['x^2-5x+5', 'incorrect']]);
table('simplified rational expression', expr('(x+1)/(x-2)', { form: 'simplified', domain: { x: [3, 9] } }), [
  ['(x+1)/(x-2)', 'correct'], ['(x^2-1)/((x-2)(x-1))', 'wrong-form'], ['(2x+2)/(2x-4)', 'wrong-form'], ['(x+1)/(x-2)*2/2', 'wrong-form'],
]);
table('simplified terms', expr('3x/2', { form: 'simplified' }), [['3x/2', 'correct'], ['3/2 x', 'correct'], ['6x/4', 'wrong-form'], ['x+x/2', 'wrong-form'], ['1.5x', 'correct'], ['3x^2/(2x)', 'wrong-form']]);
table('negative fractions', expr('-1/2', { form: 'simplified', variables: [] }), [['-1/2', 'correct'], ['-(1/2)', 'correct'], ['-2/4', 'wrong-form'], ['1/2', 'incorrect']]);
table('simplified radicals', expr('2sqrt(3)', { form: 'simplified', variables: [] }), [['2sqrt(3)', 'correct'], ['sqrt(12)', 'wrong-form'], ['sqrt 3 * 2', 'correct']]);

table('exact number', { kind: 'number', canonical: 'sqrt(2)/2' }, [['1/sqrt(2)', 'correct'], ['x = sqrt(2)/2', 'correct'], ['0.7071', 'wrong-form'], ['0.8', 'incorrect'], ['x/2', 'invalid'], ['1/0', 'invalid'], ['sin(pi/4)', 'correct']]);
table('number with tolerance', { kind: 'number', canonical: '9.81', tolerance: 0.01 }, [['9.8', 'correct'], ['9.5', 'incorrect']]);
table('terminating decimals are exact', { kind: 'number', canonical: '1/4' }, [['0.25', 'correct'], ['.25', 'correct'], ['25/100', 'correct']]);
table('infinite limit', { kind: 'number', canonical: '-inf' }, [['-∞', 'correct'], ['-infinity', 'correct'], ['inf', 'incorrect'], ['DNE', 'incorrect'], ['5', 'incorrect'], ['-10^300', 'incorrect']]);
table('missing limit', { kind: 'number', canonical: 'DNE' }, [['does not exist', 'correct'], ['dne', 'correct'], ['0', 'incorrect']]);
table('complex number', { kind: 'number', canonical: '3+2i' }, [['2i+3', 'correct'], ['3+2*sqrt(-1)', 'correct'], ['3-2i', 'incorrect'], ['3', 'incorrect']]);

table('line', { kind: 'equation', canonical: 'y=2x+3', variables: ['x', 'y'] }, [['2x-y=-3', 'correct'], ['y-5=2(x-1)', 'correct'], ['y=2x-3', 'incorrect'], ['2x+3', 'invalid'], ['y=2z+3', 'invalid'], ['0=0', 'incorrect']]);
table('circle', { kind: 'equation', canonical: '(x-1)^2+(y+2)^2=9', variables: ['x', 'y'] }, [['x^2+y^2-2x+4y=4', 'correct'], ['(x+1)^2+(y-2)^2=9', 'incorrect'], ['(x-1)^2+(y+2)^2=3', 'incorrect']]);
table('hyperbola in another shape', { kind: 'equation', canonical: 'y=1/x', variables: ['x', 'y'] }, [['x y = 1', 'correct'], ['x=1/y', 'correct'], ['x y = 2', 'incorrect']]);
table('half of a parabola is not the parabola', { kind: 'equation', canonical: 'x=y^2', variables: ['x', 'y'] }, [['y^2=x', 'correct'], ['y=x^2', 'incorrect']]);

table('solutions', { kind: 'solution-set', canonical: ['2', '-3'] }, [['x=2, x=-3', 'correct'], ['{-3, 2}', 'correct'], ['2 or -3', 'correct'], ['2, 2, -3', 'correct'], ['2', 'incorrect'], ['2, 3', 'incorrect'], ['no solution', 'incorrect'], ['2,,3', 'invalid']]);
table('plus or minus', { kind: 'solution-set', canonical: ['1+sqrt(5)', '1-sqrt(5)'] }, [['1 ± sqrt(5)', 'correct'], ['x = 1 +- √5', 'correct'], ['3.236, -1.236', 'wrong-form'], ['1+sqrt(5)', 'incorrect']]);
table('complex solutions', { kind: 'solution-set', canonical: ['2i', '-2i'] }, [['±2i', 'correct'], ['2, -2', 'incorrect']]);
table('no solutions', { kind: 'solution-set', canonical: [] }, [['no solution', 'correct'], ['∅', 'correct'], ['0', 'incorrect']]);
table('general solution', { kind: 'solution-set', canonical: ['pi/6', '5pi/6'], period: '2pi' }, [
  ['pi/6 + 2pi n, 5pi/6 + 2pi n', 'correct'], ['x = 13pi/6 + 2 pi k, x = -7pi/6 + 2 pi k', 'correct'], ['pi/6 + 2pi n', 'incorrect'], ['pi/6, 5pi/6', 'incorrect'], ['pi/6 + pi n, 5pi/6 + pi n', 'incorrect'],
]);
table('families merged into one', { kind: 'solution-set', canonical: ['0', 'pi'], period: '2pi' }, [['pi n', 'correct'], ['2 pi n', 'incorrect'], ['2pi n, pi + 2pi n', 'correct']]);

table('interval', { kind: 'interval', canonical: '(-inf, 2] U (3, inf)' }, [
  ['(3,∞) ∪ (-∞,2]', 'correct'], ['x <= 2 or x > 3', 'correct'], ['x ≤ 2, 3 < x', 'correct'], ['(-inf,2) U (3,inf)', 'incorrect'], ['[-inf,2] U (3,inf)', 'invalid'], ['(2,-inf)', 'invalid'], ['2', 'invalid'], ['(-inf,2] U (3,10)', 'incorrect'], ['(-5,2] U (3,inf)', 'incorrect'],
]);
table('bounded interval', { kind: 'interval', canonical: '[-1, sqrt(2))' }, [['-1 <= x < sqrt(2)', 'correct'], ['sqrt(2) > x >= -1', 'correct'], ['[-1,0] U (0, sqrt 2)', 'correct'], ['[-1,0) U (0, sqrt 2)', 'incorrect'], ['1 < x > 2', 'invalid']]);
table('all reals', { kind: 'interval', canonical: '(-inf, inf)' }, [['all real numbers', 'correct'], ['x<0 or x>=0', 'correct'], ['x<0 or x>0', 'incorrect']]);

table('point', { kind: 'tuple', canonical: ['1/2', '-3'] }, [['(0.5, -3)', 'correct'], ['(x, y) = (1/2, -3)', 'correct'], ['x=1/2, y=-3', 'correct'], ['(-3, 1/2)', 'incorrect'], ['1/2', 'invalid'], ['<1/2, -3>', 'correct']]);

describe('choices and proofs', () => {
  it('compares positions', () => {
    const choice: AnswerSpec = { kind: 'choice', options: ['a', 'b'], correct: 1 };
    expect([grade(choice, 1).status, grade(choice, 0).status]).toEqual(['correct', 'incorrect']);
    const proof: AnswerSpec = { kind: 'proof-order', steps: ['p', 'q', 'r'], distractors: ['s'] };
    expect([[0, 1, 2], [0, 2, 1], [0, 1], [0, 1, 2, 3]].map((a) => grade(proof, a).status)).toEqual(['correct', 'incorrect', 'incorrect', 'incorrect']);
  });
});

it('accepts random products as factored and their expansions as not', () => {
  const rng = seeded(5);
  for (let i = 0; i < 60; i++) {
    const roots = Array.from({ length: rng.int(2, 4) }, () => rng.int(-7, 7));
    const product = roots.map((r) => (r === 0 ? 'x' : `(x${r < 0 ? '+' : '-'}${Math.abs(r)})`)).join('');
    const spec = expr(product, { form: 'factored' });
    expect(grade(spec, product), product).toMatchObject({ status: 'correct' });
    const expanded = toText(simplify(parse(product)));
    const pure = roots.every((r) => r === 0);
    expect(grade(spec, expanded), expanded).toMatchObject({ status: pure ? 'correct' : 'wrong-form' });
    expect(grade(expr(expanded, { form: 'expanded' }), expanded)).toMatchObject({ status: 'correct' });
  }
});
