const fs = require('node:fs');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { randomUUID } = require('node:crypto');
const net = require('node:net');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const backend = path.join(root, 'sut', 'eshop-sut', 'backend');
const raw = path.join(root, 'evidence', 'raw');
const original = path.join(root, 'tests', 'postman', 'fr-04');
const port = 3000;

async function checkPort() {
  const probe = net.createServer();
  await new Promise((resolve, reject) => {
    probe.once('error', reject);
    probe.listen(port, () => probe.close(resolve));
  });
}

async function waitForSeed(server, file) {
  for (let elapsed = 0; elapsed < 10000; elapsed += 100) {
    if (server.exitCode !== null || server.signalCode !== null) throw Error('Local SUT exited');
    const log = fs.readFileSync(file, 'utf8');
    if (log.includes('Server is running') && log.includes('seeded')) {
      try {
        const response = await fetch('http://127.0.0.1:3000/api/products', {
          headers: { 'X-Student-Id': '23120289' }, signal: AbortSignal.timeout(1000)
        });
        if (response.ok && Array.isArray(await response.json())) return;
      } catch {}
    }
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw Error('Local SUT did not report seed completion');
}

async function main() {
  await checkPort();
  fs.mkdirSync(raw, { recursive: true });
  const runtime = fs.mkdtempSync(path.join(raw, 'fr04-runtime-'));
  console.log('Local fixture runtime: ' + runtime);
  for (const file of ['server.js', 'database.js']) {
    fs.copyFileSync(path.join(backend, file), path.join(runtime, file));
  }
  const args = process.argv.slice(2);
  const exploratory = args[0] === '--exploratory';
  const ids = exploratory ? args.slice(1) : args;
  const source = path.join(original, exploratory ? 'fr-04-exploratory.postman_collection.json' : 'fr-04.postman_collection.json');
  let collection = source;
  if (ids.length) {
    const selected = JSON.parse(fs.readFileSync(source, 'utf8'));
    const groups = selected.item.slice(1, -1).filter(group => ids.includes(group.name));
    if (groups.length !== new Set(ids).size) throw Error('Unknown or unsupported FR-04 case ID');
    selected.item = [selected.item[0], ...groups, selected.item.at(-1)];
    collection = path.join(runtime, 'selected.postman_collection.json');
    fs.writeFileSync(collection, JSON.stringify(selected));
  }
  const env = JSON.parse(fs.readFileSync(path.join(original, 'local.environment.template.json'), 'utf8'));
  const fixture = randomUUID();
  const values = { emailA: 'fr04-a-' + fixture + '@example.test', emailB: 'fr04-b-' + fixture + '@example.test', fixturePassword: 'DemoAa1!' + randomUUID() };
  for (const variable of env.values) if (variable.key in values) variable.value = values[variable.key];
  const environment = path.join(runtime, 'fixture.postman_environment.json');
  fs.writeFileSync(environment, JSON.stringify(env));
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
    const command = spawn(process.execPath, [path.join(__dirname, 'run-newman.cjs'), '--collection', collection, '--environment', environment], {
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
