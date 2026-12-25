import type { Vec2 } from '../types/curriculum';
import { CUES, type CueId } from '../theme/cues';
import { markerOutline } from './markers';
import { groupOf } from './cueBus';
import type { Plane } from './planes';
import type { Drawing } from './primitives';

export interface Palette {
  background: string;
  gridMinor: string;
  gridMajor: string;
  axis: string;
  muted: string;
  cues: Record<CueId, string>;
}

export const LABEL_FONT = '600 14px system-ui, -apple-system, "Segoe UI", sans-serif';
export const TICK_FONT = '12px system-ui, -apple-system, "Segoe UI", sans-serif';

/** Reads the colours published by the theme. */
export function readPalette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string) => css.getPropertyValue(`--${name}`).trim();
  return {
    background: v('background'), gridMinor: v('grid-minor'), gridMajor: v('grid-major'), axis: v('text-muted'), muted: v('text-muted'),
    cues: Object.fromEntries(Object.keys(CUES).map((c) => [c, v(`cue-${c}`)])) as Record<CueId, string>,
  };
}

/** Matches the backing store to the display's pixels, then clears it. */
export function prepareCanvas(canvas: HTMLCanvasElement, width: number, height: number): CanvasRenderingContext2D | null {
  const ratio = window.devicePixelRatio || 1;
  const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)];
  if (canvas.width !== w || canvas.height !== h) [canvas.width, canvas.height] = [w, h];
  const ctx = canvas.getContext('2d');
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

function trace(ctx: CanvasRenderingContext2D, points: readonly Vec2[]) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
}

export function paint(ctx: CanvasRenderingContext2D, size: Vec2, plane: Plane, drawings: readonly Drawing[], palette: Palette, lit: ReadonlySet<string> | null) {
  const [width, height] = size;
  ctx.save(); // Every frame starts from the same canvas state.
  ctx.fillStyle = palette.background;
  ctx.fillRect(0, 0, width, height);

  for (const weight of ['minor', 'major', 'axis'] as const) {
    ctx.strokeStyle = weight === 'minor' ? palette.gridMinor : weight === 'major' ? palette.gridMajor : palette.axis;
    ctx.lineWidth = weight === 'axis' ? 1.5 : 1;
    ctx.beginPath();
    for (const line of plane.lines) {
      if (line.weight !== weight) continue;
      // Straight lines sit on whole pixels, so they stay sharp at any density.
      const snap = line.points.length === 2 && (line.points[0]![0] === line.points[1]![0] || line.points[0]![1] === line.points[1]![1]);
      line.points.forEach(([x, y], i) => {
        const [px, py] = snap ? [Math.round(x) + 0.5, Math.round(y) + 0.5] : [x, y];
        if (i) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      });
    }
    ctx.stroke();
  }
  ctx.font = TICK_FONT;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.lineJoin = 'round';
  for (const l of plane.labels) {
    ctx.strokeStyle = palette.background;
    ctx.lineWidth = 4;
    ctx.strokeText(l.text, l.x, l.y + l.h / 2);
    ctx.fillStyle = palette.muted;
    ctx.fillText(l.text, l.x, l.y + l.h / 2);
  }

  ctx.lineCap = 'round';
  // Filled shapes go under lines, and lines under points, whatever their order in the scene.
  for (const layer of ['fill', 'line', 'head', 'dot'] as const) {
    for (const d of drawings) {
      const on = lit?.has(groupOf(d.id)) ?? false;
      const alpha = d.opacity * (lit && !on ? 0.3 : 1);
      const color = palette.cues[d.cue];
      ctx.strokeStyle = ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = on ? 10 * (window.devicePixelRatio || 1) : 0;
      for (const s of d.shapes) {
        if (s.kind !== layer) continue;
        ctx.globalAlpha = alpha * (s.kind === 'fill' ? (on ? Math.min(1, s.alpha * 1.6) : s.alpha) : 1);
        if (s.kind === 'fill') {
          trace(ctx, s.points);
          ctx.fill();
        } else if (s.kind === 'line') {
          ctx.lineWidth = s.width + (on ? 1.5 : 0);
          ctx.setLineDash(s.dash ? [...s.dash] : []);
          trace(ctx, s.points);
          ctx.stroke();
          ctx.setLineDash([]);
        } else if (s.kind === 'head') {
          const at = (turn: number): Vec2 => [s.tip[0] - 13 * Math.cos(s.angle + turn), s.tip[1] - 13 * Math.sin(s.angle + turn)];
          trace(ctx, [s.tip, at(0.42), at(-0.42)]);
          ctx.closePath();
          ctx.fill();
        } else {
          const radius = s.radius + (on ? 1.5 : 0);
          const outline = s.open ? null : markerOutline(CUES[d.cue].marker, radius);
          if (outline) {
            trace(ctx, outline.map(([x, y]): Vec2 => [s.at[0] + x, s.at[1] + y]));
            ctx.closePath();
          } else {
            ctx.beginPath();
            ctx.arc(s.at[0], s.at[1], radius, 0, 2 * Math.PI);
          }
          if (s.open) {
            ctx.shadowBlur = 0;
            ctx.fillStyle = palette.background;
            ctx.fill();
            ctx.fillStyle = color;
            ctx.lineWidth = 2.5;
            ctx.stroke();
          } else ctx.fill();
        }
      }
    }
  }
  ctx.restore();
}
