import { expect, test, type Page } from '@playwright/test';

async function open(page: Page, theme = 'dark', path = '/#/studio') {
  await page.addInitScript((theme) => {
    const w = window as unknown as Record<string, unknown>;
    let next = 1;
    w.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener() {} };
    w.__TAURI_INTERNALS__ = {
      transformCallback: () => next++,
      invoke: (cmd: string) => Promise.resolve(cmd === 'settings_get' ? { theme } : cmd.endsWith('_list') ? [] : null),
    };
  }, theme);
  await page.goto(path);
  await painted(page);
}

/** Waits for the first real frame, which follows the stage being measured. */
const painted = (page: Page) => expect.poll(() => colors(page)).toBeGreaterThan(20);

const picture = (page: Page) => page.locator('.stage canvas').evaluate((c: HTMLCanvasElement) => {
  let hash = 0;
  for (const v of c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data) hash = (Math.imul(hash, 31) + v) | 0;
  return hash;
});
const colors = (page: Page) => page.locator('.stage canvas').evaluate((c: HTMLCanvasElement) => {
  const { data } = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
  const seen = new Set<number>();
  for (let i = 0; i < data.length; i += 4) seen.add((data[i]! << 16) | (data[i + 1]! << 8) | data[i + 2]!);
  return seen.size;
});
const time = (page: Page) => page.getByLabel('Timeline').evaluate((e: HTMLInputElement) => Number(e.value));

for (const theme of ['dark', 'light']) {
  test(`every studio tool renders in ${theme} theme`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await open(page, theme);
    for (const name of ['Secant to tangent', 'Area under a curve', 'Unit circle', 'Polar rose', 'Compare expressions']) {
      await page.getByRole('button', { name, exact: true }).click();
      if (name !== 'Compare expressions') {
        await page.getByLabel('Timeline').fill(name === 'Polar rose' ? '9' : '2');
        await painted(page);
      }
      for (const width of [1320, 860]) {
        await page.setViewportSize({ width, height: 860 });
        await page.waitForTimeout(150);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${name} at ${width}`).toBe(true);
        await page.screenshot({ path: `test-results/studio-${theme}-${name.split(' ')[0]!.toLowerCase()}-${width}.png`, fullPage: true });
      }
    }
    expect(errors).toEqual([]);
  });
}

test.describe('on a high-density screen', () => {
  test.use({ deviceScaleFactor: 2 });
  test('the canvas uses every physical pixel, also after resizing', async ({ page }) => {
    await open(page);
    for (const width of [1320, 900]) {
      await page.setViewportSize({ width, height: 860 });
      await expect.poll(() => page.locator('.stage canvas').evaluate((c: HTMLCanvasElement) =>
        Math.abs(c.width - 2 * c.clientWidth) + Math.abs(c.height - 2 * c.clientHeight))).toBeLessThanOrEqual(1);
    }
  });
});

test('plays, pauses and steps from the keyboard', async ({ page }) => {
  await open(page);
  await page.getByRole('heading', { name: 'Studio' }).click();
  await page.keyboard.press('Space');
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();
  await page.waitForTimeout(300);
  await page.keyboard.press('Space');
  const paused = await time(page);
  expect(paused).toBeGreaterThan(0);
  await page.waitForTimeout(150);
  expect(await time(page)).toBe(paused);
  await page.getByLabel('Speed').selectOption('2');
  await page.getByRole('heading', { name: 'Studio' }).click();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => time(page)).toBe(3);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => time(page)).toBe(0);
});

test('points move by mouse and by keyboard, and reset', async ({ page }) => {
  await open(page);
  const handle = page.getByRole('slider', { name: 'Point on the curve at a' });
  const box = (await handle.boundingBox())!;
  const before = Number(await handle.getAttribute('aria-valuenow'));
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 60, box.y, { steps: 4 });
  await page.mouse.up();
  const dragged = Number(await handle.getAttribute('aria-valuenow'));
  expect(dragged).toBeGreaterThan(before + 0.3);
  await handle.focus();
  await page.keyboard.press('ArrowLeft');
  expect(Number(await handle.getAttribute('aria-valuenow'))).toBeLessThan(dragged);
  await page.getByRole('button', { name: 'Reset a' }).click();
  await expect.poll(async () => Number(await handle.getAttribute('aria-valuenow'))).toBe(before);
});

test('zooming and panning change the view, and reset restores it', async ({ page }) => {
  await open(page);
  const start = await picture(page);
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect.poll(() => picture(page)).not.toBe(start);
  await page.getByRole('button', { name: 'Reset view' }).click();
  await page.mouse.move(5, 5);
  await expect.poll(() => picture(page)).toBe(start);
});

test('formula terms light up the picture and the picture lights up terms', async ({ page }) => {
  await open(page);
  const plain = await picture(page);
  const term = page.locator('.connection [data-term="slope"]');
  await term.hover();
  await expect(term).toHaveClass(/lit/);
  expect(await picture(page)).not.toBe(plain);
  await page.mouse.move(5, 5);
  await expect(term).not.toHaveClass(/lit/);
  await page.getByRole('slider', { name: 'Second point' }).hover();
  await expect(page.locator('.connection .lit').first()).toBeVisible();
});

test('typing a function, using the keypad, and seeing errors', async ({ page }) => {
  await open(page);
  const input = page.getByLabel('Function to explore');
  const before = await picture(page);
  await input.fill('');
  await page.getByRole('button', { name: 'Keypad' }).click();
  await page.getByRole('button', { name: 'Square root', exact: true }).click();
  await page.keyboard.type('x');
  await expect(input).toHaveValue('sqrt(x)');
  await expect(page.locator('.preview .katex .sqrt')).toBeVisible();
  await expect.poll(() => picture(page)).not.toBe(before);
  await input.fill('x + ');
  await expect(page.locator('.preview .alert-text')).toBeVisible();
  await input.fill('x + y');
  await expect(page.getByText('Use x as the variable')).toBeVisible();
  await input.press('Space');
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
});

test('compares expressions with the exercise grader', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Compare expressions' }).click();
  const compare = page.getByRole('button', { name: 'Compare', exact: true });
  const verdict = page.locator('.verdict');
  await compare.click();
  await expect(verdict).toHaveText('These are equivalent.');
  await page.getByLabel('Second expression').fill('x(x-5)+6');
  await expect(verdict).toHaveText('');
  await compare.click();
  await expect(verdict).toContainText('not in the form');
  await page.getByLabel('Second expression').fill('x^2');
  await page.keyboard.press('Enter');
  await expect(verdict).toHaveText('These are not equivalent.');
  await page.getByLabel('Second expression').fill('x^');
  await page.keyboard.press('Enter');
  await expect(verdict).toContainText('Second expression:');
});

test('reduced motion steps without animating', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  expect(await time(page)).toBe(8.5);
  await page.getByRole('button', { name: 'Previous step' }).click();
  expect(await time(page)).toBe(6);
});

// The headless browser caps its own frame rate, so this measures the work done per frame.
test('a frame of playback leaves room for 60 frames per second', async ({ page }) => {
  await open(page);
  for (const name of ['Secant to tangent', 'Area under a curve', 'Unit circle', 'Polar rose']) {
    await page.getByRole('button', { name, exact: true }).click();
    await painted(page);
    await page.getByRole('button', { name: 'Play', exact: true }).click();
    const work = await page.evaluate(() => new Promise<number>((done) => {
      const times: number[] = [];
      let start = 0;
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = () => { times.push(performance.now() - start); };
      const frame = () => {
        start = performance.now();
        port2.postMessage(0);
        if (times.length < 45) requestAnimationFrame(frame);
        else done(times.sort((a, b) => a - b)[22]!);
      };
      requestAnimationFrame(frame);
    }));
    // Shared CI machines draw without a graphics card, so there this only catches big slowdowns.
    expect(work, name).toBeLessThan(process.env.CI ? 40 : 12);
  }
});
