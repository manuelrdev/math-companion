// Regenerates docs/screenshots from the built app, with sample data. Run `npm run build` and `npx playwright install webkit` first.
import { spawn } from 'node:child_process';
import { mkdir, readFile, rm, stat } from 'node:fs/promises';
import { webkit } from '@playwright/test';
import { shell } from '../e2e/shell.ts';

const PORT = 4179;
const ORIGIN = `http://localhost:${PORT}`;
const OUT = new URL('../docs/screenshots/', import.meta.url);
const books = JSON.parse(await readFile(new URL('../shared/books.json', import.meta.url), 'utf8'));
const BOOKS = books.map((b) => ({ id: b.id, fileName: `${b.id}.pdf`, problem: null }));
const LESSON = 'calc1.u4.first-derivative';

/** Study data for a student part of the way through. Replaces the empty answers of the stand-in shell. */
function sample(books) {
  const day = 86_400_000;
  const now = Date.now();
  const lesson = (lessonId, ago, done = true) => ({
    lessonId, unitId: lessonId.split('.').slice(0, 2).join('.'), stage: 4, startedAt: now - (ago + 1) * day, completedAt: done ? now - ago * day : null, lastOpenedAt: now - ago * day,
  });
  const skill = (skillId, mastery, due) => ({ skillId, lessonId: skillId.split('.').slice(0, 3).join('.'), mastery, evidence: 6, dueAt: now + due * day });
  const answers = {
    progress_list: [lesson('calc1.u1.intuitive-limits', 0, false), lesson('trig.u2.unit-circle', 2), lesson('algebra.u1.exponents', 3), lesson('algebra.u1.real-numbers', 4)],
    skills_list: [skill('algebra.u1.real-numbers.sample', 0.92, -1), skill('algebra.u1.exponents.sample', 0.85, -1), skill('trig.u2.unit-circle.sample', 0.78, 2)],
    activity_list: Array.from({ length: 24 }, (_, i) => i).filter((i) => i % 6 !== 4).map((i) => {
      const answered = 6 + ((i * 7) % 15);
      return { day: new Date(now - (23 - i) * day).toLocaleDateString('sv'), answered, correct: Math.round(answered * (0.6 + i / 80)), minutes: 10 + ((i * 11) % 25) };
    }),
    exams_list: [{ id: 1, unitId: 'algebra.u1', submittedAt: now - day, score: 0.89 }],
    books_status: books,
  };
  const w = window.__TAURI_INTERNALS__;
  const { invoke } = w;
  w.invoke = (cmd, args) => (cmd in answers ? Promise.resolve(answers[cmd]) : invoke(cmd, args));
}

const click = (name) => (page) => page.getByRole('button', { name, exact: true }).click();
const FULL = { drawer: true, sidebar: true };
const SHOTS = [
  ['01-welcome', '', { welcomeSeen: false }],
  ['02-dashboard', '#/', { sidebar: true }],
  ['03-precalc-path', '#/precalc', { sidebar: true }],
  ['04-visual-lab', `#/lesson/${LESSON}`, {}, (page) => page.locator('.scrubber input').fill('4')],
  ['05-step-guide', '#/guide', {}],
  ['06-practice-scratchpad', '#/lesson/algebra.u1.factoring/4', {}, async (page) => {
    await click('Scratchpad')(page);
    await page.getByLabel('Scratchpad for this problem').fill('What do all the terms share?\nTake it out first, then look at what is left.');
    await click('Keypad')(page);
    await page.locator('.scratchpad').evaluate((el) => el.scrollIntoView({ block: 'end' }));
  }],
  ['07-studio-light', '#/studio', { theme: 'light' }],
  ['08-github-updater', '#/', { sidebar: true }, async (page) => { await click('Updates')(page); await page.getByText('is available').waitFor(); }],
  ['09-unit', '#/unit/calc1.u4', FULL],
  ['10-understand-it', `#/lesson/${LESSON}/2`, {}, click('Next step')],
  ['11-worked-examples', `#/lesson/${LESSON}/3`, {}, click('Reveal all')],
  ['12-unit-test', '#/test/calc1.u4', {}, click('Start test')],
  ['13-test-report', '#/test/calc1.u4', {}, async (page) => { for (const b of ['Start test', 'Submit test', 'Submit now']) await click(b)(page); }],
  ['14-review', '#/review', { sidebar: true }],
  ['15-progress', '#/stats', {}],
  ['16-settings', '#/settings', { sidebar: true }],
];

async function waitForServer() {
  for (let i = 0; i < 80; i++) {
    if (await fetch(ORIGIN).then((r) => r.ok, () => false)) return;
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('The preview server did not start; see its message above. Run `npm run build` first, and stop any other preview of this project.');
}

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'inherit' });
let browser;
try {
  await waitForServer();
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  browser = await webkit.launch();
  const shoot = async ([name, hash, options, prepare]) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await shell(page, options);
    if (name !== '01-welcome') await page.addInitScript(sample, BOOKS);
    await page.goto(`${ORIGIN}/${hash}`);
    await page.getByRole('heading', { level: 1 }).waitFor();
    await prepare?.(page);
    await page.waitForTimeout(700); // Let pictures and transitions settle.
    const path = new URL(`${name}.png`, OUT);
    await page.screenshot({ path: path.pathname });
    await context.close();
    if (errors.length) throw new Error(`${name}: ${errors.join('; ')}`);
    if ((await stat(path)).size < 20_000) throw new Error(`${name} looks empty`);
  };
  for (let i = 0; i < SHOTS.length; i += 4) await Promise.all(SHOTS.slice(i, i + 4).map(shoot));
  console.log(`Saved ${SHOTS.length} screenshots in docs/screenshots`);
} finally {
  await browser?.close();
  server.kill();
}
