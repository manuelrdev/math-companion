import type { Vec2 } from '../types/curriculum';
import type { CueToken } from '../theme/cues';

const ring = (corners: number, radius: number, turn: number): Vec2[] =>
  Array.from({ length: corners }, (_, i) => { const a = turn + (2 * Math.PI * i) / corners; return [radius * Math.cos(a), radius * Math.sin(a)]; });

/**
 * Corners of a point marker around the origin, y down. Sized to look as large
 * as a circle of radius `r`. `null` means draw that circle.
 */
export function markerOutline(marker: CueToken['marker'], r: number): Vec2[] | null {
  switch (marker) {
    case 'diamond': return ring(4, r * 1.35, 0);
    case 'triangle': return ring(3, r * 1.5, -Math.PI / 2);
    case 'square': return ring(4, r * 1.3, Math.PI / 4);
    case 'cross': {
      const [long, short] = [r * 1.35, r * 0.45];
      const plus: Vec2[] = [[short, -long], [short, -short], [long, -short], [long, short], [short, short], [short, long],
        [-short, long], [-short, short], [-long, short], [-long, -short], [-short, -short], [-short, -long]];
      return plus.map(([x, y]) => [(x - y) * Math.SQRT1_2, (x + y) * Math.SQRT1_2]);
    }
    default: return null;
  }
}
