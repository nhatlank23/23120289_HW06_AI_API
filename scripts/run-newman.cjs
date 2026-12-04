const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { parseArgs } = require('node:util');

const root = path.resolve(__dirname, '..');
const { values } = parseArgs({ options: {
  demo: { type: 'boolean' },
  collection: { type: 'string' },
  environment: { type: 'string' },
  data: { type: 'string' }
} });
if (values.demo && (values.collection || values.environment || values.data)) {
  throw new Error('--demo uses the fixed local smoke collection and environment');
}
if (!values.demo && (!values.collection || !values.environment)) {
  throw new Error('Usage: npm run report -- --collection <json> --environment <json> [--data <json-or-csv>]');
}
const collection = path.resolve(values.collection || path.join(root, 'tests/postman/demo/smoke.postman_collection.json'));
const environment = path.resolve(values.environment || path.join(root, 'tests/postman/local.environment.template.json'));
const data = values.data && path.resolve(values.data);
for (const file of [collection, environment, ...(data ? [data] : [])]) fs.accessSync(file, fs.constants.R_OK);

const evidenceRoot = path.join(root, values.demo ? 'evidence/wp1' : 'evidence/raw');
fs.mkdirSync(evidenceRoot, { recursive: true });
const output = fs.mkdtempSync(path.join(evidenceRoot, (values.demo ? 'smoke-' : 'newman-')));
const reportJson = path.join(output, 'newman.json');
const reportHtml = path.join(output, 'newman.html');
const args = [
  require.resolve('newman/bin/newman.js'), 'run', collection, '-e', environment,
  '--working-dir', root, '--no-insecure-file-read',
  '--reporters', 'cli,json,htmlextra',
  '--reporter-json-export', reportJson,
  '--reporter-htmlextra-export', reportHtml,
  '--reporter-htmlextra-skipSensitiveData',
  '--timeout-request', '5000', '--timeout', '120000', '--color', 'off'
];
if (data) args.push('--iteration-data', data);
const startedAt = new Date().toISOString();
const log = fs.openSync(path.join(output, 'console.log'), 'w');
let result;
try {
  result = spawnSync(process.execPath, args, { cwd: root, stdio: ['ignore', log, log], windowsHide: true, timeout: 130000 });
} finally {
  fs.closeSync(log);
}
let report;
if (fs.existsSync(reportJson)) report = JSON.parse(fs.readFileSync(reportJson, 'utf8'));
const executions = report?.run?.executions || [];
const headers = executions.map(execution => {
  const matching = (execution.request?.header || []).filter(header =>
    header.key.toLowerCase() === 'x-student-id' && !header.disabled);
  return {
    item: execution.item.name,
    status: execution.response?.code ?? null,
    studentIdPresent: matching.length === 1 && matching[0].value === '23120289'
  };
});
const allHeadersVerified = headers.length > 0 && headers.every(record => record.studentIdPresent);
const htmlPresent = fs.existsSync(reportHtml) && fs.statSync(reportHtml).size > 0;
const exitCode = result.status || (result.status === null || !allHeadersVerified || !htmlPresent ? 1 : 0);
fs.writeFileSync(path.join(output, 'run.json'), JSON.stringify({
  kind: values.demo ? 'FRAMEWORK_VALIDATION' : 'NEWMAN',
  startedAt, finishedAt: new Date().toISOString(),
  newman: require('newman/package.json').version,
  reporter: require('newman-reporter-htmlextra/package.json').version,
  collection: path.relative(root, collection), environment: path.relative(root, environment),
  data: data ? path.relative(root, data) : null,
  newmanExitCode: result.status, exitCode, signal: result.signal,
  error: result.error?.message ?? null, htmlPresent, allHeadersVerified, headers,
  stats: report?.run?.stats ?? null
}, null, 2) + '\n');
console.log('Evidence: ' + output);
if (values.demo) process.stdout.write(fs.readFileSync(path.join(output, 'console.log'), 'utf8'));
process.exitCode = exitCode;
