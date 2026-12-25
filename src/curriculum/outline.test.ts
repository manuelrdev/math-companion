import { describe, expect, it } from 'vitest';
import index from '../../docs/BOOK_INDEX.json';
import { PLAYLIST_URLS } from '../types/references';
import { BOOKS, findBook, READINGS } from './books';
import { SUBJECTS, UNITS } from './outline';

describe('curriculum outline', () => {
  it('has the 18 units in order', () => {
    expect(SUBJECTS.map((s) => UNITS.filter((u) => u.subject === s.id).map((u) => u.number)))
      .toEqual([[1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6, 7]]);
  });
  it('has unique, URL-safe lesson ids inside their unit', () => {
    const ids = UNITS.flatMap((u) => u.lessons.map((l) => ({ u: u.id, l: l.id })));
    expect(new Set(ids.map((x) => x.l)).size).toBe(ids.length);
    for (const { u, l } of ids) expect(l).toMatch(new RegExp(`^${u.replace('.', '\\.')}\\.[a-z0-9-]+$`));
  });
  it('gives every unit videos and readings', () => {
    expect(Object.keys(READINGS).sort()).toEqual(UNITS.map((u) => u.id).sort());
    for (const u of UNITS) {
      expect(READINGS[u.id]!.length).toBeGreaterThan(0);
      expect(u.videos.length).toBeGreaterThan(0);
      for (const v of u.videos) expect(PLAYLIST_URLS[v.playlist]).toMatch(/^https:\/\/www\.youtube\.com\//);
    }
  });
});

describe('book references', () => {
  const books = index.books as Record<string, { pdfPages: number; toc: { title: string; pdfPage: number; printed: string | null }[] }>;
  it('lists the indexed books with the same page counts', () => {
    expect(Object.fromEntries(BOOKS.map((b) => [b.id, b.pdfPages])))
      .toEqual(Object.fromEntries(Object.entries(books).map(([id, b]) => [id, b.pdfPages])));
  });
  it('matches every reading to an index entry and a real page', () => {
    for (const r of Object.values(READINGS).flat()) {
      expect(findBook(r.bookId)).toBeDefined();
      expect(books[r.bookId]!.toc).toContainEqual(expect.objectContaining({ title: r.section, pdfPage: r.pdfPageStart, printed: r.printedStart }));
      expect(r.pdfPageStart).toBeGreaterThanOrEqual(1);
      expect(r.pdfPageEnd).toBeGreaterThanOrEqual(r.pdfPageStart);
      expect(r.pdfPageEnd).toBeLessThanOrEqual(books[r.bookId]!.pdfPages);
    }
  });
});
