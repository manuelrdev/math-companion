import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore } from 'react';
import { LABEL_FONT, paint, prepareCanvas, readPalette, TICK_FONT } from '../engine/canvasRenderer';
import { SceneController, SPEEDS } from '../engine/controller';
import { groupOf, VisualCueBus } from '../engine/cueBus';
import { inkOf, placeLabels, type Box } from '../engine/labels';
import { clearLabels, plane } from '../engine/planes';
import { draw, hitTest } from '../engine/primitives';
import { formatNumber, piLabel } from '../engine/ticks';
import { markerOutline } from '../engine/markers';
import { Viewport } from '../engine/viewport';
import { CUES } from '../theme/cues';
import type { AnimationScene, HandleSpec, ParamSpec, SceneState, Vec2 } from '../types/curriculum';
import { Formula } from './Formula';

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const themeName = () => document.documentElement.dataset.theme ?? '';
function onTheme(fn: () => void) {
  const watch = new MutationObserver(fn);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => watch.disconnect();
}

let ruler: CanvasRenderingContext2D | null | undefined;
function textWidth(text: string, font: string): number {
  ruler ??= document.createElement('canvas').getContext('2d');
  if (!ruler) return text.length * 8;
  ruler.font = font;
  return ruler.measureText(text).width;
}

export function formatParam(spec: ParamSpec, value: number): string {
  switch (spec.format) {
    case 'integer': return formatNumber(value, 0);
    case 'degrees': return `${formatNumber((value * 180) / Math.PI, 1)}°`;
    case 'pi-multiple': {
      const label = piLabel(value);
      return label.includes('π') || label === '0' ? label : `${formatNumber(value / Math.PI, 2)}π`;
    }
    default: return formatNumber(value, Math.max(0, Math.min(4, Math.ceil(-Math.log10(spec.step) - 1e-9))));
  }
}

/** Controls that use Space or the arrow keys themselves. */
const ownsKeys = (t: EventTarget | null) => t instanceof Element && t.closest('input, textarea, select, button, a, [role="slider"], [role="tab"], [contenteditable]') !== null;

/** `guided` leaves the controls to the surrounding lesson: the scene only follows `state`. */
export function ScenePlayer({ scene, bus: outerBus, state, guided = false }: { scene: AnimationScene; bus?: VisualCueBus; state?: SceneState; guided?: boolean }) {
  const [ownBus] = useState(() => new VisualCueBus());
  const bus = outerBus ?? ownBus;
  const controller = useMemo(() => new SceneController(scene, reducedMotion()), [scene]);
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const lit = useSyncExternalStore(bus.subscribe, () => bus.lit);
  const theme = useSyncExternalStore(onTheme, themeName);
  const palette = useMemo(() => (void theme, readPalette()), [theme]);

  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState<Viewport | null>(null);
  const [viewGoal, setViewGoal] = useState<Viewport | null>(null);
  const [cursor, setCursor] = useState<Vec2 | null>(null);
  const slots = useRef(new Map<string, number>());
  const captionId = useId();

  useEffect(() => controller.subscribe(redraw), [controller]);
  useEffect(() => {
    if (!state) return;
    controller.show(state);
    bus.setStep(state.highlight);
  }, [controller, bus, state]);

  useEffect(() => {
    const watch = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = stage.current!;
      if (!w || !h) return;
      setViewGoal(null);
      setView((v) => (v ? v.resize(w, h, scene.viewport.equalAspect) : Viewport.fit(scene.viewport, w, h)));
    });
    watch.observe(stage.current!);
    return () => watch.disconnect();
  }, [scene]);

  // One frame loop, running only while something moves.
  const { busy } = controller;
  useEffect(() => {
    if (!busy && !viewGoal) return;
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      // A long pause, such as a hidden window, must not skip the animation ahead.
      const seconds = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      if (controller.busy) controller.tick(seconds);
      if (viewGoal) {
        setView((v) => {
          const next = v!.toward(viewGoal, 1 - Math.exp(-14 * seconds));
          if (Math.abs(next.scale[0] / viewGoal.scale[0] - 1) + Math.abs(next.center[0] - viewGoal.center[0]) * viewGoal.scale[0] / 100
            + Math.abs(next.center[1] - viewGoal.center[1]) * viewGoal.scale[1] / 100 > 0.002) return next;
          setViewGoal(null);
          return viewGoal;
        });
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [controller, busy, viewGoal]);

  useEffect(() => {
    if (guided) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || ownsKeys(e.target)) return;
      if (e.key === ' ') controller.toggle();
      else if (e.key === 'ArrowRight') controller.step(1);
      else if (e.key === 'ArrowLeft') controller.step(-1);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [controller, guided]);

  const zoomBy = useCallback((factor: number) => setViewGoal((goal) => (goal ?? view)?.zoom(factor) ?? null), [view]);

  // Pinch, or Ctrl/⌘ with the wheel, zooms. A plain wheel still scrolls the page.
  useEffect(() => {
    const el = stage.current!;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const box = el.getBoundingClientRect();
      setViewGoal(null);
      setView((v) => v && v.zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.01), [e.clientX - box.left, e.clientY - box.top]));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const params = controller.params();
  const paramKey = JSON.stringify(params);
  const picture = useMemo(() => {
    if (!view) return null;
    const p = JSON.parse(paramKey) as Record<string, number>;
    const drawings = scene.elements(p).filter((e) => (e.opacity ?? 1) > 0.01).map((e) => draw(e, view));
    const full = plane(scene.viewport, view, (t) => textWidth(t, TICK_FONT));
    const handles = scene.handles.map((h) => ({ spec: h, at: view.toScreen(h.position(p)) }));
    const around = (at: Vec2, r: number): Box => ({ x: at[0] - r, y: at[1] - r, w: 2 * r, h: 2 * r });
    const lines = drawings.flatMap((d) => d.shapes.flatMap((s) => (s.kind === 'line' ? [s.points] : [])));
    const axes = full.lines.filter((l) => l.weight === 'axis').map((l) => l.points);
    const { width, height } = view;
    const taken: Box[] = [
      ...handles.map((h) => around(h.at, 11)), ...drawings.flatMap((d) => d.shapes.flatMap((s) => (s.kind === 'dot' ? [around(s.at, 7)] : []))),
      { x: 0, y: height - 36, w: 130, h: 36 }, { x: width - 168, y: height - 42, w: 168, h: 42 }, // Cursor readout and view buttons.
    ];
    const curves = inkOf(lines, width, height);
    const grid = { ...full, labels: clearLabels(full.labels, taken, curves, width, height) };
    return { drawings, grid, handles, blocked: [...grid.labels, ...taken], ink: [...curves, ...inkOf(axes, width, height)] };
  }, [scene, view, paramKey]);

  // A term may have no counterpart in this scene; then nothing should dim.
  const shown = lit && picture?.drawings.some((d) => lit.elements.has(groupOf(d.id))) ? lit.elements : null;

  // Labels depend on where they were last frame, so they do not hop about.
  const labels = picture && view ? placeLabels(
    picture.drawings.flatMap((d) => (d.label ? [{ id: d.id, text: d.label.text, anchor: d.label.anchor, width: textWidth(d.label.text, LABEL_FONT), height: 18 }] : [])),
    picture.blocked, picture.ink, view.width, view.height, slots.current,
  ) : [];

  useLayoutEffect(() => {
    if (!picture || !view) return;
    slots.current = new Map(labels.map((l) => [l.id, l.slot]));
    const ctx = prepareCanvas(canvas.current!, view.width, view.height);
    if (ctx) paint(ctx, [view.width, view.height], picture.grid, picture.drawings, palette, shown);
  });

  const drag = useRef<{ handle: HandleSpec | null; last: Vec2 } | null>(null);
  const local = (e: React.PointerEvent): Vec2 => {
    const box = stage.current!.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };
  const grab = (e: React.PointerEvent, handle: HandleSpec | null) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    drag.current = { handle, last: local(e) };
    stage.current!.setPointerCapture(e.pointerId);
    if (!handle) setViewGoal(null);
  };
  const move = (e: React.PointerEvent) => {
    const at = local(e);
    setCursor(at);
    if (!view) return;
    const d = drag.current;
    if (d?.handle) controller.set(d.handle.onDrag(view.toWorld(at), controller.params()));
    else if (d) setView(view.pan(at[0] - d.last[0], at[1] - d.last[1]));
    else if (picture) bus.hoverElement(hitTest(at, picture.drawings));
    if (d) d.last = at;
  };
  const drop = () => { drag.current = null; };

  const drawingOf = new Map(picture?.drawings.map((d) => [d.id, d]));
  const world = cursor && view?.toWorld(cursor);
  const digits = view ? Math.max(0, Math.min(4, Math.ceil(Math.log10(view.scale[0])))) : 2;
  const { duration } = controller.timeline;

  return (
    <figure className="scene" aria-labelledby={captionId}>
      <div ref={stage} className="stage" data-panning={drag.current?.handle === null || undefined}
        onPointerDown={(e) => grab(e, null)} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}
        onPointerLeave={() => { setCursor(null); bus.hoverElement(null); }}>
        <canvas ref={canvas} role="img" aria-label={scene.description} />
        {view && picture && (
          <svg width={view.width} height={view.height}>
            {labels.map((l) => (
              <text key={l.id} x={l.x} y={l.y + 14} className={`scene-label${shown && !shown.has(groupOf(l.id)) ? ' dim' : ''}`}
                opacity={shown && !shown.has(groupOf(l.id)) ? undefined : drawingOf.get(l.id)?.opacity}
                fill={`var(--cue-${drawingOf.get(l.id)?.cue})`}>{l.text}</text>
            ))}
            {picture.handles.map(({ spec, at }) => (
              <Handle key={spec.id} spec={spec} at={at} view={view} controller={controller} onGrab={(e) => grab(e, spec)} />
            ))}
          </svg>
        )}
        {world && <output className="cursor-readout">({formatNumber(world[0], digits)}, {formatNumber(world[1], digits)})</output>}
        <div className="view-buttons" onPointerDown={(e) => e.stopPropagation()}>
          <button aria-label="Zoom in" onClick={() => zoomBy(1.5)}>+</button>
          <button aria-label="Zoom out" onClick={() => zoomBy(1 / 1.5)}>−</button>
          <button onClick={() => view && setViewGoal(Viewport.fit(scene.viewport, view.width, view.height))}>Reset view</button>
        </div>
      </div>

      <figcaption id={captionId} className={guided ? 'sr-only' : undefined}><strong>{scene.title}.</strong> {!guided && controller.caption}</figcaption>

      {!guided && duration > 0 && (
        <div className="transport">
          <button aria-label="Previous step" title="Left arrow" disabled={controller.time <= 0} onClick={() => controller.step(-1)}>←</button>
          <button className="play" title="Space" onClick={() => controller.toggle()}>{controller.playing ? 'Pause' : 'Play'}</button>
          <button aria-label="Next step" title="Right arrow" disabled={controller.time >= duration} onClick={() => controller.step(1)}>→</button>
          <div className="scrubber">
            <input type="range" aria-label="Timeline" min={0} max={duration} step={0.01} value={controller.time}
              aria-valuetext={`${controller.time.toFixed(1)} of ${duration} seconds. ${controller.caption}`}
              onChange={(e) => controller.seek(Number(e.target.value))} />
            <div className="marks" aria-hidden="true">
              {scene.keyframes.map((k) => <i key={k.id} style={{ left: `${(k.at / duration) * 100}%` }} />)}
            </div>
          </div>
          <label className="speed">Speed
            <select value={controller.speed} onChange={(e) => { controller.speed = Number(e.target.value); redraw(); }}>
              {SPEEDS.map((s) => <option key={s} value={s}>{s}×</option>)}
            </select>
          </label>
        </div>
      )}

      <div className="controls">
        {!guided && scene.params.filter((p) => !p.hidden).map((p) => (
          <div key={p.id} className="param">
            <label htmlFor={`${captionId}-${p.id}`}><span className={`cue-${p.cue}`}><Formula tex={p.labelTex} /></span></label>
            <input id={`${captionId}-${p.id}`} type="range" min={p.min} max={p.max} step={p.step} value={params[p.id]}
              aria-valuetext={formatParam(p, params[p.id]!)} style={{ accentColor: `var(--cue-${p.cue})` }}
              onChange={(e) => controller.set({ [p.id]: Number(e.target.value) })} />
            <output>{formatParam(p, params[p.id]!)}</output>
            <button disabled={!controller.isOwn(p.id)} aria-label={`Reset ${p.id}`} onClick={() => controller.reset(p.id)}>Reset</button>
          </div>
        ))}
      </div>
      {scene.readouts && (
        <dl className="readouts">
          {scene.readouts.map((r) => (
            <div key={r.labelTex}>
              <dt className={`cue-${r.cue}`}><Formula tex={r.labelTex} /></dt>
              <dd>{formatNumber(r.value(params), 4)}</dd>
            </div>
          ))}
        </dl>
      )}
    </figure>
  );
}

function Handle({ spec, at, view, controller, onGrab }: {
  spec: HandleSpec; at: Vec2; view: Viewport; controller: SceneController; onGrab: (e: React.PointerEvent) => void;
}) {
  if (!at.every(Number.isFinite)) return null;
  const [x, y] = view.toWorld(at);
  const outline = markerOutline(CUES[spec.cue].marker, 7);
  const nudge = (e: React.KeyboardEvent) => {
    const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!by) return;
    e.preventDefault();
    e.stopPropagation();
    const reach = e.shiftKey ? 1 : 8;
    controller.set(spec.onDrag(view.toWorld([at[0] + by[0]! * reach, at[1] + by[1]! * reach]), controller.params()));
  };
  return (
    <g className="handle" transform={`translate(${at[0]} ${at[1]})`} role="slider" tabIndex={0} aria-label={spec.label}
      aria-valuenow={Number(x.toFixed(3))} aria-valuetext={`x ${formatNumber(x, 2)}, y ${formatNumber(y, 2)}`}
      style={{ color: `var(--cue-${spec.cue})` }} onPointerDown={onGrab} onKeyDown={nudge}>
      <circle r={20} className="handle-reach" />
      <circle r={12} className="handle-halo" />
      {outline ? <polygon points={outline.map((p) => p.join()).join(' ')} className="handle-dot" /> : <circle r={7} className="handle-dot" />}
    </g>
  );
}
