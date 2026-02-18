const { test, expect } = require('@playwright/test');
const { runAxe, summarizeViolations } = require('../helpers/axe');
const { installDeterministicRandom, gotoApp, startSession } = require('../helpers/session');

function byImpact(violations = []) {
  const buckets = { critical: [], serious: [], moderate: [], minor: [], unknown: [] };
  for (const violation of violations) {
    const key = violation.impact || 'unknown';
    if (!buckets[key]) buckets[key] = [];
    buckets[key].push(violation);
  }
  return buckets;
}

test.describe('Accessibility gate (WCAG 2.2 AA baseline)', () => {
  test('onboarding and in-session screens have no critical or serious violations', async ({ page }) => {
    await installDeterministicRandom(page, 9001);
    await gotoApp(page);

    const onboardingA11y = await runAxe(page);
    const onboardingBuckets = byImpact(onboardingA11y.violations);

    expect(onboardingBuckets.critical.length, `Onboarding critical issues:\n${summarizeViolations(onboardingBuckets.critical)}`).toBe(0);
    expect(onboardingBuckets.serious.length, `Onboarding serious issues:\n${summarizeViolations(onboardingBuckets.serious)}`).toBe(0);

    await startSession(page, { name: 'A11y QA', grade: '3' });
    const sessionA11y = await runAxe(page);
    const sessionBuckets = byImpact(sessionA11y.violations);

    expect(sessionBuckets.critical.length, `Session critical issues:\n${summarizeViolations(sessionBuckets.critical)}`).toBe(0);
    expect(sessionBuckets.serious.length, `Session serious issues:\n${summarizeViolations(sessionBuckets.serious)}`).toBe(0);
  });
});
