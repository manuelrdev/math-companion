import { mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { UNITS } from '../src/curriculum/outline';
import { shell } from './shell';

// UNIT=calc1.u1 narrows the run; SHOTS=dir also saves pictures for a visual check.
const units = UNITS.filter((u) => !process.env.UNIT || process.env.UNIT.split(',').includes(u.id));
const shots = process.env.SHOTS;
if (shots) mkdirSync(shots, { recursive: true });

// The app starts with both side panels open, which leaves the lesson about half the window.
for (const unit of units) for (const panels of [true, false]) {
  test(`${unit.id}: every lesson opens, plays and fits, side panels ${panels ? 'open' : 'closed'}`, async ({ page }) => {
    test.setTimeout(120_000);
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const theme = unit.number % 2 ? 'dark' : 'light';
    await shell(page, { theme, drawer: panels, sidebar: panels });
    await page.goto('/');
    for (const lesson of unit.lessons) {
      const slug = lesson.id.split('.')[2];
      const snap = async (name: string) => {
        const wide = await page.evaluate(() => { const m = document.querySelector('main')!; return m.scrollWidth - m.clientWidth; });
        expect(wide, `${lesson.id} ${name} is wider than the window`).toBeLessThanOrEqual(1);
        const cut = await page.evaluate(() => [...document.querySelectorAll('main *')]
          .filter((box) => box.scrollWidth > box.clientWidth + 1 && getComputedStyle(box).overflowX !== 'visible' && box.querySelector('.katex'))
          .map((box) => box.querySelector('annotation')?.textContent ?? box.textContent));
        expect.soft(cut, `${lesson.id} ${name} has formulas that do not fit`).toEqual([]);
        const over = await page.evaluate(() => [...document.querySelectorAll('.scene')].flatMap((s) => [...s.children]
          .filter((c) => c.getBoundingClientRect().right > s.getBoundingClientRect().right + 1).map((c) => c.className)));
        expect.soft(over, `${lesson.id} ${name}: the picture covers its neighbor`).toEqual([]);
        if (shots) await page.screenshot({ path: `${shots}/${unit.id}.${slug}.${name}${panels ? '.panels' : ''}.png` });
      };
      await page.evaluate((id) => { location.hash = `#/lesson/${id}`; }, lesson.id);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lesson.title);
      const scrub = page.locator('.scrubber input');
      const end = Number(await scrub.getAttribute('max'));
      await scrub.fill(String(end * 0.5));
      await page.waitForTimeout(60);
      await snap('1');
      const steps = async (stage: number) => {
        await page.evaluate(([id, s]) => { location.hash = `#/lesson/${id}/${s}`; }, [lesson.id, stage] as const);
        const next = page.getByRole('button', { name: 'Next step' });
        while (await next.isEnabled()) await next.click();
      };
      await steps(2);
      await page.waitForTimeout(shots ? 700 : 60);
      await snap('2');
      await steps(3);
      const examples = page.getByRole('group', { name: 'Examples' }).getByRole('button');
      for (let i = 0; i < await examples.count(); i++) {
        await examples.nth(i).click();
        const reveal = page.getByRole('button', { name: 'Reveal all' });
        if (await reveal.isEnabled()) await reveal.click();
        await page.waitForTimeout(shots ? 700 : 60);
        await snap(`3${'abc'[i]}`);
      }
      await page.evaluate((id) => { location.hash = `#/lesson/${id}/4`; }, lesson.id);
      const problems = page.getByRole('navigation', { name: 'Problems' }).getByRole('button');
      await expect(problems).toHaveCount(13);
      for (let i = 0; i < 13; i++) {
        await problems.nth(i).click();
        await page.keyboard.press('h');
        await expect(page.locator('.hints li')).toHaveCount(1);
        await snap(i === 4 || i === 12 ? `4${i}` : '4');
      }
    }
    expect(errors).toEqual([]);
  });
}

// Narrower than any laptop screen, but the app allows it: both panels open in the smallest window.
for (const unit of units) test(`${unit.id}: every tab fits the smallest window`, async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 860, height: 700 });
  await shell(page, { sidebar: true, drawer: true });
  await page.goto('/');
  const wide: string[] = [];
  for (const lesson of unit.lessons) for (const stage of [1, 2, 3, 4]) {
    await page.evaluate((hash) => { location.hash = hash; }, `#/lesson/${lesson.id}/${stage}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(lesson.title);
    await expect(page.locator('.stages [aria-current]')).toHaveAttribute('href', stage === 1 ? `#/lesson/${lesson.id}` : `#/lesson/${lesson.id}/${stage}`);
    if (stage === 3) await page.getByRole('button', { name: 'Reveal all' }).click();
    await page.waitForTimeout(60);
    const over = await page.locator('main').evaluate((m) => m.scrollWidth - m.clientWidth);
    if (over > 0) wide.push(`${lesson.id} tab ${stage}: ${over} px`);
  }
  expect(wide).toEqual([]);
});
