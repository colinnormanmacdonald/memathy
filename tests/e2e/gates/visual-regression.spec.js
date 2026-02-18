const { test, expect } = require('@playwright/test');
const { installDeterministicRandom, gotoApp, startSession } = require('../helpers/session');

async function stabilizeVisuals(page) {
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        transition-duration: 0s !important;
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        caret-color: transparent !important;
      }
    `
  });
}

test.describe('Visual regression gate', () => {
  test('onboarding dashboard remains visually stable', async ({ page }) => {
    await installDeterministicRandom(page, 777);
    await gotoApp(page);
    await stabilizeVisuals(page);

    await expect(page).toHaveScreenshot('onboarding-dashboard.png', {
      fullPage: true
    });
  });

  test('active learning screen remains visually stable', async ({ page }) => {
    await installDeterministicRandom(page, 778);
    await gotoApp(page);
    await startSession(page, { name: 'Visual QA', grade: '2' });
    await stabilizeVisuals(page);

    await expect(page).toHaveScreenshot('learning-screen-grade2.png', {
      fullPage: true
    });
  });
});
