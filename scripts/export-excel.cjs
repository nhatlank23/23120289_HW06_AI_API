const fs = require('node:fs');
const path = require('node:path');
const ExcelJS = require('exceljs');
const { readCases } = require('./cases.cjs');

async function main() {
  const [input, output] = process.argv.slice(2);
  if (!input || !output || path.extname(output).toLowerCase() !== '.xlsx') {
    throw new Error('Usage: npm run excel -- <cases.json> <output.xlsx>');
  }
  const cases = readCases(input);
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Test Cases', { views: [{ state: 'frozen', ySplit: 1 }] });
  sheet.columns = [
    ['ID', 'id'], ['FR', 'frId'], ['Endpoint', 'endpoint'], ['Method', 'method'],
    ['Techniques', 'techniques'], ['Condition', 'conditionId'], ['Objective', 'objective'],
    ['References', 'references'], ['Preconditions', 'preconditions'], ['Request', 'request'],
    ['Steps', 'steps'], ['Expected', 'expected'], ['Priority', 'priority'],
    ['Origin', 'origin'], ['Audit', 'audit'], ['Execution', 'execution']
  ].map(([header, key]) => ({ header, key, width: ['id', 'frId', 'method', 'priority'].includes(key) ? 16 : 30 }));
  for (const testCase of cases) {
    sheet.addRow(Object.fromEntries(Object.entries(testCase).map(([key, value]) =>
      [key, typeof value === 'string' ? value : JSON.stringify(value)]
    )));
  }
  sheet.getRow(1).font = { bold: true };
  sheet.autoFilter = 'A1:P1';

  const summary = workbook.addWorksheet('Summary');
  summary.addRow(['Origin', 'Cases']);
  for (const origin of ['AI_GENERATED', 'AI_SUGGESTED', 'HUMAN_ADDED', 'DEMO']) {
    summary.addRow([origin, cases.filter(testCase => testCase.origin === origin).length]);
  }
  summary.addRow([]);
  summary.addRow(['Execution (excludes DEMO)', 'Cases']);
  for (const status of ['PASS', 'FAIL', 'BLOCKED', 'SKIPPED', 'NOT_RUN']) {
    summary.addRow([status, cases.filter(testCase => testCase.origin !== 'DEMO' && testCase.execution.status === status).length]);
  }
  summary.columns = [{ width: 36 }, { width: 15 }];
  fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
  await workbook.xlsx.writeFile(output);
  console.log('Exported ' + cases.length + ' case(s) to ' + output);
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
