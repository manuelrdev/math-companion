// The reader must work offline, so pdf.js decoders, character maps and fonts ship with the app.
import { cpSync, rmSync } from 'node:fs';

const from = new URL('../node_modules/pdfjs-dist/', import.meta.url);
const to = new URL('../public/pdfjs/', import.meta.url);
rmSync(to, { recursive: true, force: true });
for (const dir of ['cmaps', 'iccs', 'standard_fonts', 'wasm']) {
  cpSync(new URL(dir, from), new URL(dir, to), { recursive: true });
}
