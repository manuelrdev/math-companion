import katex from 'katex';
import 'katex/dist/katex.min.css';
import { memo, useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import type { VisualCueBus } from '../engine/cueBus';
import { expandCues } from '../theme/cueTex';

/** \cue{cueId}{termId}{tex}: coloured by meaning, and linked to the scene through the bus. */
const MACROS = { '\\cue': '\\htmlClass{cue cue-#1}{\\htmlData{term=#2}{#3}}' };

export function typeset(tex: string, block: boolean): string {
  return katex.renderToString(expandCues(tex), {
    displayMode: block, throwOnError: true, macros: { ...MACROS }, strict: false,
    trust: (c) => c.command === '\\htmlClass' || c.command === '\\htmlData',
  });
}

const none = () => () => undefined;

export const Formula = memo(function Formula({ tex, bus, block = false }: { tex: string; bus?: VisualCueBus; block?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const html = useMemo(() => ({ __html: typeset(tex, block) }), [tex, block]);
  const lit = useSyncExternalStore(bus?.subscribe ?? none, () => bus?.lit ?? null);

  useEffect(() => {
    const terms = [...ref.current!.querySelectorAll<HTMLElement>('[data-term]')];
    const any = lit !== null && terms.some((t) => lit.terms.has(t.dataset.term!));
    for (const t of terms) {
      t.classList.toggle('lit', any && lit.terms.has(t.dataset.term!));
      t.classList.toggle('dim', any && !lit.terms.has(t.dataset.term!));
    }
  }, [lit, html]);

  return (
    <span ref={ref} className={block ? 'formula block' : 'formula'} dangerouslySetInnerHTML={html}
      onPointerOver={bus && ((e) => bus.hoverTerm((e.target as Element).closest<HTMLElement>('[data-term]')?.dataset.term ?? null))}
      onPointerLeave={bus && (() => bus.hoverTerm(null))} />
  );
});
