const { expect } = require('@playwright/test');

async function installDeterministicRandom(page, seed = 1337) {
  const safeSeed = Number.isFinite(Number(seed)) ? Math.floor(Number(seed)) : 1337;
  await page.addInitScript(({ initialSeed }) => {
    let state = (initialSeed >>> 0) || 1337;
    const modulus = 0x100000000;
    const multiplier = 1664525;
    const increment = 1013904223;
    Math.random = function seededRandom() {
      state = (multiplier * state + increment) % modulus;
      return state / modulus;
    };
  }, { initialSeed: safeSeed });
}

async function gotoApp(page, { qa = true } = {}) {
  const suffix = qa ? '/?qa=1' : '/';
  await page.goto(suffix);
  await expect(page.locator('#startBtn')).toBeVisible();
}

async function waitForQuestionReady(page) {
  await expect(page.locator('#activeOutcomePill')).toContainText('Outcome:');
  await expect(page.locator('#symbolicExample')).not.toHaveText('-');
}

async function startSession(page, { name = 'QA Learner', grade = '3' } = {}) {
  await page.fill('#studentName', name);
  await page.selectOption('#gradeSelect', String(grade));
  await page.click('#startBtn');
  await waitForQuestionReady(page);
}

function parseOutcomeId(outcomePillText) {
  const raw = String(outcomePillText || '').replace(/^Outcome:\s*/i, '').trim();
  return raw || '';
}

function parseStrandName(strandPillText) {
  const raw = String(strandPillText || '').replace(/^Strand:\s*/i, '').trim();
  return raw || '';
}

module.exports = {
  installDeterministicRandom,
  gotoApp,
  startSession,
  waitForQuestionReady,
  parseOutcomeId,
  parseStrandName
};
