const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'sut', 'eshop-sut');
const { repository, sha } = require('../ci/sut-pin.json');

const git = (...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8' }).trim();

function verify() {
  if (!fs.existsSync(path.join(dir, '.git'))) throw Error('SUT checkout missing');
  if (git('rev-parse', 'HEAD') !== sha) throw Error('SUT SHA differs from the pin');
  git('diff', '--quiet', 'HEAD', '--');
  return sha;
}

function prepare() {
  if (!fs.existsSync(path.join(dir, '.git'))) {
    const existing = fs.existsSync(dir) && fs.readdirSync(dir).length > 0;
    if (existing) throw Error('SUT destination already contains files');
    fs.mkdirSync(dir, { recursive: true });
    git('init');
    git('fetch', '--depth=1', repository, sha);
    git('checkout', '--detach', 'FETCH_HEAD');
  }
  console.log('Verified SUT ' + verify());
}

if (require.main === module) {
  try { prepare(); } catch (error) { console.error(error.message); process.exitCode = 2; }
}

module.exports = { verify };
