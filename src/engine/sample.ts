import type { Vec2 } from '../types/curriculum';
import type { Viewport } from './viewport';

const STEP = 5; // pixels between first samples
const DEPTH = 10;
const FLAT = 0.25; // pixels a midpoint may stray from its chord
const JUMP = 3; // pixels a curve may move within the finest step before it counts as a break

/**
 * Samples y = f(x) as screen polylines. Refines where the curve bends, ends
 * exactly where f stops being defined, and never joins the two sides of a jump
 * or a pole.
 */
export function sampleFunction(f: (x: number) => number, vp: Viewport, domain?: Vec2, breaks: readonly number[] = []): Vec2[][] {
  const [x0, x1] = vp.x;
  const lo = Math.max(x0, domain?.[0] ?? -Infinity);
  const hi = Math.min(x1, domain?.[1] ?? Infinity);
  if (!(lo < hi)) return [];
  // Beyond this the curve is far off screen; clamping keeps canvas coordinates sane.
  const far = vp.height * 4;
  const point = (x: number): Vec2 | null => {
    const y = f(x);
    if (Number.isNaN(y)) return null;
    const [px, py] = vp.toScreen([x, y]);
    return [px, Math.min(vp.height + far, Math.max(-far, py))];
  };

  const lines: Vec2[][] = [];
  let line: Vec2[] = [];
  const cut = () => {
    if (line.length > 1) lines.push(line);
    line = [];
  };

  /** Adds everything after `a` up to `b`. */
  const refine = (xa: number, a: Vec2 | null, xb: number, b: Vec2 | null, depth: number) => {
    if (!a && !b) {
      if (depth > DEPTH - 3) return;
      // Look inside, so a short piece of curve between undefined samples is not missed.
      const xm = (xa + xb) / 2;
      const m = point(xm);
      if (m) { refine(xa, null, xm, m, depth + 1); refine(xm, m, xb, null, depth + 1); }
      return;
    }
    if (!a || !b) {
      let [inside, outside, edge] = a ? [xa, xb, a] : [xb, xa, b!];
      for (let i = 0; i < 30; i++) {
        const xm = (inside + outside) / 2;
        const m = point(xm);
        if (m) [inside, edge] = [xm, m];
        else outside = xm;
      }
      if (a) { refine(xa, a, inside, edge, depth + 1); cut(); }
      else { cut(); line.push(edge); refine(inside, edge, xb, b, depth + 1); }
      return;
    }
    const xm = (xa + xb) / 2;
    const m = point(xm);
    if (depth < DEPTH) {
      const q = m && point(xa + (xb - xa) * 0.271);
      const straight = m && q && Math.abs(m[1] - (a[1] + b[1]) / 2) < FLAT && Math.abs(q[1] - (a[1] + (b[1] - a[1]) * 0.271)) < FLAT;
      if (!straight) {
        refine(xa, a, xm, m, depth + 1);
        refine(xm, m, xb, b, depth + 1);
        return;
      }
    } else if (Math.abs(b[1] - a[1]) > JUMP) {
      // Steep but continuous curves keep closing in under bisection; jumps do not.
      if (!closes(f, xa, xb)) {
        cut();
        line.push(b);
        return;
      }
    }
    line.push(b);
  };

  const cuts = [...breaks].filter((b) => b > lo && b < hi).sort((a, b) => a - b);
  const edges = [lo, ...cuts, hi];
  const nudge = (hi - lo) * 1e-9;
  for (let i = 0; i + 1 < edges.length; i++) {
    const from = edges[i]! + (i > 0 ? nudge : 0);
    const to = edges[i + 1]! - (i + 2 < edges.length ? nudge : 0);
    const n = Math.max(2, Math.ceil(((to - from) * vp.scale[0]) / STEP));
    let xa = from;
    let a = point(xa);
    if (a) line.push(a);
    for (let j = 1; j <= n; j++) {
      const xb = from + ((to - from) * j) / n;
      const b = point(xb);
      refine(xa, a, xb, b, 0);
      [xa, a] = [xb, b];
    }
    cut();
  }
  return lines;
}

function closes(f: (x: number) => number, a: number, b: number): boolean {
  const gap = Math.abs(f(b) - f(a));
  for (let i = 0; i < 12; i++) {
    const m = (a + b) / 2;
    if (Math.abs(f(m) - f(a)) > Math.abs(f(b) - f(m))) b = m;
    else a = m;
  }
  return Math.abs(f(b) - f(a)) < gap / 4;
}

/** Samples a parametric curve, splitting where it is undefined. */
export function sampleParametric(at: (t: number) => Vec2, [t0, t1]: Vec2, vp: Viewport): Vec2[][] {
  const lines: Vec2[][] = [];
  let line: Vec2[] = [];
  const point = (t: number): Vec2 | null => {
    const p = vp.toScreen(at(t));
    return Number.isFinite(p[0]) && Number.isFinite(p[1]) ? p : null;
  };
  const refine = (ta: number, a: Vec2, tb: number, b: Vec2, depth: number) => {
    const tm = (ta + tb) / 2;
    const m = point(tm);
    if (m && depth < 7 && (Math.hypot(m[0] - (a[0] + b[0]) / 2, m[1] - (a[1] + b[1]) / 2) > FLAT || depth < 1)) {
      refine(ta, a, tm, m, depth + 1);
      refine(tm, m, tb, b, depth + 1);
    } else line.push(b);
  };
  const n = 96;
  let prev = point(t0);
  if (prev) line.push(prev);
  for (let i = 1; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n;
    const p = point(t);
    if (prev && p) refine(t0 + ((t1 - t0) * (i - 1)) / n, prev, t, p, 0);
    else {
      if (line.length > 1) lines.push(line);
      line = p ? [p] : [];
    }
    prev = p;
  }
  if (line.length > 1) lines.push(line);
  return lines;
}
