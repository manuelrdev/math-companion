import type { Vec2 } from '../types/curriculum';

export interface Tick { value: number; label: string }

const MINUS = '−';

/** Smallest of 1, 2, 5 × 10ⁿ that is at least `min`. */
export function niceStep(min: number): number {
  const power = 10 ** Math.floor(Math.log10(min));
  return [1, 2, 5, 10].map((m) => m * power).find((s) => s >= min * (1 - 1e-9))!;
}

const PI_STEPS = [1 / 12, 1 / 6, 1 / 4, 1 / 2, 1, 2];

export function piLabel(value: number): string {
  for (const d of [1, 2, 3, 4, 6, 12]) {
    const n = Math.round((value / Math.PI) * d);
    if (Math.abs((value / Math.PI) * d - n) > 1e-6) continue;
    if (n === 0) return '0';
    const size = Math.abs(n) === 1 ? 'π' : `${Math.abs(n)}π`;
    return `${n < 0 ? MINUS : ''}${size}${d === 1 ? '' : `/${d}`}`;
  }
  return formatNumber(value);
}

/** Up to `digits` decimals, no trailing zeros, a real minus sign, never "−0". */
export function formatNumber(value: number, digits = 3): string {
  if (Number.isNaN(value)) return 'undefined';
  if (!Number.isFinite(value)) return value > 0 ? '∞' : `${MINUS}∞`;
  if (value !== 0 && (Math.abs(value) >= 1e6 || Math.abs(value) < 10 ** -digits / 2)) return value.toExponential(2).replaceAll('-', MINUS).replace('e+', 'e');
  const fixed = value.toFixed(digits);
  const text = fixed.includes('.') ? fixed.replace(/\.?0+$/, '') : fixed;
  return text.replace('-', MINUS);
}

/** Tick marks across a range, at least `minGap` pixels apart. */
export function ticks([lo, hi]: Vec2, scale: number, kind: 'decimal' | 'pi', minGap = 64): Tick[] {
  const need = minGap / scale;
  const piStep = kind === 'pi' ? PI_STEPS.find((s) => s * Math.PI >= need) : undefined;
  const isPi = kind === 'pi' && need >= (PI_STEPS[0]! * Math.PI) / 4;
  const step = isPi ? (piStep ?? niceStep(need / Math.PI)) * Math.PI : niceStep(need);
  const digits = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
  const out: Tick[] = [];
  for (let i = Math.ceil(lo / step - 1e-9); i * step <= hi + step * 1e-9; i++) {
    const value = i * step;
    out.push({ value, label: isPi ? piLabel(value) : formatNumber(value, digits) });
  }
  return out;
}

/** How many minor divisions look natural between decimal ticks: 1 and 5 split in 5, 2 in 4. */
export const minorDivisions = (step: number) => (Math.round(step / 10 ** Math.floor(Math.log10(step) + 1e-9)) === 2 ? 4 : 5);
