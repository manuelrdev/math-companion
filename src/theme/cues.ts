/**
 * Semantic visual cues. A cue means the same thing on the canvas, in a formula
 * and in the text. Colour is never the only signal: each cue also has a stroke
 * pattern and a marker glyph, so it survives colour-vision deficiency and print. Open points stay round,
 * because an open circle already means "not included".
 */
export type CueId = 'input' | 'output' | 'slope' | 'area' | 'alert' | 'neutral';

export interface CueToken {
  meaning: string;
  dark: string;
  light: string;
  /** Canvas line dash in CSS pixels; empty = solid. Round line ends shorten each gap by the line width. */
  dash: readonly number[];
  marker: 'circle' | 'diamond' | 'triangle' | 'square' | 'cross' | 'none';
}

export const CUES: Record<CueId, CueToken> = {
  input: { meaning: 'Input x, θ', dark: '#6CE4FF', light: '#087AAE', dash: [], marker: 'circle' },
  output: { meaning: 'Output f(x)', dark: '#FDC504', light: '#8B6E1C', dash: [], marker: 'diamond' },
  slope: { meaning: 'Slope, derivative f′(x)', dark: '#109E79', light: '#055741', dash: [16, 8], marker: 'triangle' },
  area: { meaning: 'Area, integral', dark: '#A56EE3', light: '#7125B4', dash: [], marker: 'square' },
  alert: { meaning: 'Discontinuity, asymptote, error', dark: '#FE4617', light: '#9F0404', dash: [3, 7], marker: 'cross' },
  neutral: { meaning: 'Supporting geometry', dark: '#A7B0BE', light: '#565F6C', dash: [], marker: 'none' },
};

export const SURFACES = {
  dark: { background: '#0E1217', panel: '#161B22', border: '#2A323D', text: '#E8ECF1', textMuted: '#A7B0BE', gridMajor: '#2A323D', gridMinor: '#1B2129' },
  light: { background: '#FBFBF9', panel: '#FFFFFF', border: '#D9DCE1', text: '#161B22', textMuted: '#565F6C', gridMajor: '#D9DCE1', gridMinor: '#ECEEF0' },
} as const;
