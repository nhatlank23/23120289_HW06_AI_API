const fs = require('node:fs');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');
const { verify } = require('./prepare-ci-sut.cjs');

const root = path.resolve(__dirname, '..');
const raw = path.join(root, 'evidence', 'raw');
const modes = {
  'demo-pass': [
    ['fr-04', 'run-fr04-local.cjs', 'FR04-002'],
    ['fr-07', 'run-commerce-local.cjs', 'fr-07', 'FR07-001'],
    ['fr-16', 'run-commerce-local.cjs', 'fr-16', 'FR16-001']
  ],
  'demo-fail': [['fr-04', 'run-fr04-local.cjs', 'FR04-001']],
  regression: [
    ['fr-04', 'run-fr04-local.cjs'],
    ['fr-04-exploratory', 'run-fr04-local.cjs', '--exploratory'],
    ['fr-07', 'run-commerce-local.cjs', 'fr-07'],
    ['fr-16', 'run-commerce-local.cjs', 'fr-16']
  ]
};
const readJson = filename => JSON.parse(fs.readFileSync(filename, 'utf8'));
const writeJson = (filename, value) => fs.writeFileSync(filename, JSON.stringify(value, null, 2) + '\n');

function rawDirectory(output, marker) {
  const line = output.split(/\r?\n/).find(line => line.startsWith(marker));
  if (!line) throw Error('Runner output missing ' + marker.trim());
  const dir = fs.realpathSync(line.slice(marker.length).trim());
  if (path.dirname(dir) !== fs.realpathSync(raw)) throw Error('Unexpected evidence directory');
  return dir;
}

function publish(output, target) {
  const source = rawDirectory(output, 'Evidence: ');
  const runtime = rawDirectory(output, 'Local fixture runtime: ');
  const env = readJson(path.join(runtime, 'fixture.postman_environment.json'));
  const secrets = env.values.filter(v => v.key !== 'baseUrl').map(v => v.value).filter(Boolean);
  const protect = content => {
    if (secrets.some(value => content.includes(value)) ||
        /eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/.test(content)) {
      throw Error('Sensitive data detected in evidence');
    }
    return content;
  };
  const report = readJson(path.join(source, 'newman.json'));
  const meta = readJson(path.join(source, 'run.json'));
  const telemetry = fs.readFileSync(path.join(runtime, 'received-headers.ndjson'), 'utf8');
  const received = telemetry.trim().split(/\r?\n/).map(JSON.parse);
  const extra = received.length - report.run.executions.length;
  if (![0, 1].includes(extra) || !meta.allHeadersVerified || !received.every(r => r.studentId === '23120289')) {
    throw Error('Incomplete MSSV evidence');
  }
  const executions = report.run.executions.map((item, index) => {
    const server = received[extra + index];
    if (server.method !== item.request.method) throw Error('Newman/server request mismatch');
    return {
      name: item.item.name, method: server.method, url: 'http://127.0.0.1:3000' + server.path,
      status: item.response?.code ?? null, studentId: server.studentId,
      assertions: (item.assertions || []).map(a => ({ name: a.assertion, failed: !!a.error, skipped: !!a.skipped }))
    };
  });
  const summary = {
    generatedBy: 'Sanitized projection of real Newman results', newmanExitCode: meta.newmanExitCode,
    startedAt: meta.startedAt, finishedAt: meta.finishedAt, preflightRequests: extra,
    requests: executions.length, assertions: report.run.stats.assertions,
    failures: report.run.failures.map(f => ({ item: f.source?.name, kind: f.error.name, assertion: f.error.test ?? null })),
    executions
  };
  const exports = {
    'newman-sanitized.json': JSON.stringify(summary, null, 2) + '\n',
    'newman.html': fs.readFileSync(path.join(source, 'newman.html'), 'utf8'),
    'console.log': fs.readFileSync(path.join(source, 'console.log'), 'utf8'),
    'received-headers.ndjson': telemetry
  };
  for (const content of Object.values(exports)) protect(content);
  for (const [file, content] of Object.entries(exports)) fs.writeFileSync(path.join(target, file), content);
  return { requests: summary.requests, assertions: summary.assertions, failures: summary.failures,
    newmanExitCode: summary.newmanExitCode, preflightRequests: extra };
}

function main() {
  process.chdir(root);
  const mode = process.argv[2] || require('../ci/demo-profile.json').mode;
  if (!Object.hasOwn(modes, mode)) throw Error('Use demo-pass, demo-fail or regression');
  const sutSha = verify();
  const projectSha = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const base = path.resolve(process.env.CI_REPORT_DIR || path.join(raw, 'ci'));
  fs.mkdirSync(base, { recursive: true });
  const target = fs.mkdtempSync(path.join(base, mode + '-'));
  console.log('CI evidence: ' + target);
  const manifest = { mode, sutSha, projectSha, startedAt: new Date().toISOString(), runs: [] };
  for (const [label, runner, ...args] of modes[mode]) {
    const dir = path.join(target, label);
    fs.mkdirSync(dir);
    const result = spawnSync(process.execPath, [path.join(__dirname, runner), ...args], {
      encoding: 'utf8', windowsHide: true, maxBuffer: 1024 * 1024
    });
    const entry = { label, selected: args.filter(value => value.startsWith('FR')), exitCode: result.status };
    try {
      Object.assign(entry, publish(result.stdout || '', dir));
      if (![0, 1].includes(entry.newmanExitCode) || entry.exitCode !== entry.newmanExitCode) {
        throw Error('Unexpected runner/Newman exit code');
      }
    } catch (error) {
      entry.evidenceError = error.message;
      entry.launchError = result.error?.code ?? null;
    }
    manifest.runs.push(entry);
    console.log(label + ': exit ' + entry.exitCode + ', requests ' + (entry.requests ?? '?'));
  }
  manifest.exitCode = manifest.runs.some(run => run.evidenceError) ? 2 :
    manifest.runs.some(run => run.exitCode !== 0) ? 1 : 0;
  manifest.finishedAt = new Date().toISOString();
  writeJson(path.join(target, 'manifest.json'), manifest);
  process.exitCode = manifest.exitCode;
}

try { main(); } catch (error) { console.error(error.message); process.exitCode = 2; }
