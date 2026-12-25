import { describe, expect, it, vi } from 'vitest';
import { paint, type Palette } from './canvasRenderer';
import { CUES, type CueId } from '../theme/cues';
import { areaScene, circleScene, roseScene, secantScene } from '../studio/scenes';
import type { AnimationScene, SceneElement, Vec2, ViewportSpec } from '../types/curriculum';
import { SceneController } from './controller';
import { VisualCueBus } from './cueBus';
import { inkOf, placeLabels } from './labels';
import { markerOutline } from './markers';
import { clearLabels, plane } from './planes';
import { draw, hitTest, morph, riemannSum } from './primitives';
import { sampleFunction } from './sample';
import { formatNumber, niceStep, piLabel, ticks } from './ticks';
import { EASE, Timeline } from './timeline';
import { Viewport } from './viewport';

const spec: ViewportSpec = { plane: 'cartesian', x: [-5, 5], y: [-5, 5], xTicks: 'decimal', equalAspect: false };
const vp = Viewport.fit(spec, 800, 600);

describe('viewport', () => {
  it('maps back and forth and keeps the zoom point still', () => {
    expect(vp.toScreen([0, 0])).toEqual([400, 300]);
    expect(vp.toScreen([5, 5])).toEqual([800, 0]);
    const z = vp.zoom(3, [100, 50]).pan(40, -20);
    const p = z.toWorld(z.toScreen([1.3, -2.2]));
    expect(p[0]).toBeCloseTo(1.3, 12);
    expect(p[1]).toBeCloseTo(-2.2, 12);
    const [a, b] = [vp.toWorld([100, 50]), vp.zoom(3, [100, 50]).toWorld([100, 50])];
    expect(a[0]).toBeCloseTo(b[0], 12);
    expect(a[1]).toBeCloseTo(b[1], 12);
  });
  it('keeps circles round when asked, at any size', () => {
    const v = Viewport.fit({ ...spec, equalAspect: true }, 900, 300);
    expect(v.scale[0]).toBe(v.scale[1]);
    const r = v.resize(200, 700, true);
    expect(r.scale[0]).toBe(r.scale[1]);
  });
});

describe('ticks', () => {
  it('chooses round steps and clean labels', () => {
    expect([0.013, 0.2, 3, 70].map(niceStep)).toEqual([0.02, 0.2, 5, 100]);
    expect(ticks([-1, 1], 200, 'decimal').map((t) => t.label)).toEqual(['−1', '−0.5', '0', '0.5', '1']);
    expect(ticks([0, 2 * Math.PI], 60, 'pi').map((t) => t.label)).toEqual(['0', 'π/2', 'π', '3π/2', '2π']);
    expect([-Math.PI / 6, (5 * Math.PI) / 4, -Math.PI].map(piLabel)).toEqual(['−π/6', '5π/4', '−π']);
    expect([0.1 + 0.2, -0, -0.0001, 100, 1e7, NaN, -Infinity].map((v) => formatNumber(v))).toEqual(['0.3', '0', '−1.00e−4', '100', '1.00e7', 'undefined', '−∞']);
  });
  it.each([0.001, 0.07, 1, 40, 9000])('never crowds or overlaps grid numbers at zoom %s', (k) => {
    for (const kind of ['cartesian', 'polar'] as const) for (const xTicks of ['decimal', 'pi'] as const) {
      const { labels, lines } = plane({ plane: kind, xTicks }, vp.zoom(k), (t) => t.length * 7);
      expect(lines.length).toBeLessThan(400);
      labels.forEach((a, i) => labels.slice(i + 1).forEach((b) => {
        expect(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y, `${a.text} and ${b.text}`).toBe(true);
      }));
    }
  });
});

describe('curve sampling', () => {
  const near = (lines: Vec2[][], f: (x: number) => number) => {
    for (const p of lines.flat()) {
      const [x] = vp.toWorld(p);
      if (p[1] > 0 && p[1] < 600) expect(Math.abs(vp.toScreen([x, f(x)])[1] - p[1])).toBeLessThan(0.01);
    }
  };
  it('draws smooth curves as one accurate line', () => {
    for (const f of [Math.sin, (x: number) => x ** 3 - 3 * x, (x: number) => Math.sin(20 * x), (x: number) => 1000 * x, (x: number) => Math.tanh(200 * x)]) {
      const lines = sampleFunction(f, vp);
      expect(lines).toHaveLength(1);
      near(lines, f);
      const line = lines[0]!;
      for (let i = 1; i < line.length; i++) {
        const [x0, x1] = [vp.toWorld(line[i - 1]!)[0], vp.toWorld(line[i]!)[0]];
        const mid: Vec2 = vp.toScreen([(x0 + x1) / 2, f((x0 + x1) / 2)]);
        const chord = (line[i - 1]![1] + line[i]![1]) / 2;
        if (line[i]![1] > 0 && line[i]![1] < 600 && line[i - 1]![1] > 0 && line[i - 1]![1] < 600) expect(Math.abs(mid[1] - chord)).toBeLessThan(1);
      }
    }
  });
  it('never joins across poles or jumps', () => {
    expect(sampleFunction((x) => 1 / x, vp)).toHaveLength(2);
    expect(sampleFunction((x) => 1 / x ** 2, vp).length).toBeGreaterThanOrEqual(1);
    expect(sampleFunction(Math.tan, vp)).toHaveLength(5); // Poles at ±π/2 and ±3π/2.
    expect(sampleFunction((x) => (x < 1.2345 ? 1 : 3), vp)).toHaveLength(2);
    expect(sampleFunction(Math.floor, vp).length).toBeGreaterThanOrEqual(10);
    expect(sampleFunction((x) => (x < 1 ? x : x + 0.01), vp, undefined, [1])).toHaveLength(2);
  });
  it('ends exactly where the function stops', () => {
    const [line] = sampleFunction((x) => (x < 0 ? NaN : Math.sqrt(x)), vp);
    expect(line![0]![0]).toBeCloseTo(400, 3);
    expect(line![0]![1]).toBeCloseTo(300, 1);
    const [arch] = sampleFunction((x) => Math.sqrt(4 - x * x), vp);
    expect(vp.toWorld(arch![0]!)[0]).toBeCloseTo(-2, 5);
    expect(vp.toWorld(arch!.at(-1)!)[0]).toBeCloseTo(2, 5);
    expect(sampleFunction(() => NaN, vp)).toEqual([]);
    expect(vp.toWorld(sampleFunction(Math.sin, vp, [-1, 2])[0]!.at(-1)!)[0]).toBeCloseTo(2, 9);
  });
});

const keys = [
  { id: 'a', at: 0, params: {}, ease: 'linear' as const, caption: '' },
  { id: 'b', at: 2, params: { p: 10 }, ease: 'cubic-in-out' as const, caption: '' },
  { id: 'c', at: 4, params: { p: 4 }, ease: 'spring' as const, caption: '' },
];
const params = [
  { id: 'p', labelTex: 'p', min: 0, max: 20, step: 0.1, initial: 0, cue: 'input' as const },
  { id: 'q', labelTex: 'q', min: 0, max: 5, step: 1, initial: 1, cue: 'input' as const, format: 'integer' as const },
];
const scene: AnimationScene = { id: 's', title: '', description: '', viewport: spec, params, handles: [], keyframes: keys, elements: () => [] };

describe('timeline', () => {
  it('is exact at keyframes and monotone between them', () => {
    const t = new Timeline(keys, params);
    expect([0, 1, 2, 4, 9].map((s) => Math.round(t.at(s).p! * 1e9) / 1e9)).toEqual([0, 5, 10, 4, 4]);
    for (const ease of Object.values(EASE)) {
      expect(ease(0)).toBeCloseTo(0, 12);
      expect(ease(1)).toBeCloseTo(1, 12);
      for (let u = 0; u < 1; u += 0.05) expect(ease(u + 0.05)).toBeGreaterThanOrEqual(ease(u));
    }
  });
  it('rejects keyframes that cannot work', () => {
    expect(() => new Timeline([keys[1]!, keys[0]!], params)).toThrow(/not after/);
    expect(() => new Timeline([{ ...keys[0]!, params: { z: 1 } }], params)).toThrow(/unknown parameter/);
  });
});

describe('scene controller', () => {
  const settle = (c: SceneController, seconds = 6) => { for (let i = 0; i < seconds * 60; i++) c.tick(1 / 60); };

  it('plays at each speed and lands exactly at the end', () => {
    const c = new SceneController(scene);
    c.speed = 2;
    c.play();
    c.tick(0.5);
    expect(c.params().p).toBeCloseTo(5, 9);
    settle(c);
    expect([c.time, c.playing, c.busy, c.params().p]).toEqual([4, false, false, 4]);
  });
  it('gives the same picture for the same time, however it got there', () => {
    const [a, b] = [new SceneController(scene), new SceneController(scene)];
    a.play();
    for (let i = 0; i < 100; i++) a.tick(0.013);
    b.seek(a.time);
    expect(a.params()).toEqual(b.params());
  });
  it('steps between keyframes in both directions', () => {
    const c = new SceneController(scene);
    c.step(1); settle(c);
    expect(c.time).toBe(2);
    c.step(1); c.tick(0.1); c.step(-1); settle(c);
    expect(c.time).toBe(2);
    c.step(-1); settle(c);
    expect(c.time).toBe(0);
  });
  it('never jumps when control passes between student and timeline', () => {
    const c = new SceneController(scene);
    c.seek(1);
    c.set({ p: 19, q: 99 });
    expect(c.params()).toEqual({ p: 19, q: 5 });
    let last = 19;
    const check = () => { const { p } = c.params(); expect(Math.abs(p! - last)).toBeLessThan(2.2); last = p!; };
    c.play(); check();
    for (let i = 0; i < 300; i++) { c.tick(1 / 60); check(); }
    expect(c.params()).toEqual({ p: 4, q: 5 }); // q is not on the timeline, so it stays as set
    c.play(); check(); // replays from the start
    c.show({ params: { p: 15 } }); check(); settle(c); last = c.params().p!;
    expect(last).toBe(15);
    c.reset('p'); check();
    expect(c.isOwn('p')).toBe(false);
  });
  it('captions the step being shown or approached', () => {
    const c = new SceneController({ ...scene, keyframes: keys.map((k) => ({ ...k, caption: k.id })) });
    expect([0, 1, 2, 3, 4].map((t) => { c.seek(t); return c.caption; })).toEqual(['a', 'b', 'b', 'c', 'c']);
    c.set({ q: 2 });
    expect(c.caption).toBe('c');
    c.set({ p: 2 });
    expect(c.caption).toMatch(/You changed/);
    c.reset('p');
    expect(c.caption).toBe('c');
  });
  it('respects reduced motion', () => {
    const c = new SceneController(scene, true);
    expect(c.time).toBe(4);
    c.play();
    expect([c.time, c.busy]).toEqual([0, false]);
    c.play();
    expect([c.time, c.busy, c.params().p]).toEqual([2, false, 10]);
  });
});

it('links terms and elements both ways, with hover over step', () => {
  const bus = new VisualCueBus([{ termId: 'x', elementIds: ['pt', 'run'] }, { termId: 'y', elementIds: ['pt'] }]);
  const heard = vi.fn();
  bus.subscribe(heard);
  bus.hoverTerm('x');
  expect([...bus.lit!.elements]).toEqual(['x', 'pt', 'run']);
  bus.hoverElement('pt.1');
  expect([...bus.lit!.terms]).toEqual(['pt', 'x', 'y']);
  bus.hoverElement('pt');
  expect(heard).toHaveBeenCalledTimes(2);
  bus.setStep(['y']);
  expect([...bus.lit!.terms]).toEqual(['pt', 'x', 'y']);
  bus.hoverElement(null);
  expect([[...bus.lit!.terms], [...bus.lit!.elements]]).toEqual([['y'], ['y', 'pt']]);
  bus.setStep(undefined);
  expect(bus.lit).toBeNull();
});

describe('primitives', () => {
  it('sums strips by every rule', () => {
    const f = (x: number) => x * x;
    expect(['left', 'right', 'midpoint', 'trapezoid'].map((r) => riemannSum(f, [0, 2], 2, r as 'left'))).toEqual([1, 5, 2.5, 3]);
    expect(riemannSum(f, [0, 2], 200, 'midpoint')).toBeCloseTo(8 / 3, 3);
  });
  it('morphs between shapes with different corner counts', () => {
    const square: Vec2[] = [[0, 0], [2, 0], [2, 2], [0, 2]];
    const triangle: Vec2[] = [[0, 0], [4, 0], [0, 3]];
    expect(morph(square, triangle, 0)).toEqual(square);
    expect(morph(square, triangle, 1)).toEqual(triangle);
    const area = (p: Vec2[]) => Math.abs(p.reduce((s, a, i) => s + a[0] * p[(i + 1) % p.length]![1] - p[(i + 1) % p.length]![0] * a[1], 0)) / 2;
    expect(area(morph(square, triangle, 1e-6))).toBeCloseTo(4, 3);
    expect(area(morph(square, triangle, 1 - 1e-6))).toBeCloseTo(6, 3);
  });
  it('draws every kind of element, and survives undefined values', () => {
    const base = { id: 'e', cue: 'area' as const, label: 'L' };
    const all = (v: number): SceneElement[] => [
      { ...base, type: 'function', f: (x) => x * v }, { ...base, type: 'parametric', at: (t) => [t * v, t], t: [0, 1] }, { ...base, type: 'point', at: [v, 1], style: 'open' },
      { ...base, type: 'segment', from: [0, 0], to: [v, 1] }, { ...base, type: 'line', from: [0, 0], to: [v, 1] }, { ...base, type: 'vector', from: [0, 0], to: [v, 1] },
      { ...base, type: 'polygon', points: [[0, 0], [v, 0], [1, 2]], filled: true }, { ...base, type: 'area', upper: (x) => x * v, lower: () => 0, x: [0, 2] },
      { ...base, type: 'riemann', f: (x) => x * v, x: [0, 2], n: 4, rule: 'left' }, { ...base, type: 'asymptote', axis: 'x', at: v },
    ];
    for (const e of all(1)) { const d = draw(e, vp); expect(d.shapes.length, e.type).toBeGreaterThan(0); expect(d.label, e.type).toBeDefined(); }
    for (const e of all(NaN)) expect(draw(e, vp), e.type).toMatchObject({ shapes: [] });
    for (const e of [{ ...base, type: 'band', axis: 'y', range: [1, 2] }, { ...base, type: 'arc', center: [0, 0], radius: 1, angle: [0, 2] }] as SceneElement[]) expect(draw(e, vp).shapes.length).toBeGreaterThan(0);
  });
  it('finds what is under the pointer, preferring points to lines to areas', () => {
    const ds = [
      draw({ id: 'fill', cue: 'area', type: 'polygon', points: [[-2, -2], [2, -2], [2, 2], [-2, 2]], filled: true }, vp),
      draw({ id: 'line', cue: 'slope', type: 'line', from: [0, 0], to: [1, 0] }, vp),
      draw({ id: 'dot', cue: 'input', type: 'point', at: [1, 0], style: 'closed' }, vp),
    ];
    expect(hitTest(vp.toScreen([1, 0]), ds)).toBe('dot');
    expect(hitTest(vp.toScreen([-1, 0.05]), ds)).toBe('line');
    expect(hitTest(vp.toScreen([-1, 1]), ds)).toBe('fill');
    expect(hitTest(vp.toScreen([4, 4]), ds)).toBeNull();
  });
});

describe('studio scenes', () => {
  const functions = { parabola: (x: number) => x * x / 2 - x, sine: (x: number) => 2 * Math.sin(x), pole: (x: number) => (x === 0 ? NaN : 1 / x), log: (x: number) => (x > 0 ? Math.log(x) : NaN), never: () => NaN };
  const items = [circleScene, roseScene, ...Object.values(functions).flatMap((f) => [secantScene(f), areaScene(f)])];

  it('keeps labels apart at every moment and size', () => {
    for (const { scene: s } of items) for (const [w, h] of [[720, 440], [380, 300]] as const) {
      const c = new SceneController(s);
      const v = Viewport.fit(s.viewport, w, h);
      for (let t = 0; t <= c.timeline.duration; t += 0.25) {
        c.seek(t);
        const ds = s.elements(c.params()).map((e) => draw(e, v));
        const lines = ds.flatMap((d) => d.shapes.flatMap((x) => (x.kind === 'line' ? [x.points] : [])));
        const all = plane(s.viewport, v, (x) => x.length * 7).labels;
        const grid = clearLabels(all, [], inkOf(lines, w, h), w, h);
        expect(grid.length, `${s.id} at ${t} keeps most axis numbers`).toBeGreaterThanOrEqual(all.length * 0.6);
        for (const [x, y] of inkOf(lines, w, h)) expect(grid.some((l) => x > l.x && x < l.x + l.w && y > l.y && y < l.y + l.h)).toBe(false);
        const placed = placeLabels(ds.flatMap((d) => (d.label ? [{ id: d.id, text: d.label.text, anchor: d.label.anchor, width: d.label.text.length * 8, height: 18 }] : [])),
          grid, inkOf(lines, w, h), w, h);
        [...placed].forEach((a, i) => [...placed.slice(i + 1), ...grid].forEach((b) => {
          expect(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y, `${s.id} at ${t}: ${a.text} over ${b.text}`).toBe(true);
        }));
      }
    }
  });
  it('links only terms and elements that exist', () => {
    for (const { scene: s, tex, links } of items) {
      const c = new SceneController(s);
      const ids = new Set(s.elements(c.params()).map((e) => e.id));
      for (const l of links) {
        expect(tex).toContain(`}{${l.termId}}`);
        for (const e of l.elementIds) expect(ids, s.id).toContain(e);
      }
    }
  });
});

describe('cues without color', () => {
  const cues = Object.keys(CUES) as CueId[];
  it('gives every meaning its own point shape', () => {
    const shapes = cues.filter((c) => c !== 'neutral').map((c) => JSON.stringify(markerOutline(CUES[c].marker, 5)));
    expect(new Set(shapes).size).toBe(5);
  });
  it('draws lines in the pattern of their cue, and helper lines in one pattern of their own', () => {
    const dashOf = (cue: CueId, dashed: boolean) => {
      const s = draw({ id: 'l', cue, type: 'segment', from: [0, 0], to: [1, 1], dashed }, vp).shapes[0]!;
      return s.kind === 'line' ? s.dash ?? [] : null;
    };
    for (const c of cues) expect(dashOf(c, false)).toEqual(CUES[c].dash);
    expect(new Set(cues.map((c) => String(dashOf(c, true)))).size).toBe(1);
    expect(cues.map((c) => String(CUES[c].dash))).not.toContain(String(dashOf('input', true)));
    const short = draw({ id: 'l', cue: 'slope', type: 'segment', from: [0, 0], to: [0.3, 0] }, vp).shapes[0];
    expect(short, 'a mark in a slope field').not.toHaveProperty('dash');
  });
  it('paints closed points as markers and open points as circles', () => {
    const count = (cue: CueId, style: 'open' | 'closed') => {
      const calls = { arc: 0, lineTo: 0 };
      const state: Record<string, unknown> = {};
      const ctx = new Proxy(state, {
        get: (t, k: string) => (k in t ? t[k] : () => { if (k === 'arc' || k === 'lineTo') calls[k]++; }),
        set: (t, k: string, v) => { t[k] = v; return true; },
      }) as unknown as CanvasRenderingContext2D;
      const palette = { cues: {} } as Palette;
      paint(ctx, [800, 600], { lines: [], labels: [] }, [draw({ id: 'p', cue, type: 'point', at: [1, 1], style }, vp)], palette, null);
      return calls;
    };
    expect(count('output', 'closed')).toEqual({ arc: 0, lineTo: 3 });
    expect(count('slope', 'closed')).toEqual({ arc: 0, lineTo: 2 });
    expect(count('input', 'closed').arc).toBe(1);
    for (const c of cues) expect(count(c, 'open')).toEqual({ arc: 1, lineTo: 0 });
  });
});
