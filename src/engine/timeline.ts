import type { Keyframe, ParamSpec } from '../types/curriculum';

export type Values = Record<string, number>;

const SPRING = 9;
const springShape = (u: number) => 1 - (1 + SPRING * u) * Math.exp(-SPRING * u);

/** Each easing maps 0→0 and 1→1. The spring is the exact critically damped curve, so it never overshoots. */
export const EASE: Record<Keyframe['ease'], (u: number) => number> = {
  linear: (u) => u,
  'cubic-in-out': (u) => (u < 0.5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2),
  spring: (u) => springShape(u) / springShape(1),
};

/** Parameter values as a pure function of time. */
export class Timeline {
  readonly duration: number;
  /** Parameters some keyframe changes. The rest belong to the student. */
  readonly driven: ReadonlySet<string>;
  private readonly states: Values[];

  constructor(readonly keyframes: readonly Keyframe[], params: readonly ParamSpec[]) {
    keyframes.forEach((k, i) => {
      if (i && k.at <= keyframes[i - 1]!.at) throw new RangeError(`Keyframe ${k.id} is not after the one before it`);
      for (const id of Object.keys(k.params)) if (!params.some((p) => p.id === id)) throw new RangeError(`Keyframe ${k.id} sets unknown parameter ${id}`);
    });
    this.duration = keyframes.at(-1)?.at ?? 0;
    this.driven = new Set(keyframes.flatMap((k) => Object.keys(k.params)));
    let state: Values = Object.fromEntries(params.map((p) => [p.id, p.initial]));
    this.states = keyframes.map((k) => (state = { ...state, ...(k.params as Values) }));
    if (!keyframes.length) this.states = [state];
  }

  /** Index of the last keyframe at or before `time`. */
  indexAt(time: number): number {
    let i = this.keyframes.length - 1;
    while (i > 0 && this.keyframes[i]!.at > time + 1e-9) i--;
    return Math.max(0, i);
  }

  at(time: number): Values {
    const i = this.indexAt(time);
    const [from, next] = [this.states[i]!, this.keyframes[i + 1]];
    if (!next) return { ...from };
    const start = this.keyframes[i]!.at;
    const u = EASE[next.ease](Math.min(1, Math.max(0, (time - start) / (next.at - start))));
    const to = this.states[i + 1]!;
    return Object.fromEntries(Object.entries(from).map(([id, v]) => [id, v + (to[id]! - v) * u]));
  }
}
