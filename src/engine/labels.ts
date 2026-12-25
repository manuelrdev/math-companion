import type { Vec2 } from '../types/curriculum';

export interface Box { x: number; y: number; w: number; h: number }
export interface LabelRequest { id: string; text: string; anchor: Vec2; width: number; height: number }
export interface PlacedLabel extends Box { id: string; text: string; slot: number }

export const overlaps = (a: Box, b: Box, gap: number) => a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;

/** Unit directions tried around an anchor, best reading position first. */
const DIRECTIONS: readonly Vec2[] = [[1, -1], [-1, -1], [1, 1], [-1, 1], [0, -1], [0, 1], [1, 0], [-1, 0]];
const DISTANCES = [9, 20, 34, 50];

/**
 * Places labels so none overlaps another label or a blocked box, and prefers
 * spots clear of curves. A label with no free spot is left out. `previous`
 * keeps labels from hopping between equally good spots while things move.
 */
export function placeLabels(
  requests: readonly LabelRequest[], blocked: readonly Box[], ink: readonly Vec2[], width: number, height: number,
  previous: ReadonlyMap<string, number> = new Map(),
): PlacedLabel[] {
  const placed: PlacedLabel[] = [];
  for (const r of requests) {
    let best: { label: PlacedLabel; cost: number } | null = null;
    let slot = 0;
    for (const distance of DISTANCES) for (const [dx, dy] of DIRECTIONS) {
      const label: PlacedLabel = {
        id: r.id, text: r.text, slot: slot++, w: r.width, h: r.height,
        x: r.anchor[0] + dx * distance + (dx < 0 ? -r.width : dx === 0 ? -r.width / 2 : 0),
        y: r.anchor[1] + dy * distance + (dy < 0 ? -r.height : dy === 0 ? -r.height / 2 : 0),
      };
      if (label.x < 2 || label.y < 2 || label.x + label.w > width - 2 || label.y + label.h > height - 2) continue;
      if (placed.some((p) => overlaps(label, p, 3)) || blocked.some((b) => overlaps(label, b, 1))) continue;
      let covered = 0;
      for (const [x, y] of ink) if (x > label.x - 2 && x < label.x + label.w + 2 && y > label.y - 1 && y < label.y + label.h + 1) covered++;
      const cost = covered * 6 + distance * 0.4 + label.slot * 0.05 - (previous.get(r.id) === label.slot ? 9 : 0);
      if (!best || cost < best.cost) best = { label, cost };
    }
    if (best) placed.push(best.label);
  }
  return placed;
}

/** Points along drawn lines, close enough together that no label slips between them. */
export function inkOf(lines: Iterable<readonly Vec2[]>, width: number, height: number, spacing = 6): Vec2[] {
  const out: Vec2[] = [];
  for (const line of lines) for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1]!, line[i]!];
    const n = Math.min(400, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / spacing));
    for (let j = 0; j < n; j++) {
      const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n];
      if (p[0] > 0 && p[0] < width && p[1] > 0 && p[1] < height) out.push(p);
    }
  }
  return out;
}
