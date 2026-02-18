const fs = require('fs');

const axePath = require.resolve('axe-core/axe.min.js');
const axeSource = fs.readFileSync(axePath, 'utf8');

async function runAxe(page, context = null) {
  await page.addScriptTag({ content: axeSource });
  return page.evaluate(async ({ contextArg }) => {
    const options = {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag22aa']
      }
    };
    const result = contextArg ? await window.axe.run(contextArg, options) : await window.axe.run(document, options);
    return {
      url: window.location.href,
      violations: result.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        helpUrl: violation.helpUrl,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          failureSummary: node.failureSummary
        }))
      }))
    };
  }, { contextArg: context == null ? null : context });
}

function summarizeViolations(violations = []) {
  return violations
    .map((violation) => {
      const targets = violation.nodes
        .slice(0, 2)
        .map((node) => node.target.join(' > '))
        .join('; ');
      return `${violation.impact || 'unknown'} | ${violation.id} | ${targets}`;
    })
    .join('\n');
}

module.exports = {
  runAxe,
  summarizeViolations
};
