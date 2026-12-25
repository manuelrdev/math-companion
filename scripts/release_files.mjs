// Collects the installers for a release: node scripts/release_files.mjs <folder> v0.2.0
// Writes release/ (the files to upload) and release-notes.md (from CHANGELOG.md). If the installers
// are signed, it also writes latest.json, which tells installed apps where to find their update.
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const [folder, tag] = process.argv.slice(2);
const version = tag.replace(/^v/, '');
const packaged = JSON.parse(readFileSync('package.json', 'utf8')).version;
if (version !== packaged) throw new Error(`The tag is ${tag}, but package.json says ${packaged}.`);

const notes = readFileSync('CHANGELOG.md', 'utf8').split(/^## /m).find((s) => s.startsWith(`${version} `))?.replace(/^.*\n/, '').trim();
if (!notes) throw new Error(`CHANGELOG.md has no section for ${version}.`);
writeFileSync('release-notes.md', `${notes}\n`);

/** The names the updater looks for. It tries the kind of installer first, then the system alone. */
const TARGETS = [
  [/\.app\.tar\.gz$/, ['darwin-aarch64', 'darwin-x86_64']],
  [/\.AppImage$/, ['linux-x86_64-appimage']],
  [/\.deb$/, ['linux-x86_64-deb']],
  [/\.msi$/, ['windows-x86_64-msi']],
  [/-setup\.exe$/, ['windows-x86_64-nsis']],
];
const files = readdirSync(folder, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name));
const signatures = new Map(files.filter((f) => f.endsWith('.sig')).map((f) => [basename(f, '.sig'), readFileSync(f, 'utf8').trim()]));
const platforms = {};
mkdirSync('release');
for (const file of files.filter((f) => !f.endsWith('.sig'))) {
  const name = basename(file).replaceAll(' ', '.'); // GitHub renames files this way.
  cpSync(file, join('release', name));
  const signature = signatures.get(basename(file));
  const target = TARGETS.find(([pattern]) => pattern.test(name));
  if (!target) continue;
  if (signature) for (const t of target[1]) platforms[t] = { signature, url: `https://github.com/manuelrdev/math-companion/releases/download/${tag}/${name}` };
  else if (signatures.size) throw new Error(`${name} is not signed, but other files are.`);
}
if (signatures.size) {
  const expected = TARGETS.flatMap(([, targets]) => targets).filter((t) => !platforms[t]);
  if (expected.length) throw new Error(`No update for ${expected.join(', ')}.`);
  writeFileSync('release/latest.json', JSON.stringify({ version, notes, pub_date: new Date().toISOString(), platforms }, null, 2));
}
console.log(readdirSync('release').join('\n'));
