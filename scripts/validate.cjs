const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { readCases } = require('./cases.cjs');

const root = path.resolve(__dirname, '..');
const selectedFile = process.argv[2];
if (selectedFile) {
  console.log('Validated ' + readCases(selectedFile).length + ' case(s).');
  process.exit(0);
}

const fixture = readCases(path.join(root, 'tests/framework/demo-cases.json'));
assert.equal(fixture.length, 1);
assert.equal(fixture[0].origin, 'DEMO');

const skills = path.join(root, '.agents', 'skills');
const names = [
  'api-spec-analyzer', 'api-test-generator', 'api-test-reviewer',
  'postman-test-builder', 'api-test-executor', 'ai-audit-logger'
];
for (const name of names) {
  const entry = path.join(skills, name, 'SKILL.md');
  const markdown = fs.readFileSync(entry, 'utf8');
  const metadata = /^---\r?\nname: ([a-z0-9-]{1,64})\r?\ndescription: ([^\r\n]+)\r?\n---\r?\n/.exec(markdown);
  assert.equal(metadata?.[1], name, 'Skill metadata: ' + name);
  for (const link of markdown.matchAll(/\]\((\.\.[^)]+)\)/g)) {
    assert(fs.existsSync(path.resolve(path.dirname(entry), link[1])), name + ': ' + link[1]);
  }
}

const collection = require('../tests/postman/demo/smoke.postman_collection.json');
const environment = require('../tests/postman/local.environment.template.json');
assert.equal(collection.info.schema, 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json');
assert.equal(collection.item[0].item[0].request.method, 'GET');
assert.equal(environment.values.find(variable => variable.key === 'baseUrl').value, 'http://127.0.0.1:3000');
for (const event of [...collection.event, ...collection.item[0].item[0].event]) {
  new (require('node:vm').Script)(event.script.exec.join('\n'));
}
console.log('Validated 6 skill entries and their links, canonical demo and Postman demo scripts.');
