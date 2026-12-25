import registry from '../../shared/books.json' with { type: 'json' };
import type { BookId } from '../types/references';
import readings from './readings.json' with { type: 'json' };

export interface Book { id: BookId; title: string; short: string; language: 'en' | 'pt'; pdfPages: number }

/** A verified section of a book, generated from docs/BOOK_INDEX.json. */
export interface Reading {
  bookId: BookId;
  section: string;
  pdfPageStart: number;
  pdfPageEnd: number;
  printedStart: string | null;
}

export const BOOKS = registry as unknown as readonly Book[];
export const READINGS = readings as unknown as Readonly<Record<string, readonly Reading[]>>;
export const findBook = (id: string) => BOOKS.find((b) => b.id === id);
