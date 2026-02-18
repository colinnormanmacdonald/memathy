#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const defaultPath = path.resolve(process.cwd(), 'qa/benchmark/competitor-scorecard-template.csv');
const filePath = path.resolve(process.cwd(), process.argv[2] || defaultPath);

if (!fs.existsSync(filePath)) {
  process.stderr.write(`CSV not found: ${filePath}\n`);
  process.exit(1);
}

const raw = fs.readFileSync(filePath, 'utf8').trim();
if (!raw) {
  process.stderr.write('CSV is empty.\n');
  process.exit(1);
}

const lines = raw.split(/\r?\n/).filter(Boolean);
const header = lines[0].split(',').map((col) => col.trim());
const rows = lines.slice(1).map((line) => {
  const cols = line.split(',');
  const row = {};
  header.forEach((key, index) => {
    row[key] = (cols[index] || '').trim();
  });
  return row;
});

const scoreFields = [
  'onboarding_speed_15',
  'feedback_quality_20',
  'personalization_quality_20',
  'outcomes_clarity_15',
  'accessibility_10',
  'device_consistency_10',
  'parent_teacher_value_10'
];

const byCompetitor = new Map();
rows.forEach((row) => {
  const name = row.competitor || 'Unknown';
  if (!byCompetitor.has(name)) {
    byCompetitor.set(name, { competitor: name, filledRows: 0, totalScore: 0, rowCount: 0 });
  }
  const bucket = byCompetitor.get(name);
  bucket.rowCount += 1;
  const score = scoreFields.reduce((sum, field) => {
    const value = Number(row[field]);
    return sum + (Number.isFinite(value) ? value : 0);
  }, 0);
  if (score > 0) {
    bucket.totalScore += score;
    bucket.filledRows += 1;
  }
});

const ranked = [...byCompetitor.values()]
  .map((item) => ({
    ...item,
    averageScore: item.filledRows ? item.totalScore / item.filledRows : 0
  }))
  .sort((a, b) => b.averageScore - a.averageScore);

process.stdout.write('Competitor ranking (weighted total / 100)\n');
ranked.forEach((item, index) => {
  const avg = item.averageScore.toFixed(2);
  process.stdout.write(`${index + 1}. ${item.competitor}: ${avg} (scored rows: ${item.filledRows}/${item.rowCount})\n`);
});
