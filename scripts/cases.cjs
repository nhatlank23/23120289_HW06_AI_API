const fs = require('node:fs');
const path = require('node:path');
const Ajv = require('ajv');

const root = path.resolve(__dirname, '..');
const schema = require('../tests/framework/test-cases.schema.json');
const check = new Ajv({ allErrors: true, strict: true, strictRequired: false }).compile(schema);

function readCases(input) {
  const cases = JSON.parse(fs.readFileSync(input, 'utf8').replace(/^\uFEFF/, ''));
  if (!check(cases)) {
    throw new Error(check.errors.map(error => error.instancePath + ' ' + error.message).join('\n'));
  }
  const ids = new Set();
  for (const testCase of cases) {
    if (ids.has(testCase.id)) throw new Error('Duplicate case ID: ' + testCase.id);
    ids.add(testCase.id);
    if (testCase.request.body.mode === 'multipart') {
      const dataRoot = fs.realpathSync(path.join(root, 'tests/data'));
      const file = fs.realpathSync(path.resolve(root, testCase.request.body.fileRef));
      const relativeFile = path.relative(dataRoot, file);
      if (!relativeFile || relativeFile.startsWith('..' + path.sep) ||
          relativeFile === '..' || path.isAbsolute(relativeFile) || !fs.statSync(file).isFile()) {
        throw new Error('File fixture must be under tests/data: ' + testCase.id);
      }
    }
  }
  return cases;
}

module.exports = { readCases };
