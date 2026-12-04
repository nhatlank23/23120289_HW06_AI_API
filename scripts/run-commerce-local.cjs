const fs = require('node:fs');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { randomUUID } = require('node:crypto');
const net = require('node:net');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const raw = path.join(root, 'evidence', 'raw');
const backend = path.join(root, 'sut', 'eshop-sut', 'backend');
const port = 3000;

async function checkPort() {
  const probe = net.createServer();
  await new Promise((resolve, reject) => {
    probe.once('error', reject);
    probe.listen(port, () => probe.close(resolve));
  });
}

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
async function waitForSeed(server, file) {
  for (let elapsed = 0; elapsed < 10000; elapsed += 100) {
    if (server.exitCode !== null || server.signalCode !== null) throw Error('Local SUT exited');
    const log = fs.readFileSync(file, 'utf8');
    if (log.includes('Server is running') && log.includes('seeded')) {
      const r = await fetch('http://127.0.0.1:3000/api/products', {
        headers: { 'X-Student-Id': '23120289' }, signal: AbortSignal.timeout(1000)
      });
      if (r.ok && (await r.json()).length > 0) return;
    }
    await pause(100);
  }
  throw Error('Local SUT did not report seed readiness');
}

async function adminFixture(runtime) {
  const sqlite = require(path.join(backend, 'node_modules', 'sqlite3'));
  const db = new sqlite.Database(path.join(runtime, 'database.sqlite'), sqlite.OPEN_READONLY);
  try {
    const row = await new Promise((resolve, reject) => {
      db.get("SELECT email, password FROM users WHERE role = 'admin'", (err, row) => err ? reject(err) : resolve(row));
    });
    if (!row || !row.email || !row.password) throw Error('Local seed admin fixture missing');
    return { adminEmail: row.email, adminPassword: row.password };
  } finally {
    await new Promise((resolve, reject) => db.close(err => err ? reject(err) : resolve()));
  }
}

async function main() {
  const [fr, ...ids] = process.argv.slice(2);
  if (!['fr-07', 'fr-16'].includes(fr)) throw Error('Usage: node scripts/run-commerce-local.cjs fr-07|fr-16 [CASE_ID...]');
  const source = path.join(root, 'tests', 'postman', fr);
  await checkPort();
  fs.mkdirSync(raw, { recursive: true });
  const runtime = fs.mkdtempSync(path.join(raw, fr + '-runtime-'));
  console.log('Local fixture runtime: ' + runtime);
  for (const file of ['server.js', 'database.js']) fs.copyFileSync(path.join(backend, file), path.join(runtime, file));
  const collectionFile = path.join(runtime, 'selected.postman_collection.json');
  const collection = JSON.parse(fs.readFileSync(path.join(source, fr + '.postman_collection.json'), 'utf8'));
  if (ids.length) {
    const selected = collection.item.slice(1).filter(group => ids.includes(group.name));
    if (selected.length !== new Set(ids).size) throw Error('Unknown or unavailable case ID');
    collection.item = [collection.item[0], ...selected];
  }
  fs.writeFileSync(collectionFile, JSON.stringify(collection));
  const env = JSON.parse(fs.readFileSync(path.join(source, 'local.environment.template.json'), 'utf8'));
  const logFile = path.join(runtime, 'server.stdout.log');
  const out = fs.openSync(logFile, 'w');
  const err = fs.openSync(path.join(runtime, 'server.stderr.log'), 'w');
  let server;
  try {
    server = spawn(process.execPath, ['--require', path.join(__dirname, 'observe-fr04-headers.cjs'), 'server.js'], {
      cwd: runtime, windowsHide: true, stdio: ['ignore', out, err],
      env: { ...process.env, NODE_PATH: path.join(backend, 'node_modules'), HW06_FR04_CAPTURE: path.join(runtime, 'received-headers.ndjson') }
    });
    await waitForSeed(server, logFile);
    const values = { emailPrefix: 'hw06-' + randomUUID(), fixturePassword: 'DemoAa1!' + randomUUID(),
      ...(fr === 'fr-16' ? await adminFixture(runtime) : {}) };
    for (const variable of env.values) if (variable.key in values) variable.value = values[variable.key];
    const environment = path.join(runtime, 'fixture.postman_environment.json');
    fs.writeFileSync(environment, JSON.stringify(env));
    const command = spawn(process.execPath, [path.join(__dirname, 'run-newman.cjs'), '--collection', collectionFile, '--environment', environment], {
      cwd: root, windowsHide: true, stdio: 'inherit',
      env: { ...process.env, NO_PROXY: ['127.0.0.1', 'localhost', process.env.NO_PROXY].filter(Boolean).join(',') }
    });
    const [code, signal] = await once(command, 'exit');
    process.exitCode = code ?? 1;
    if (signal) console.error('Newman wrapper signal: ' + signal);
  } finally {
    if (server && server.exitCode === null && !server.killed) {
      const exited = once(server, 'exit');
      server.kill();
      await exited;
    }
    fs.closeSync(out);
    fs.closeSync(err);
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
