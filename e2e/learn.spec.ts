import { expect, test, type Page } from '@playwright/test';
import calc from '../src/curriculum/calc1/unit1';
import type { AnswerSpec, Exercise } from '../src/types/curriculum';
import { shell } from './shell';

const typed = (a: AnswerSpec) => (a.kind === 'tuple' ? `(${a.canonical.join(',')})` : a.kind === 'solution-set' ? a.canonical.join(', ') : 'canonical' in a ? a.canonical : '');

async function answer(page: Page, e: Exercise) {
  if (e.answer.kind === 'choice') await page.locator('.options input').nth(e.answer.correct).check();
  else if (e.answer.kind === 'proof-order') {
    for (let i = 0; i < e.answer.steps.length; i++) {
      // Cards are shuffled; the one to add is found by its formula source.
      const first = e.answer.steps[i]!;
      const cards = page.locator('.proof ul button');
      const n = await cards.count();
      for (let k = 0; k < n; k++) {
        const text = (await cards.nth(k).textContent())!.replace(/\s/g, '');
        if (first.split('$').filter((_, j) => j % 2 === 0).every((w) => text.includes(w.replace(/\s/g, ''))) && first.split('$').filter((_, j) => j % 2).every((w) => text.includes(w.replace(/\s/g, '')))) { await cards.nth(k).click(); break; }
      }
    }
  } else await page.getByLabel('Your answer').or(page.getByLabel('Your equation')).or(page.getByLabel('Your solutions')).fill(typed(e.answer));
}

test('a student finishes a lesson and reviews it later', async ({ page }) => {
  await shell(page, { dueNow: true, drawer: true });
  const lesson = calc.lessons[2]!;
  await page.goto(`/#/lesson/${lesson.id}/4`);
  await page.getByLabel('Your answer').fill('999');
  await page.getByRole('button', { name: 'Check', exact: true }).click();
  await expect(page.locator('.verdict')).toContainText('Not quite');
  await page.locator('h1').click();
  for (const n of [1, 2, 3]) { await page.keyboard.press('h'); await expect(page.locator('.hints li')).toHaveCount(Math.min(n, 2)); }
  await expect(page.locator('.solution')).toBeVisible();

  const { tier1, tier2, tier3 } = lesson.exercises;
  const all = [...tier1, ...tier2, ...tier3];
  for (const [i, e] of all.entries()) {
    await page.getByRole('navigation', { name: 'Problems' }).getByRole('button').nth(i).click();
    await page.keyboard.press('Escape');
    if (i === 0) continue;
    await answer(page, e);
    await page.getByRole('button', { name: 'Check', exact: true }).click();
    await expect(page.locator('.verdict'), e.prompt).toContainText('Correct');
  }
  await expect(page.locator('.drawer .callout')).toContainText('Locked');
  await expect(page.locator('.problem-list')).toContainText('Lesson complete');
  await page.getByRole('navigation', { name: 'Problems' }).getByRole('button').nth(4).click();
  await page.getByRole('button', { name: 'Generate similar problem' }).click();
  await expect(page.locator('.problem h2')).toContainText('new version');

  await page.getByRole('link', { name: 'Review', exact: true }).click();
  await page.getByRole('button', { name: 'Start review' }).click();
  const count = Number((await page.locator('.crumb').textContent())!.match(/of (\d+)/)![1]);
  for (let i = 0; i < count; i++) await page.getByRole('button', { name: /I don’t know|Next problem/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Review finished');
  await page.getByRole('link', { name: 'Progress' }).click();
  await expect(page.locator('.figures')).toContainText('Problems answered');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/stats.png` });
});

test('a unit test locks notes and ends in a study plan for the missed lessons only', async ({ page }) => {
  await shell(page, { drawer: true, theme: 'light' });
  await page.addInitScript(() => { Math.random = () => 0.5; });
  await page.goto('/#/test/calc1.u1');
  await page.getByLabel('No limit').check();
  await page.getByRole('button', { name: 'Start test' }).click();
  await expect(page.locator('.drawer .callout')).toContainText('Locked');
  const items = calc.test.items(500001);
  for (const [i, e] of items.entries()) {
    if (e.lessonId === 'calc1.u1.squeeze') continue;
    await page.getByRole('navigation', { name: 'Test problems' }).getByRole('button').nth(i).click();
    await answer(page, e);
  }
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/exam.png` });
  await page.getByRole('button', { name: 'Submit test' }).click();
  await expect(page.locator('.callout').filter({ hasText: 'Still blank' })).toBeVisible();
  await page.getByRole('button', { name: 'Submit now' }).click();
  await expect(page.locator('.score')).toContainText('15 of 18');
  await expect(page.locator('.plan > li')).toHaveCount(1);
  await expect(page.locator('.plan h3')).toHaveText('The Squeeze Theorem');
  await expect(page.locator('.drawer .callout')).toHaveCount(0);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/report.png` });
});
