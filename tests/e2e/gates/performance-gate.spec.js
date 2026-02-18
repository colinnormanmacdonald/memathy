const { test, expect } = require('@playwright/test');
const { installDeterministicRandom, gotoApp, startSession } = require('../helpers/session');
const { installVitalsCapture, readVitals } = require('../helpers/vitals');
const { submitIntentionallyWrongAnswer } = require('../helpers/answer');

const budgets = {
  lcp: 2500,
  cls: 0.1,
  inp: 350
};

test.describe('Core Web Vitals gate', () => {
  test('meets LCP, CLS, and INP budgets in a core learning flow', async ({ page }) => {
    await installVitalsCapture(page);
    await installDeterministicRandom(page, 4444);
    await gotoApp(page);
    await startSession(page, { name: 'Perf QA', grade: '4' });

    for (let i = 0; i < 3; i += 1) {
      await submitIntentionallyWrongAnswer(page);
      await expect(page.locator('#remediationPanel')).toBeVisible();
      await page.click('#tryAgainBtn');
      await page.click('#nextBtn');
    }

    await page.waitForTimeout(600);
    const vitals = await readVitals(page);

    if (vitals.lcpSupported) {
      expect(vitals.lcp, `LCP exceeded budget: ${vitals.lcp}ms > ${budgets.lcp}ms`).toBeLessThanOrEqual(budgets.lcp);
    }

    if (vitals.clsSupported) {
      expect(vitals.cls, `CLS exceeded budget: ${vitals.cls} > ${budgets.cls}`).toBeLessThanOrEqual(budgets.cls);
    }

    if (vitals.inpSupported) {
      expect(vitals.inp, `INP exceeded budget: ${vitals.inp}ms > ${budgets.inp}ms`).toBeLessThanOrEqual(budgets.inp);
    }
  });
});
