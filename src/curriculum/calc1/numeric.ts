import { fr, poly, tx } from '../authoring';

/** Simpson's rule, used only to check answers. */
export const area = (f: (x: number) => number, a: number, b: number) => { const n = 2000, h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
export const near = (a: number, b: number, e = 1e-6) => Math.abs(a - b) <= e * Math.max(1, Math.abs(b));
/** n/d · π as math input. */
export const pi = (n: number, d = 1) => { const [p, q] = fr(n, d).split('/') as [string, string?]; return `${p === '1' ? '' : p}pi${q ? `/${q}` : ''}`; };
/** A polynomial in TeX, from its coefficients. */
export const P = (c: number[], v = 'x') => tx(poly(c, v));
/** The value of a polynomial. */
export const at = (c: number[], x: number) => c.reduce((s, k) => s * x + k, 0);
/** The slope of f at x, to check derivatives and solutions of differential equations. */
export const slopeAt = (f: (x: number) => number, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
