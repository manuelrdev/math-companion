import { expect, test, type Page } from '@playwright/test';
import { shell } from './shell';

const topbarFits = (page: Page) => page.locator('.topbar').evaluate((bar) => {
  const items = [...bar.children].filter((c) => !c.classList.contains('spacer')).map((c) => c.getBoundingClientRect());
  return items.every((r, i) => r.right <= window.innerWidth && r.height < 45 && (i === 0 || r.left >= items[i - 1]!.right));
});

test('the welcome screen leads to the first lesson and does not come back', async ({ page }) => {
  await shell(page, { welcomeSeen: false, sidebar: true });
  await page.goto('/');
  await page.getByRole('button', { name: 'Set up my study space' }).click();
  await page.getByRole('radio', { name: /Algebra/ }).focus();
  await page.keyboard.press('ArrowRight');
  await page.getByRole('button', { name: 'Start Trigonometry lesson 1' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Angles in Standard Position');
  await page.getByRole('link', { name: 'Math Companion' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welcome back');
});

// Linux often has wider letters than macOS. Verdana is as wide as the widest common one.
for (const font of ['the system font', 'Verdana']) test(`the top bar fits at every width in ${font}`, async ({ page }) => {
  await shell(page, { drawer: true });
  await page.goto('/#/unit/calc1.u1');
  await expect(page.getByRole('button', { name: 'References and notes' })).toBeVisible();
  await page.locator('.jump kbd').evaluate((e) => { e.textContent = 'Ctrl K'; });
  await page.getByRole('button', { name: 'Updates' }).evaluate((e) => { e.textContent = 'Update to 10.10.0'; });
  if (font === 'Verdana') await page.addStyleTag({ content: '.topbar, .topbar * { font-family: Verdana, "DejaVu Sans" !important; }' });
  for (const width of [860, 1000, 1001, 1120, 1121, 1300, 1301, 1320, 1439, 1440]) {
    await page.setViewportSize({ width, height: 700 });
    expect(await topbarFits(page), `${width} px`).toBe(true);
  }
});

test('quick jump opens a lesson, and Escape closes it and returns the focus', async ({ page }) => {
  await shell(page);
  await page.goto('/#/studio');
  const button = page.getByRole('button', { name: 'Jump to a lesson' });
  await button.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Jump to a lesson' });
  await expect(page.getByLabel('Lesson or topic')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(button).toBeFocused();
  await page.keyboard.press('Control+k');
  await page.getByLabel('Lesson or topic').fill('unit circle');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The Unit Circle');
  await expect(dialog).toHaveCount(0);
});

test('the updates dialog shows a new version', async ({ page }) => {
  await shell(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Updates' }).click();
  await expect(page.getByRole('dialog', { name: 'Updates' })).toContainText('Version 9.0.0 is available');
  await expect(page.getByRole('button', { name: 'Download from GitHub' })).toBeInViewport();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.goto('/#/unit/calc1.u1');
  await expect(page.getByRole('button', { name: 'References and notes' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Update to 9.0.0' })).toBeVisible();
  await page.setViewportSize({ width: 860, height: 700 });
  expect(await topbarFits(page)).toBe(true);
});

test('the Pre-Calculus Path fits a small window, and its test is locked and saved', async ({ page }) => {
  await page.setViewportSize({ width: 860, height: 700 });
  await shell(page, { sidebar: true });
  await page.goto('/#/precalc/4');
  await expect(page.getByRole('link', { name: 'Radian Measure', exact: true })).toBeVisible();
  // Last first: an opened card leaves the list, which would renumber the ones after it.
  for (const summary of (await page.locator('.milestone:not([open]) summary').all()).reverse()) await summary.click();
  expect(await page.locator('main').evaluate((m) => m.scrollWidth - m.clientWidth)).toBeLessThanOrEqual(0);
  await page.getByRole('link', { name: 'Open the readiness test' }).click();
  await page.getByRole('button', { name: 'Start test' }).click();
  await expect(page.getByRole('heading', { name: 'Problem 1 of 20' })).toBeVisible();
  for (let i = 1; i <= 20; i++) {
    await page.getByRole('button', { name: new RegExp(`^Problem ${i},`) }).click();
    expect(await page.locator('main').evaluate((m) => m.scrollWidth - m.clientWidth), `problem ${i}`).toBeLessThanOrEqual(0);
  }
  await page.getByRole('button', { name: 'Submit test' }).click();
  await page.getByRole('button', { name: 'Submit now' }).click();
  await expect(page.getByText('Not yet. Repeat the lessons below')).toBeVisible();
  await page.getByRole('link', { name: 'Pre-Calculus Path' }).first().click();
  await expect(page.getByText('Best score 0%')).toBeAttached();
});

test('four cards never leave one alone on a row', async ({ page }) => {
  await shell(page, { sidebar: true });
  for (const hash of ['#/', '#/welcome']) {
    await page.goto(`/${hash}`);
    for (const width of [860, 1000, 1150, 1320, 1440, 1900]) {
      await page.setViewportSize({ width, height: 860 });
      const rows = await page.locator('.cards').first().evaluate((el) => {
        const tops = [...el.children].map((c) => Math.round(c.getBoundingClientRect().top));
        return [...new Set(tops)].map((t) => tops.filter((x) => x === t).length);
      });
      expect([[4], [2, 2]], `${hash} at ${width} px: ${rows.join(' + ')}`).toContainEqual(rows);
    }
  }
});
