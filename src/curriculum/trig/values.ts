import { co, gcd } from '../authoring';

/** Degrees as an exact multiple of pi: rad(150) is '5pi/6'. */
export function rad(deg: number): string {
  if (deg === 0) return '0';
  const g = gcd(Math.abs(deg), 180), d = 180 / g;
  return `${co(deg / g)}pi${d === 1 ? '' : `/${d}`}`;
}

export type TrigName = 'sin' | 'cos' | 'tan' | 'cot' | 'sec' | 'csc';
const SIN: Record<number, string> = { 0: '0', 30: '1/2', 45: 'sqrt(2)/2', 60: 'sqrt(3)/2', 90: '1' };
const TAN: Record<number, string> = { 0: '0', 30: 'sqrt(3)/3', 45: '1', 60: 'sqrt(3)' };
const SEC: Record<number, string> = { 0: '1', 30: '2sqrt(3)/3', 45: 'sqrt(2)', 60: '2' };

/** Reference angle in degrees, 0 to 90. */
export const refAngle = (deg: number) => { const a = ((deg % 180) + 180) % 180; return a > 90 ? 180 - a : a; };
export const quadrant = (deg: number) => Math.floor((((deg % 360) + 360) % 360) / 90) + 1;

/** Exact value at a multiple of 30 or 45 degrees, or null where the function is undefined. */
export function exact(f: TrigName, deg: number): string | null {
  const r = refAngle(deg), a = ((deg % 360) + 360) % 360;
  const s = a < 180 ? 1 : -1, c = a <= 90 || a >= 270 ? 1 : -1;
  const value = { sin: SIN[r], cos: SIN[90 - r], tan: TAN[r], cot: TAN[90 - r], sec: SEC[r], csc: SEC[90 - r] }[f];
  if (value === undefined) return null;
  const sign = { sin: s, csc: s, cos: c, sec: c, tan: s * c, cot: s * c }[f];
  return value !== '0' && sign < 0 ? `-${value}` : value;
}
export const SPECIAL = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330] as const;
/** Special angles strictly inside a quadrant. */
export const INSIDE = SPECIAL.filter((d) => d % 90 !== 0);
