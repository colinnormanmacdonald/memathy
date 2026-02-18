const { test, expect } = require('@playwright/test');
const { installDeterministicRandom, gotoApp } = require('../helpers/session');

test.describe('Curriculum integrity gate', () => {
  test('question bank passes quick outcome-alignment audit', async ({ page }) => {
    await installDeterministicRandom(page, 2602);
    await gotoApp(page, { qa: true });

    const hasHooks = await page.evaluate(() => Boolean(window.__NUMERA_QA__ && typeof window.__NUMERA_QA__.runQuestionBankAudit === 'function'));
    expect(hasHooks).toBeTruthy();

    const report = await page.evaluate(() =>
      window.__NUMERA_QA__.runQuestionBankAudit({
        mode: 'quick',
        strictLeakCheck: true,
        samplesPerTemplate: 1,
        maxAttempts: 12,
        maxIssues: 120
      })
    );

    expect(report && report.summary).toBeTruthy();
    expect(report.summary.generatedQuestions).toBeGreaterThan(0);
    expect(report.summary.expectedOutcomes).toBeGreaterThan(0);
    expect(report.summary.coverageRatio).toBe(1);

    const reasons = (report.issues || [])
      .slice(0, 8)
      .map((issue) => {
        const context = issue.template
          ? `${issue.template.grade} ${issue.template.outcome} ${issue.template.concept}`
          : issue.outcome || issue.type;
        return `${context}: ${(issue.reasons || []).join('; ')}`;
      })
      .join('\n');

    expect(report.summary.failedQuestions, `Curriculum audit failures:\n${reasons}`).toBe(0);
    expect(report.summary.issueCount, `Curriculum coverage issues:\n${reasons}`).toBe(0);
  });

  test('Grade 1-2 sampled missing-number items use ? and not x', async ({ page }) => {
    await installDeterministicRandom(page, 2603);
    await gotoApp(page, { qa: true });

    const sample = await page.evaluate(() => {
      const all = [];
      [
        { grade: 1, outcome: '1-PR1' },
        { grade: 2, outcome: '2-PR1' }
      ].forEach(({ grade, outcome }) => {
        const rows = window.__NUMERA_QA__.sampleQuestionVariants({ grade, outcome, count: 24, maxAttempts: 12 });
        rows.forEach((row) => {
          if (row && row.question && row.question.concept === 'equation_one_step') all.push(row.question);
        });
      });
      return all;
    });

    expect(Array.isArray(sample)).toBeTruthy();
    expect(sample.length).toBeGreaterThan(0);

    for (const item of sample) {
      const combined = `${item.symbolic || ''} ${item.pictorial || ''}`;
      expect(combined.includes('?')).toBeTruthy();
      expect(/\bsolve\s+for\s+x\b/i.test(combined)).toBeFalsy();
    }
  });
});
