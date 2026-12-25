import { existsSync, openSync, readSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';

/** A small valid PDF: page n shows a black square whose side grows with n. */
function makePdf(pages: number): Buffer {
  const objects = ['<</Type/Catalog/Pages 2 0 R>>',
    `<</Type/Pages/Count ${pages}/Kids[${Array.from({ length: pages }, (_, i) => `${3 + 2 * i} 0 R`).join(' ')}]>>`];
  for (let i = 0; i < pages; i++) {
    const draw = `50 50 ${100 * (i + 1)} ${100 * (i + 1)} re f`;
    objects.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 400 500]/Contents ${4 + 2 * i} 0 R>>`,
      `<</Length ${draw.length}>>stream\n${draw}\nendstream`);
  }
  let out = '%PDF-1.4\n';
  const offsets = objects.map((o, i) => { const at = out.length; out += `${i + 1} 0 obj${o}endobj\n`; return at; });
  const xref = out.length;
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`;
  out += `trailer<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(out, 'latin1');
}

/** Stands in for the Rust side; the Rust commands have their own tests. */
async function shell(page: Page, settings: object, book: { size: number; read: (a: number, b: number) => Buffer }) {
  await page.exposeFunction('__read', (a: number, b: number) => book.read(a, b).toString('base64'));
  await page.addInitScript(({ settings, size }) => {
    const w = window as unknown as Record<string, unknown> & { __read(a: number, b: number): Promise<string> };
    let next = 1;
    w.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener() {} };
    w.__TAURI_INTERNALS__ = {
      transformCallback: () => next++,
      invoke: async (cmd: string, args: { start: number; end: number }) => {
        if (cmd === 'settings_get') return settings;
        if (cmd === 'progress_list' || cmd === 'notes_list') return [];
        if (cmd === 'book_size') return size;
        if (cmd === 'book_read') {
          const text = atob(await w.__read(args.start, args.end));
          return Uint8Array.from(text, (c) => c.charCodeAt(0)).buffer;
        }
        return null;
      },
    };
  }, { settings, size: book.size });
}

const fake = (pages: number) => {
  const pdf = makePdf(pages);
  return { size: pdf.length, read: (a: number, b: number) => pdf.subarray(a, b) };
};

const ink = (page: Page) => page.locator('.page-holder canvas').evaluate((c: HTMLCanvasElement) => {
  const { data } = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
  let dark = 0;
  for (let i = 0; i < data.length; i += 4) if (data[i]! < 128) dark++;
  return dark / (data.length / 4);
});

for (const theme of ['dark', 'light']) {
  test(`main views fit and render in ${theme} theme`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await shell(page, { theme, booksDir: '/books', welcomeSeen: true, autoCheckUpdates: false }, fake(1));
    for (const [name, path] of [['home', '/'], ['unit', '/#/unit/calc1.u1'], ['lesson', '/#/lesson/calc1.u1.squeeze'], ['settings', '/#/settings'], ['welcome', '/#/welcome'], ['guide', '/#/guide']] as const) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      for (const width of [1320, 860]) {
        await page.setViewportSize({ width, height: 860 });
        await expect(page.getByRole('heading', { level: 1 }), `${name} at ${width} px`).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        await page.screenshot({ path: `test-results/${theme}-${name}-${width}.png` });
      }
    }
    expect(errors).toEqual([]);
  });
}

test('reader opens at the requested page and turns pages', async ({ page }) => {
  await shell(page, { theme: 'dark' }, fake(3));
  await page.goto('/?book=THOMAS_ET15&page=2');
  await expect(page.locator('.page-holder[data-page="2"]')).toBeVisible();
  expect(await ink(page)).toBeCloseTo((200 * 200) / (400 * 500), 2);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.page-holder[data-page="3"]')).toBeVisible();
  expect(await ink(page)).toBeCloseTo((300 * 300) / (400 * 500), 2);
  await expect(page.getByRole('button', { name: 'Next page' })).toBeDisabled();
  await page.getByLabel('Page', { exact: true }).fill('1');
  await page.keyboard.press('Enter');
  await expect(page.locator('.page-holder[data-page="1"]')).toBeVisible();
  await expect(page.getByText('Page links may be off')).toBeVisible();
});

test('reader reports a file that is not a PDF', async ({ page }) => {
  await shell(page, {}, { size: 40, read: (a, b) => Buffer.alloc(Math.min(b, 40) - a, 'x') });
  await page.goto('/?book=THOMAS_ET15&page=1');
  await expect(page.getByRole('alert')).toBeVisible();
});

// Set BOOKS_DIR to check real textbooks, including scans that need the bundled decoders.
const dir = process.env.BOOKS_DIR;
for (const [id, match, at] of [['THOMAS_ET15', 'Early Transcendentals, 15th', 80], ['SPIVAK_CALC4', 'Calculus (4th Edition)', 110], ['LANG_BM', 'Basic Mathematics', 330], ['FME_8', 'elementar-8', 28]] as const) {
  test(`real book: ${id}`, async ({ page }) => {
    test.skip(!dir || !existsSync(dir), 'BOOKS_DIR not set');
    const file = join(dir!, readdirSync(dir!).find((f) => f.includes(match))!);
    const fd = openSync(file, 'r');
    const { size } = statSync(file);
    let bytes = 0;
    await shell(page, {}, { size, read: (a, b) => { const buf = Buffer.alloc(Math.min(b, size) - a); bytes += readSync(fd, buf, 0, buf.length, a); return buf; } });
    await page.goto(`/?book=${id}&page=${at}`);
    await expect(page.locator(`.page-holder[data-page="${at}"]`)).toBeVisible({ timeout: 25_000 });
    await expect(page.getByText('Page links may be off')).toHaveCount(0);
    expect(await ink(page)).toBeGreaterThan(0.005);
    console.log(id, `read ${(bytes / 1e6).toFixed(1)} of ${(size / 1e6).toFixed(1)} MB`);
    await page.screenshot({ path: `test-results/book-${id}.png` });
  });
}
