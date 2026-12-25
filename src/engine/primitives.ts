import type { SceneElement, Vec2 } from '../types/curriculum';
import { CUES, type CueId } from '../theme/cues';
import { sampleFunction, sampleParametric } from './sample';
import type { Viewport } from './viewport';

/** Screen-space drawing instructions, in CSS pixels. */
export type Shape =
  | { kind: 'line'; points: readonly Vec2[]; width: number; dash?: readonly number[] }
  | { kind: 'fill'; points: readonly Vec2[]; alpha: number }
  | { kind: 'dot'; at: Vec2; radius: number; open: boolean }
  | { kind: 'head'; tip: Vec2; angle: number };

export interface Drawing {
  id: string;
  cue: CueId;
  opacity: number;
  shapes: Shape[];
  label?: { text: string; anchor: Vec2 };
}

const CURVE = 2.75;
const LINE = 2;
/** Helper lines, whatever their cue. */
const DASH = [7, 6];
/** Shorter lines stay solid: a pattern would only break them in two. */
const PATTERN_FROM = 40;
const longerThan = (points: readonly Vec2[], limit: number) => {
  let length = 0;
  return points.some((p, i) => i > 0 && (length += Math.hypot(p[0] - points[i - 1]![0], p[1] - points[i - 1]![1])) >= limit);
};
const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const onScreen = (p: Vec2, vp: Viewport, inset = 12) => p[0] >= inset && p[0] <= vp.width - inset && p[1] >= inset && p[1] <= vp.height - inset;

function centroid(points: readonly Vec2[]): Vec2 {
  const n = points.length || 1;
  return [points.reduce((s, p) => s + p[0], 0) / n, points.reduce((s, p) => s + p[1], 0) / n];
}

/** A visible spot most of the way along a curve, where a name reads naturally. */
function curveAnchor(lines: readonly (readonly Vec2[])[], vp: Viewport): Vec2 | undefined {
  const seen = lines.flat().filter((p) => onScreen(p, vp, 24));
  return seen[Math.floor(seen.length * 0.88)];
}

export type RiemannRule = Extract<SceneElement, { type: 'riemann' }>['rule'];

/** World-space corners of each strip. */
export function riemannStrips(f: (x: number) => number, [a, b]: Vec2, n: number, rule: RiemannRule): Vec2[][] {
  const w = (b - a) / n;
  return Array.from({ length: n }, (_, i) => {
    const [l, r] = [a + i * w, a + (i + 1) * w];
    const [hl, hr] = rule === 'trapezoid' ? [f(l), f(r)] : Array<number>(2).fill(f(rule === 'left' ? l : rule === 'right' ? r : (l + r) / 2)) as [number, number];
    return [[l, 0], [l, hl], [r, hr], [r, 0]] as Vec2[];
  }).filter((s) => s.every(([, y]) => Number.isFinite(y)));
}

export function riemannSum(f: (x: number) => number, range: Vec2, n: number, rule: RiemannRule): number {
  const w = (range[1] - range[0]) / n;
  return riemannStrips(f, range, n, rule).reduce((s, [, p, q]) => s + ((p![1] + q![1]) / 2) * w, 0);
}

/** Point at `t` of the way around a closed polygon, by length. */
function around(points: readonly Vec2[], lengths: readonly number[], total: number, t: number): Vec2 {
  let left = t * total;
  for (let i = 0; i < points.length; i++) {
    const [a, b] = [points[i]!, points[(i + 1) % points.length]!];
    if (left <= lengths[i]! || i === points.length - 1) {
      const u = lengths[i] ? Math.min(1, left / lengths[i]!) : 0;
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
    left -= lengths[i]!;
  }
  return points[0]!;
}

/** Blends two closed polygons with any number of corners; corners of both survive at the ends. */
export function morph(from: readonly Vec2[], to: readonly Vec2[], t: number): Vec2[] {
  if (t <= 0) return [...from];
  if (t >= 1) return [...to];
  const measure = (ps: readonly Vec2[]) => {
    const lengths = ps.map((p, i) => Math.hypot(ps[(i + 1) % ps.length]![0] - p[0], ps[(i + 1) % ps.length]![1] - p[1]));
    return { lengths, total: lengths.reduce((a, b) => a + b, 0) };
  };
  const [a, b] = [measure(from), measure(to)];
  const stops = new Set<number>();
  for (const { lengths, total } of [a, b]) {
    let sum = 0;
    for (const l of lengths) {
      stops.add(Math.round((sum / (total || 1)) * 1e9) / 1e9);
      sum += l;
    }
  }
  return [...stops].sort((x, y) => x - y).map((s) => {
    const [p, q] = [around(from, a.lengths, a.total, s), around(to, b.lengths, b.total, s)];
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  });
}

export function draw(e: SceneElement, vp: Viewport): Drawing {
  const S = (p: Vec2) => vp.toScreen(p);
  const shapes: Shape[] = [];
  let anchor: Vec2 | undefined;
  const pattern = CUES[e.cue].dash;
  const line = (points: readonly Vec2[], width = LINE, dashed?: boolean) => {
    const dash = dashed ? DASH : pattern.length && longerThan(points, PATTERN_FROM) ? pattern : [];
    shapes.push({ kind: 'line', points, width, ...(dash.length > 0 && { dash }) });
  };

  switch (e.type) {
    case 'function':
    case 'parametric': {
      const lines = e.type === 'function' ? sampleFunction(e.f, vp, e.domain, e.breaks) : sampleParametric(e.at, e.t, vp);
      lines.forEach((l) => line(l, CURVE, e.dashed));
      anchor = curveAnchor(lines, vp);
      break;
    }
    case 'point': {
      if (!e.at.every(Number.isFinite)) break;
      anchor = S(e.at);
      shapes.push({ kind: 'dot', at: anchor, radius: 5, open: e.style === 'open' });
      break;
    }
    case 'segment':
    case 'vector':
    case 'line': {
      let [a, b] = [S(e.from), S(e.to)];
      if (![...a, ...b].every(Number.isFinite)) break;
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (e.type === 'line' && length > 1e-9) {
        const [ux, uy] = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
        const reach = vp.width + vp.height + Math.hypot(a[0] - vp.width / 2, a[1] - vp.height / 2);
        [a, b] = [[a[0] - ux * reach, a[1] - uy * reach], [a[0] + ux * reach, a[1] + uy * reach]];
      }
      if (e.type === 'vector' && length > 1) {
        const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
        shapes.push({ kind: 'head', tip: b, angle });
        const back = Math.min(9, length);
        line([a, [b[0] - Math.cos(angle) * back, b[1] - Math.sin(angle) * back]], 2.5, e.dashed);
      } else line([a, b], LINE, e.dashed);
      if (e.type === 'line') {
        const steps = Array.from({ length: 101 }, (_, i): Vec2 => [a[0] + ((b[0] - a[0]) * i) / 100, a[1] + ((b[1] - a[1]) * i) / 100]);
        const seen = steps.filter((p) => onScreen(p, vp, 24));
        anchor = seen[Math.floor(seen.length * 0.8)];
      } else anchor = mid(a, b);
      break;
    }
    case 'polygon': {
      const points = e.points.map(S);
      if (points.length < 2 || !points.flat().every(Number.isFinite)) break;
      if (e.filled) shapes.push({ kind: 'fill', points, alpha: 0.26 });
      line([...points, points[0]!], 1.75);
      anchor = centroid(points);
      break;
    }
    case 'area': {
      const lo = Math.max(e.x[0], vp.x[0]);
      const hi = Math.min(e.x[1], vp.x[1]);
      if (!(lo < hi)) break;
      const n = Math.max(2, Math.ceil(((hi - lo) * vp.scale[0]) / 3));
      const xs = Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n);
      let run: number[] = [];
      const flush = () => {
        if (run.length > 1) {
          const clip = (y: number) => Math.min(vp.height * 5, Math.max(-vp.height * 4, y));
          const edge = (f: (x: number) => number) => run.map((x): Vec2 => { const p = S([x, f(x)]); return [p[0], clip(p[1])]; });
          const points = [...edge(e.upper), ...edge(e.lower).reverse()];
          shapes.push({ kind: 'fill', points, alpha: 0.3 });
          anchor ??= centroid(points);
        }
        run = [];
      };
      for (const x of xs) {
        if (Number.isFinite(e.upper(x)) && Number.isFinite(e.lower(x))) run.push(x);
        else flush();
      }
      flush();
      break;
    }
    case 'band': {
      const [a, b] = e.range;
      const [lo, hi] = e.axis === 'x' ? [S([a, 0])[0], S([b, 0])[0]] : [S([0, b])[1], S([0, a])[1]];
      const box: Vec2[] = e.axis === 'x' ? [[lo, 0], [hi, 0], [hi, vp.height], [lo, vp.height]] : [[0, lo], [vp.width, lo], [vp.width, hi], [0, hi]];
      shapes.push({ kind: 'fill', points: box, alpha: 0.16 });
      if (e.axis === 'x') { line([box[0]!, box[3]!], 1.25); line([box[1]!, box[2]!], 1.25); }
      else { line([box[0]!, box[1]!], 1.25); line([box[3]!, box[2]!], 1.25); }
      anchor = e.axis === 'x' ? [(lo + hi) / 2, 26] : [vp.width - 40, (lo + hi) / 2];
      break;
    }
    case 'asymptote': {
      const at = e.axis === 'x' ? S([e.at, 0])[0] : S([0, e.at])[1];
      if (!Number.isFinite(at)) break;
      line(e.axis === 'x' ? [[at, 0], [at, vp.height]] : [[0, at], [vp.width, at]], 1.75, true);
      anchor = e.axis === 'x' ? [at, 26] : [vp.width - 40, at];
      break;
    }
    case 'riemann': {
      const strips = riemannStrips(e.f, e.x, Math.max(1, Math.round(e.n)), e.rule).map((s) => s.map(S));
      // Outlines fade as strips get thin, so many strips read as one area.
      const wide = strips[0] ? Math.abs(strips[0][2]![0] - strips[0][1]![0]) : 0;
      for (const s of strips) {
        shapes.push({ kind: 'fill', points: s, alpha: 0.3 });
        if (wide > 3) line([...s, s[0]!], Math.min(1.5, wide / 6));
      }
      if (strips.length) anchor = centroid(strips.flat());
      break;
    }
    case 'arc': {
      const [from, to] = e.angle;
      const n = Math.max(2, Math.ceil(Math.abs(to - from) / 0.05));
      const at = (t: number, r = e.radius) => S([e.center[0] + r * Math.cos(t), e.center[1] + r * Math.sin(t)]);
      line(Array.from({ length: n + 1 }, (_, i) => at(from + ((to - from) * i) / n)), LINE);
      anchor = at((from + to) / 2);
      break;
    }
    case 'text':
      if (e.at.every(Number.isFinite)) anchor = S(e.at);
      break;
  }
  const text = e.type === 'text' ? e.text : e.label;
  return { id: e.id, cue: e.cue, opacity: e.opacity ?? 1, shapes, ...(text && anchor && onScreen(anchor, vp, 0) && { label: { text, anchor } }) };
}

// ------------------------------------------------------------- hit testing

function segmentDistance(p: Vec2, a: Vec2, b: Vec2): number {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const t = Math.min(1, Math.max(0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
}
function inside(p: Vec2, polygon: readonly Vec2[]): boolean {
  let odd = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [a, b] = [polygon[i]!, polygon[j]!];
    if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) odd = !odd;
  }
  return odd;
}

/** The element under the pointer: points first, then lines, then filled shapes. */
export function hitTest(p: Vec2, drawings: readonly Drawing[], reach = 9): string | null {
  let best: { id: string; score: number } | null = null;
  for (const d of drawings) {
    for (const s of d.shapes) {
      let score = Infinity;
      if (s.kind === 'dot') score = Math.hypot(p[0] - s.at[0], p[1] - s.at[1]) - reach;
      else if (s.kind === 'line') { for (let i = 1; i < s.points.length; i++) score = Math.min(score, segmentDistance(p, s.points[i - 1]!, s.points[i]!)); }
      else if (s.kind === 'fill' && inside(p, s.points)) score = reach;
      if (score <= reach && (!best || score < best.score || (score === reach && best.score === reach))) best = { id: d.id, score };
    }
  }
  return best?.id ?? null;
}
