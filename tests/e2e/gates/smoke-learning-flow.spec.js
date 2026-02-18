const { test, expect } = require('@playwright/test');
const { installDeterministicRandom, gotoApp, startSession } = require('../helpers/session');
const { submitIntentionallyWrongAnswer } = require('../helpers/answer');

async function ensureOutcomesNavigatorVisible(page) {
  const sidebarToggle = page.locator('#toggleSidebarBtn');
  if (await sidebarToggle.isVisible().catch(() => false)) {
    const expanded = await sidebarToggle.getAttribute('aria-expanded');
    if (expanded === 'false') await sidebarToggle.click();
  }

  const accordionToggle = page.locator('section.sidebar-card:has(#strandFilter) > .accordion-toggle');
  if (await accordionToggle.count()) {
    const expanded = await accordionToggle.getAttribute('aria-expanded');
    if (expanded !== 'true') await accordionToggle.click();
  }

  await expect(page.locator('#strandFilter')).toBeVisible();
  await expect(page.locator('#outcomeSelect')).toBeVisible();
}

test.describe('Numera smoke learning flow', () => {
  test('launches session and provides guided instruction on incorrect answer', async ({ page }) => {
    await installDeterministicRandom(page, 501);
    await gotoApp(page);
    await startSession(page, { name: 'Smoke QA', grade: '5' });

    await expect(page.locator('#questionTitle')).toContainText('Grade 5');
    await expect(page.locator('#pictorialText')).not.toHaveText('-');
    await expect(page.locator('#symbolicExample')).not.toHaveText('-');

    await submitIntentionallyWrongAnswer(page);

    await expect(page.locator('#feedbackBox')).not.toHaveText('');
    await expect(page.locator('#remediationPanel')).toBeVisible();
    await expect(page.locator('#remediationStep h4')).toContainText('Step 1');

    await page.click('#nextStepBtn');
    await expect(page.locator('#remediationStep h4')).toContainText('Step 2');

    await page.click('#tryAgainBtn');
    await expect(page.locator('#answerInput')).toBeVisible();
  });

  test('supports filtering by strand and outcome in outcomes navigator', async ({ page }) => {
    await installDeterministicRandom(page, 703);
    await gotoApp(page);
    await startSession(page, { name: 'Filter QA', grade: '7' });
    await ensureOutcomesNavigatorVisible(page);

    await page.selectOption('#strandFilter', { index: 1 });
    const strandValue = await page.inputValue('#strandFilter');
    expect(strandValue).not.toBe('all');

    const outcomeOptions = page.locator('#outcomeSelect option');
    const optionCount = await outcomeOptions.count();
    expect(optionCount).toBeGreaterThan(1);

    const firstScoped = await outcomeOptions.nth(1).getAttribute('value');
    await page.selectOption('#outcomeSelect', String(firstScoped));
    await expect(page.locator('#outcomeSelect')).toHaveValue(String(firstScoped));
    await page.click('#nextBtn');

    await expect
      .poll(async () => (await page.locator('#activeOutcomePill').innerText()).includes(String(firstScoped)), { timeout: 8_000 })
      .toBeTruthy();
  });
});
