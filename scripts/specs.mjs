// Writes docs/specs/<subject>_unit<n>_spec.md from the curriculum itself, so the
// specs always match the app: node scripts/specs.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
const { UNITS } = await vite.ssrLoadModule('/src/curriculum/outline.ts');
const { loadUnit } = await vite.ssrLoadModule('/src/curriculum/load.ts');
/** Turns cue commands into the TeX they wrap. */
const plain = (tex) => tex.replace(/\\cue\{\w+\}\{[^{}]*\}/g, '');

mkdirSync('docs/specs', { recursive: true });
for (const { id, title } of UNITS) {
  const unit = await loadUnit(id);
  const out = [`# ${title}`, '', `Unit \`${id}\`, ${unit.lessons.length} lessons.`, ''];
  for (const l of unit.lessons) {
    out.push(
      `## ${l.title}`, '', l.summary, '',
      `- **Scene:** ${l.scene.title}. ${l.scene.description}`,
      `- **Controls:** ${l.scene.params.map((p) => `$${p.labelTex}$ from ${p.min} to ${p.max}`).join(', ')}`,
      `- **Formulas:** ${l.formulas.map((f) => `${f.name}: $${plain(f.tex)}$`).join('; ')}`,
      `- **Skills:** ${unit.skills.filter((s) => s.lessonId === l.id).map((s) => s.title).join('; ')}`,
      `- **Pitfalls:** ${l.concept.pitfalls.map((p) => p.why).join(' ')}`,
      `- **Examples:** ${l.examples.map((e) => plain(e.prompt)).join(' · ')}`, '',
    );
  }
  writeFileSync(`docs/specs/${id.replace('.u', '_unit')}_spec.md`, `${out.join('\n').trim()}\n`);
}
await vite.close();
