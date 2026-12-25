/** Links one formula term to scene elements. Equal names are linked without this. */
export interface CueLink { termId: string; elementIds: string[] }

/** "run.2" belongs to the group "run", which lights up as one. */
export const groupOf = (elementId: string) => elementId.split('.')[0]!;

/** Which formula terms and which scene elements are lit. `null` means nothing is singled out. */
export interface Lit { terms: ReadonlySet<string>; elements: ReadonlySet<string> }

/**
 * Connects formula terms to the geometry they describe, in both directions.
 * Hovering wins over the highlight set by the current step.
 */
export class VisualCueBus {
  private links: readonly CueLink[];
  private hover: Lit | null = null;
  private stepped: Lit | null = null;
  private readonly listeners = new Set<() => void>();

  constructor(links: readonly CueLink[] = []) { this.links = links; }

  /** The same object until something changes, so it suits useSyncExternalStore. */
  get lit(): Lit | null { return this.hover ?? this.stepped; }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  };

  hoverTerm(termId: string | null) { this.setHover(termId === null ? null : this.from([termId], [])); }
  hoverElement(elementId: string | null) { this.setHover(elementId === null ? null : this.from([], [groupOf(elementId)])); }
  /** Ids may be terms or elements; both sides light up. */
  setStep(ids: readonly string[] | undefined) {
    this.stepped = ids?.length ? this.from(ids, ids) : null;
    this.emit();
  }

  private from(termIds: readonly string[], elementIds: readonly string[]): Lit {
    const terms = new Set([...termIds, ...elementIds]);
    const elements = new Set([...elementIds, ...termIds]);
    for (const link of this.links) {
      if (termIds.includes(link.termId)) link.elementIds.forEach((e) => elements.add(e));
      if (link.elementIds.some((e) => elementIds.includes(e))) terms.add(link.termId);
    }
    return { terms, elements };
  }
  private setHover(next: Lit | null) {
    const key = (l: Lit | null) => l && [...l.terms, '|', ...l.elements].join();
    if (key(next) === key(this.hover)) return;
    this.hover = next;
    this.emit();
  }
  private emit() { this.listeners.forEach((fn) => fn()); }
}
