import type { AnimationScene, ParamSpec, SceneState } from '../types/curriculum';
import { Timeline, type Values } from './timeline';

export const SPEEDS = [0.5, 1, 1.5, 2] as const;

const SETTLE = 12;
const SETTLED_AFTER = 1;
/** Remaining share of an offset, critically damped. */
const decay = (age: number) => (age >= SETTLED_AFTER ? 0 : (1 + SETTLE * age) * Math.exp(-SETTLE * age));

/**
 * Playback and direct manipulation of one scene, without any UI.
 *
 * A parameter shows its timeline value unless the student has set it. When
 * control passes between the two, the difference fades out, so nothing jumps.
 */
export class SceneController {
  readonly timeline: Timeline;
  time = 0;
  speed = 1;
  playing = false;
  private goal = 0;
  private readonly specs: ReadonlyMap<string, ParamSpec>;
  private readonly own = new Map<string, number>();
  private readonly offsets = new Map<string, { by: number; age: number }>();
  private readonly listeners = new Set<() => void>();

  constructor(readonly scene: AnimationScene, readonly reducedMotion = false) {
    this.timeline = new Timeline(scene.keyframes, scene.params);
    this.specs = new Map(scene.params.map((p) => [p.id, p]));
    if (reducedMotion) this.time = this.timeline.duration;
  }

  /** True while something is moving and frames are needed. */
  get busy() { return this.playing || this.offsets.size > 0; }
  /** Describes the picture now: between keyframes, the step being approached. */
  get caption(): string {
    if ([...this.own.keys()].some((id) => this.timeline.driven.has(id))) return 'You changed the values. Press Play to return to the animation.';
    const { keyframes } = this.scene;
    const i = this.timeline.indexAt(this.time);
    return (this.time > (keyframes[i]?.at ?? 0) + 1e-6 ? keyframes[i + 1] ?? keyframes[i] : keyframes[i])?.caption ?? '';
  }
  isOwn(id: string) { return this.own.has(id); }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  }
  private changed() { this.listeners.forEach((fn) => fn()); }

  params(): Values {
    const out = this.targets();
    for (const [id, { by, age }] of this.offsets) out[id]! += by * decay(age);
    for (const [id, spec] of this.specs) if (spec.format === 'integer') out[id] = Math.round(out[id]!);
    return out;
  }
  private targets(): Values {
    const out = this.timeline.at(this.time);
    for (const [id, v] of this.own) out[id] = v;
    return out;
  }

  /** Applies a change that would jump, and lets the jump fade out instead. */
  private smoothly(change: () => void) {
    const before = this.targets();
    for (const [id, { by, age }] of this.offsets) before[id]! += by * decay(age);
    change();
    this.offsets.clear();
    if (this.reducedMotion) return;
    const after = this.targets();
    for (const [id, v] of Object.entries(before)) if (Math.abs(v - after[id]!) > 1e-9) this.offsets.set(id, { by: v - after[id]!, age: 0 });
  }
  private release() { for (const id of this.timeline.driven) this.own.delete(id); }

  tick(seconds: number) {
    if (this.playing) {
      const step = seconds * this.speed;
      const left = this.goal - this.time;
      this.time = Math.abs(left) <= step ? this.goal : this.time + Math.sign(left) * step;
      if (this.time === this.goal) this.playing = false;
    }
    for (const [id, offset] of this.offsets) {
      offset.age += seconds;
      if (offset.age >= SETTLED_AFTER) this.offsets.delete(id);
    }
    this.changed();
  }

  private run(goal: number) {
    this.smoothly(() => {
      this.release();
      if (this.reducedMotion) this.time = goal;
    });
    this.goal = goal;
    this.playing = !this.reducedMotion && this.time !== goal;
    this.changed();
  }

  play() {
    if (this.reducedMotion) { this.step(this.time >= this.timeline.duration ? -Infinity : 1); return; }
    if (this.time >= this.timeline.duration) this.smoothly(() => { this.release(); this.time = 0; });
    this.run(this.timeline.duration);
  }
  pause() {
    this.playing = false;
    this.changed();
  }
  toggle() { if (this.playing) this.pause(); else this.play(); }

  /** Moves to the next or previous keyframe, playing the motion between. */
  step(direction: number) {
    const times = this.scene.keyframes.map((k) => k.at);
    const from = this.playing ? this.goal : this.time;
    const next = direction === -Infinity ? 0
      : direction > 0 ? times.find((t) => t > from + 1e-6) ?? this.timeline.duration
      : times.findLast((t) => t < from - 1e-6) ?? 0;
    this.run(next);
  }

  /** Follows the scrubber exactly. */
  seek(time: number) {
    this.playing = false;
    this.release();
    this.offsets.clear();
    this.time = Math.min(this.timeline.duration, Math.max(0, time));
    this.changed();
  }

  private clamp(id: string, value: number): number | null {
    const spec = this.specs.get(id);
    if (!spec || !Number.isFinite(value)) return null;
    const v = Math.min(spec.max, Math.max(spec.min, value));
    return spec.format === 'integer' ? Math.round(v) : v;
  }

  /** Follows the slider or drag handle exactly. */
  set(values: Partial<Values>) {
    // Pausing first keeps every other parameter where it is on screen.
    this.playing = false;
    for (const [id, raw] of Object.entries(values)) {
      const v = this.clamp(id, raw!);
      if (v === null) continue;
      this.own.set(id, v);
      this.offsets.delete(id);
    }
    this.changed();
  }

  /** Glides to a lesson step's state. */
  show(state: Pick<SceneState, 'params'>) {
    this.playing = false;
    this.smoothly(() => {
      for (const [id, raw] of Object.entries(state.params ?? {})) {
        const v = this.clamp(id, raw!);
        if (v !== null) this.own.set(id, v);
      }
    });
    this.changed();
  }

  /** Returns one parameter, or all of them, to the timeline. */
  reset(id?: string) {
    this.smoothly(() => { if (id) this.own.delete(id); else this.own.clear(); });
    this.changed();
  }
}
