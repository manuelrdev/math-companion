import { useEffect, useRef, useState } from 'react';
import { getDocument, GlobalWorkerOptions, PDFDataRangeTransport, RenderingCancelledException, type PDFDocumentProxy } from 'pdfjs-dist/legacy/build/pdf.mjs';
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.mjs?url';
import { findBook } from '../curriculum/books';
import { api, type ReaderTarget } from '../platform/api';
import { errorText, run } from '../platform/store';
import { Notice } from './Notice';

GlobalWorkerOptions.workerSrc = workerUrl;

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];
const CHUNK = 1024 * 1024;
const asset = (dir: string) => new URL(`pdfjs/${dir}/`, document.baseURI).href;

/** Loads only the parts of the file each page needs; the textbooks are over 100 MB. */
async function openBook(bookId: string, onError: (e: unknown) => void) {
  const transport = new PDFDataRangeTransport(await api.bookSize(bookId), null);
  transport.requestDataRange = (begin: number, end: number) => {
    api.readBook(bookId, begin, end).then((data) => transport.onDataRange(begin, new Uint8Array(data)), onError);
  };
  return getDocument({
    range: transport, rangeChunkSize: CHUNK, disableAutoFetch: true, disableStream: true,
    cMapUrl: asset('cmaps'), cMapPacked: true, iccUrl: asset('iccs'),
    standardFontDataUrl: asset('standard_fonts'), wasmUrl: asset('wasm'),
  });
}

export function Reader({ initial }: { initial: ReaderTarget }) {
  const [target, setTarget] = useState(initial);
  const [zoom, setZoom] = useState(1);
  const [loaded, setLoaded] = useState<{ bookId: string; doc: PDFDocumentProxy } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { bookId, page } = target;
  const book = findBook(bookId);
  const doc = loaded?.bookId === bookId ? loaded.doc : null;
  const pages = doc?.numPages ?? 0;

  useEffect(() => {
    const stop = api.onReaderGoto(setTarget);
    return () => void stop.then((off) => off());
  }, []);

  useEffect(() => {
    let live = true;
    const fail = (e: unknown) => { if (live) setError(errorText(e)); };
    setError(null);
    const opening = openBook(bookId, fail);
    opening.then((task) => task.promise).then((d) => { if (live) setLoaded({ bookId, doc: d }); }, fail);
    return () => {
      live = false;
      opening.then((task) => task.destroy(), () => undefined);
    };
  }, [bookId]);

  const goTo = (n: number) => {
    if (pages) setTarget({ bookId, page: Math.min(pages, Math.max(1, n)) });
  };
  const step = (by: number) => setZoom((z) => ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, ZOOMS.indexOf(z) + by))]!);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowLeft') goTo(page - 1);
      else if (e.key === 'ArrowRight') goTo(page + 1);
      else if (e.key === '+' || e.key === '=') step(1);
      else if (e.key === '-') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="reader">
      <header className="topbar">
        <strong className="reader-title">{book?.title ?? bookId}</strong>
        <span className="spacer" />
        <button aria-label="Previous page" disabled={page <= 1} onClick={() => goTo(page - 1)}>←</button>
        <form onSubmit={(e) => {
          e.preventDefault();
          goTo(Math.round(Number(new FormData(e.currentTarget).get('page'))) || page);
        }}>
          <label>Page <input key={page} name="page" inputMode="numeric" defaultValue={page} /></label>
          {pages > 0 && <span> of {pages}</span>}
        </form>
        <button aria-label="Next page" disabled={page >= pages} onClick={() => goTo(page + 1)}>→</button>
        <button aria-label="Zoom out" disabled={zoom === ZOOMS[0]} onClick={() => step(-1)}>−</button>
        <output>{Math.round(zoom * 100)}%</output>
        <button aria-label="Zoom in" disabled={zoom === ZOOMS.at(-1)} onClick={() => step(1)}>+</button>
        <button onClick={() => run(() => api.openExternally(bookId))}>Open in system viewer</button>
      </header>
      {book && pages > 0 && pages !== book.pdfPages && (
        <p className="callout alert">This PDF has {pages} pages, but the references were checked against one with {book.pdfPages}. Page links may be off.</p>
      )}
      {error ? <p className="callout alert" role="alert">{error}</p>
        : doc ? <PageCanvas doc={doc} page={Math.min(page, pages)} zoom={zoom} onError={(e) => setError(errorText(e))} />
        : <p className="muted reader-loading" role="status">Opening the book…</p>}
      <Notice />
    </div>
  );
}

function PageCanvas({ doc, page, zoom, onError }: { doc: PDFDocumentProxy; page: number; zoom: number; onError: (e: unknown) => void }) {
  const holder = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const fail = useRef(onError);
  useEffect(() => { fail.current = onError; });

  useEffect(() => {
    const el = holder.current!;
    const watch = new ResizeObserver(() => setWidth(el.clientWidth));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!width) return;
    const el = holder.current!;
    let live = true;
    let cancel = () => {};
    (async () => {
      const p = await doc.getPage(page);
      if (!live) return;
      const ratio = window.devicePixelRatio || 1;
      const scale = ((width - 32) / p.getViewport({ scale: 1 }).width) * zoom;
      const viewport = p.getViewport({ scale: scale * ratio });
      // Drawn off screen and swapped in when complete, so turning pages never flashes blank.
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${canvas.width / ratio}px`;
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', `Page ${page}`);
      const task = p.render({ canvas, viewport });
      cancel = () => task.cancel();
      await task.promise;
      if (!live) return;
      const turned = el.dataset.page !== String(page);
      el.replaceChildren(canvas);
      el.dataset.page = String(page);
      if (turned) el.scrollTo(0, 0);
    })().catch((e: unknown) => {
      if (live && !(e instanceof RenderingCancelledException)) fail.current(e);
    });
    return () => { live = false; cancel(); };
  }, [doc, page, zoom, width]);

  return <div ref={holder} className="page-holder" tabIndex={0} aria-label="Book page" role="region" />;
}
