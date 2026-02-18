async function submitIntentionallyWrongAnswer(page) {
  const choiceVisible = await page.locator('#choiceArea').isVisible().catch(() => false);
  if (choiceVisible) {
    const buttons = page.locator('#choiceGrid button');
    const count = await buttons.count();
    if (count > 0) {
      const texts = [];
      for (let i = 0; i < count; i += 1) {
        texts.push(String((await buttons.nth(i).innerText()) || '').trim());
      }
      const expected = await page.evaluate(() => {
        if (!window.__NUMERA_QA__ || typeof window.__NUMERA_QA__.getCurrentQuestion !== 'function') return '';
        const q = window.__NUMERA_QA__.getCurrentQuestion();
        return String((q && q.answer) || '').trim();
      });
      const normalize = (value) => String(value || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const expectedNorm = normalize(expected);
      let pickIndex = texts.findIndex((value) => normalize(value) !== expectedNorm);
      if (pickIndex < 0) pickIndex = count - 1;
      if (pickIndex < 0) pickIndex = 0;
      await buttons.nth(pickIndex).click();
      const submitVisible = await page.locator('#submitBtn').isVisible().catch(() => false);
      if (submitVisible) await page.click('#submitBtn');
      return;
    }
  }

  await page.fill('#answerInput', '999999');
  await page.click('#submitBtn');
}

module.exports = {
  submitIntentionallyWrongAnswer
};
