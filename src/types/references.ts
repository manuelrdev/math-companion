export type BookId =
  | 'OPENSTAX_AT2E' | 'THOMAS_ET15' | 'THOMAS_STD15' | 'LANG_BM' | 'STEWART_SM' | 'SPIVAK_CALC4' | 'SPIVAK_MANIFOLDS_SM'
  | 'FME_1' | 'FME_2' | 'FME_3' | 'FME_4' | 'FME_6' | 'FME_7' | 'FME_8' | 'MC_MATEM';

export interface BookReference {
  id: string;
  bookId: BookId;
  title: string;
  chapter: string;
  section: string;
  printedPages: string;
  /** 1-based PDF page, validated against docs/BOOK_INDEX.json by the integrity test. */
  pdfPageStart: number;
  role: 'primary' | 'visual_intuition' | 'worked_examples' | 'drill_ladder' | 'honors_challenge' | 'proof_methodology';
  studyTip: string;
  lessonIds: string[];
}

export type PlaylistId = 'PL_TTP' | 'PL_INT' | 'PL_PRE' | 'PL_CALC1';

export interface VideoReference {
  id: string;
  playlistId: PlaylistId;
  playlistUrl: string;
  instructor: 'Professor Leonard';
  recommendedLectureTitle: string;
  searchQueryFallback: string;
  whyWatch: string;
  lessonIds: string[];
}

export type ReferenceItem =
  | ({ kind: 'book' } & BookReference)
  | ({ kind: 'video' } & VideoReference);

export const PLAYLIST_URLS: Record<PlaylistId, string> = {
  PL_TTP: 'https://www.youtube.com/watch?v=cqk4vcuKoBQ&list=PLDesaqWTN6ETc1ZwHWijCBcZ2gOvS2tTN',
  PL_INT: 'https://www.youtube.com/watch?v=0EnklHkVKXI&list=PLC292123722B1B450',
  PL_PRE: 'https://www.youtube.com/watch?v=9OOrhA2iKak&list=PLDesaqWTN6ESsmwELdrzhcGiRhk5DjwLP',
  PL_CALC1: 'https://www.youtube.com/watch?v=fYyARMqiaag&list=PLF797E961509B4EB5',
};
