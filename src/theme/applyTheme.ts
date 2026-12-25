import type { Theme } from '../platform/api';
import { CUES, SURFACES } from './cues';

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Publishes the tokens as CSS variables, so styles and canvas share one source. */
export function applyTheme(theme: Theme, prefersDark: boolean) {
  const mode = theme === 'system' ? (prefersDark ? 'dark' : 'light') : theme;
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.style.colorScheme = mode;
  for (const [name, value] of Object.entries(SURFACES[mode])) root.style.setProperty(`--${kebab(name)}`, value);
  for (const [name, cue] of Object.entries(CUES)) root.style.setProperty(`--cue-${name}`, cue[mode]);
}
