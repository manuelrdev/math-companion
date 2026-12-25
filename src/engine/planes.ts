import type { Vec2, ViewportSpec } from '../types/curriculum';
import { overlaps, type Box } from './labels';
import { formatNumber, minorDivisions, niceStep, piLabel, ticks } from './ticks';
import type { Viewport } from './viewport';

export interface GridLine { points: readonly Vec2[]; weight: 'minor' | 'major' | 'axis' }
/** `moves` are offsets to try, in order, when something covers the usual spot. */
export interface GridLabel extends Box { text: string; moves: readonly Vec2[] }
export interface Plane { lines: GridLine[]; labels: GridLabel[] }
type Measure = (text: string) => number;

const LABEL_HEIGHT = 14;

export function plane(spec: Pick<ViewportSpec, 'plane' | 'xTicks'>, vp: Viewport, measure: Measure): Plane {
  if (spec.plane === 'cartesian') return cartesian(vp, spec.xTicks, measure);
  if (spec.plane === 'polar') return polar(vp, measure);
  return { lines: [], labels: [] };
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function cartesian(vp: Viewport, xKind: 'decimal' | 'pi', measure: Measure): Plane {
  const lines: GridLine[] = [];
  const labels: GridLabel[] = [];
  const [ox, oy] = vp.toScreen([0, 0]);
  const { width, height } = vp;
  const vertical = (x: number, weight: GridLine['weight']) => lines.push({ points: [[x, 0], [x, height]], weight });
  const horizontal = (y: number, weight: GridLine['weight']) => lines.push({ points: [[0, y], [width, y]], weight });

  const xs = ticks(vp.x, vp.scale[0], xKind);
  const ys = ticks(vp.y, vp.scale[1], 'decimal', 48);
  for (const [list, scale, add, axis] of [[xs, vp.scale[0], vertical, 0], [ys, vp.scale[1], horizontal, 1]] as const) {
    if (list.length < 2) continue;
    const step = list[1]!.value - list[0]!.value;
    const parts = axis === 0 && list[0]!.label !== formatNumber(list[0]!.value) && xKind === 'pi' ? 4 : minorDivisions(step);
    if ((step * scale) / parts < 9) continue;
    for (let i = -1; i < list.length; i++) for (let j = 1; j < parts; j++) {
      const v = list[0]!.value + (i + j / parts) * step;
      add(vp.toScreen(axis === 0 ? [v, 0] : [0, v])[axis], 'minor');
    }
  }
  // Numbers sit beside the axes, or along the edge when an axis is off screen.
  const labelY = clamp(oy + 6, 4, height - LABEL_HEIGHT - 4);
  for (const t of xs) {
    const x = vp.toScreen([t.value, 0])[0];
    if (Math.abs(t.value) < 1e-12) continue;
    vertical(x, 'major');
    const w = measure(t.label);
    if (x - w / 2 > 2 && x + w / 2 < width - 2) labels.push({ text: t.label, x: x - w / 2, y: labelY, w, h: LABEL_HEIGHT, moves: [0, -LABEL_HEIGHT - 12].flatMap((dy): Vec2[] => [[0, dy], [w / 2 + 6, dy], [-w / 2 - 6, dy]]) });
  }
  for (const t of ys) {
    const y = vp.toScreen([0, t.value])[1];
    if (Math.abs(t.value) < 1e-12) continue;
    horizontal(y, 'major');
    const w = measure(t.label);
    const right = clamp(ox - 7, w + 4, width - 4);
    const box = { x: right - w, y: y - LABEL_HEIGHT / 2, w, h: LABEL_HEIGHT };
    const clear = labels.every((l) => box.x > l.x + l.w + 2 || l.x > box.x + box.w + 2 || box.y > l.y + l.h || l.y > box.y + box.h);
    if (clear && box.y > 2 && box.y + box.h < height - 2) labels.push({ text: t.label, ...box, moves: [0, w + 14].flatMap((dx): Vec2[] => [[dx, 0], [dx, -12], [dx, 12]]) });
  }
  if (ox >= 0 && ox <= width) vertical(ox, 'axis');
  if (oy >= 0 && oy <= height) horizontal(oy, 'axis');
  return { lines, labels };
}

function polar(vp: Viewport, measure: Measure): Plane {
  const lines: GridLine[] = [];
  const labels: GridLabel[] = [];
  const origin = vp.toScreen([0, 0]);
  const reach = Math.max(...[[0, 0], [vp.width, 0], [0, vp.height], [vp.width, vp.height]].map(([x, y]) => Math.hypot(x! - origin[0], y! - origin[1]))) / vp.scale[0];
  const step = niceStep(52 / vp.scale[0]);
  const digits = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
  for (let r = step; r <= reach; r += step) {
    lines.push({ weight: 'major', points: Array.from({ length: 121 }, (_, i) => vp.toScreen([r * Math.cos((i * Math.PI) / 60), r * Math.sin((i * Math.PI) / 60)])) });
    const text = formatNumber(r, digits);
    const w = measure(text);
    const x = vp.toScreen([r, 0])[0] + 4;
    const y = origin[1] + 4;
    if (x + w < vp.width - 2 && y > 2 && y + LABEL_HEIGHT < vp.height - 2) labels.push({ text, x, y, w, h: LABEL_HEIGHT, moves: [[0, 0], [0, -LABEL_HEIGHT - 8], [-w - 8, 0], [-w - 8, -LABEL_HEIGHT - 8]] });
  }
  const rim = (Math.min(vp.width, vp.height) / 2 - 16) / vp.scale[0];
  for (let k = 0; k < 24; k++) {
    const t = (k * Math.PI) / 12;
    const major = k % 2 === 0;
    lines.push({ weight: k % 6 === 0 ? 'axis' : major ? 'major' : 'minor', points: [origin, vp.toScreen([reach * Math.cos(t), reach * Math.sin(t)])] });
    if (!major || k === 0) continue;
    const text = piLabel(t);
    const w = measure(text);
    const [x, y] = vp.toScreen([rim * Math.cos(t), rim * Math.sin(t)]);
    const box = { x: x - w / 2, y: y - LABEL_HEIGHT / 2, w, h: LABEL_HEIGHT };
    if (labels.every((l) => box.x > l.x + l.w + 2 || l.x > box.x + box.w + 2 || box.y > l.y + l.h || l.y > box.y + box.h)) labels.push({ text, ...box, moves: [[0, 0], [0, -16], [0, 16], [-w - 6, 0], [w + 6, 0]] });
  }
  return { lines, labels };
}

/**
 * Moves axis numbers out from under curves, points and controls. A number with
 * no clear spot is left out: its grid line still shows where it would be.
 */
export function clearLabels(labels: readonly GridLabel[], blocked: readonly Box[], ink: readonly Vec2[], width: number, height: number): GridLabel[] {
  const out: GridLabel[] = [];
  labels.forEach((l, i) => {
    for (const [dx, dy] of l.moves) {
      const spot = { ...l, x: l.x + dx, y: l.y + dy };
      if (spot.x < 2 || spot.y < 2 || spot.x + spot.w > width - 2 || spot.y + spot.h > height - 2) continue;
      if (blocked.some((b) => overlaps(spot, b, 1)) || out.some((o) => overlaps(spot, o, 2))) continue;
      // A moved number must not take the usual place of one still to come.
      if ((dx || dy) && labels.slice(i + 1).some((o) => overlaps(spot, o, 2))) continue;
      if (ink.some(([x, y]) => x > spot.x - 2 && x < spot.x + spot.w + 2 && y > spot.y - 1 && y < spot.y + spot.h + 1)) continue;
      out.push(spot);
      return;
    }
  });
  return out;
}
