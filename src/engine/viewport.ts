import type { Vec2, ViewportSpec } from '../types/curriculum';

/** Maps world units to CSS pixels. Immutable; y points up in the world and down on screen. */
export class Viewport {
  constructor(
    readonly width: number,
    readonly height: number,
    readonly center: Vec2,
    /** Pixels per world unit. */
    readonly scale: Vec2,
  ) {}

  static fit(spec: ViewportSpec, width: number, height: number): Viewport {
    let sx = width / (spec.x[1] - spec.x[0]);
    let sy = height / (spec.y[1] - spec.y[0]);
    if (spec.equalAspect) sx = sy = Math.min(sx, sy);
    return new Viewport(width, height, [(spec.x[0] + spec.x[1]) / 2, (spec.y[0] + spec.y[1]) / 2], [sx, sy]);
  }

  toScreen([x, y]: Vec2): Vec2 {
    return [this.width / 2 + (x - this.center[0]) * this.scale[0], this.height / 2 - (y - this.center[1]) * this.scale[1]];
  }
  toWorld([px, py]: Vec2): Vec2 {
    return [this.center[0] + (px - this.width / 2) / this.scale[0], this.center[1] - (py - this.height / 2) / this.scale[1]];
  }
  get x(): Vec2 { return [this.toWorld([0, 0])[0], this.toWorld([this.width, 0])[0]]; }
  get y(): Vec2 { return [this.toWorld([0, this.height])[1], this.toWorld([0, 0])[1]]; }

  /** Zooms while keeping the world point under `at` fixed. */
  zoom(factor: number, at: Vec2 = [this.width / 2, this.height / 2]): Viewport {
    const [wx, wy] = this.toWorld(at);
    const k = 1 / factor;
    return new Viewport(this.width, this.height,
      [wx + (this.center[0] - wx) * k, wy + (this.center[1] - wy) * k], [this.scale[0] * factor, this.scale[1] * factor]);
  }
  pan(dx: number, dy: number): Viewport {
    return new Viewport(this.width, this.height, [this.center[0] - dx / this.scale[0], this.center[1] + dy / this.scale[1]], this.scale);
  }
  /** Same view in a canvas of another size. */
  resize(width: number, height: number, equalAspect: boolean): Viewport {
    const [kx, ky] = [width / this.width, height / this.height];
    const k = Math.min(kx, ky);
    return new Viewport(width, height, this.center, equalAspect ? [this.scale[0] * k, this.scale[1] * k] : [this.scale[0] * kx, this.scale[1] * ky]);
  }
  /** Part way to another view; scales blend geometrically so zooming looks even. */
  toward(to: Viewport, t: number): Viewport {
    const mix = (a: number, b: number) => a + (b - a) * t;
    const ratio = (a: number, b: number) => a * (b / a) ** t;
    return new Viewport(to.width, to.height, [mix(this.center[0], to.center[0]), mix(this.center[1], to.center[1])],
      [ratio(this.scale[0], to.scale[0]), ratio(this.scale[1], to.scale[1])]);
  }
}
