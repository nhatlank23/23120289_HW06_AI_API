const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const Excel = require('exceljs');
const { readCases } = require('../scripts/cases.cjs');

const read = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const save = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
const invoke = args => spawnSync(process.execPath, ['generator/generate.cjs', ...args], { encoding: 'utf8' });

async function runChecks() {
  process.chdir(path.resolve(__dirname, '..'));
  const report = { observedAt: new Date().toISOString(), positive: [], negative: [] };
  for (const fr of ['fr-04','fr-07','fr-16']) {
    const dir = path.join('generator', 'validation', fr);
    const out = path.join(dir, 'artifacts');
    const packet = read(path.join(dir, 'packet.json'));
    const baseline = readCases(path.join(out,'baseline.json'));
    const candidate = readCases(path.join(out,'candidate.json'));
    const coverage = read(path.join(out,'coverage.json'));
    const audit = read(path.join(out,'audit-findings.json'));
    const changes = read(path.join(out,'correction-history.json'));
    assert.equal(baseline.length, packet.count);
    assert.equal(audit.length, packet.count);
    assert.equal(new Set(baseline.map(c => c.conditionId)).size, baseline.length);
    assert.deepEqual(candidate.map(c => c.id), baseline.map(c => c.id));
    const known = structuredClone(baseline);
    for (const change of changes) {
      const record = known.find(c => c.id === change.caseId);
      assert.deepEqual(record.steps, change.original);
      record.steps = change.corrected;
    }
    assert.deepEqual(candidate, known);
    assert.equal(coverage.missingOracles.length, 1);
    assert.equal(coverage.techniques.SCHEMA.applicability,'NOT_SPECIFIED');
    assert.equal(Object.keys(coverage.security).length, 7);
    const book = new Excel.Workbook();
    await book.xlsx.readFile(path.join(out,'test-cases.xlsx'));
    const sh = book.getWorksheet('Test Cases');
    assert.equal(sh.rowCount, baseline.length + 1);
    for (const [index,c] of baseline.entries()) {
      assert.equal(c.audit.status, 'PENDING');
      assert.equal(candidate[index].audit.status, 'PENDING');
      assert.equal(c.execution.status, 'NOT_RUN');
      assert.equal(c.origin, 'AI_GENERATED');
      assert.equal(sh.getCell(index+2,1).value,c.id);
      assert.deepEqual(JSON.parse(sh.getCell(index+2,8).value), c.references);
      assert.deepEqual(JSON.parse(sh.getCell(index+2,12).value), c.expected);
    }
    const worksheet = fs.readFileSync(path.join(out,'human-review.md'),'utf8');
    assert.equal((worksheet.match(/\| PENDING \| PENDING \|/g)||[]).length, baseline.length);
    assert.equal(read(path.join(out,'ai-audit.json')).humanReview,'PENDING');
    report.positive.push({ fr,cases:baseline.length,missingOracles:coverage.missingOracles.length,
      corrections:changes.length,workbookRows:sh.rowCount-1,humanReview:'PENDING',execution:'NOT_RUN' });
  }
  const root = path.join('evidence','raw','wp6-negative');
  fs.mkdirSync(root,{recursive:true});
  const testDir = fs.mkdtempSync(path.join(root,'check-'));
  const valid = ['prepare','--spec','sut/eshop-sut/api_specification.md','--context','sut/eshop-sut/README.md'];
  const fail = (name, args, re) => {
    const run = invoke(args);
    assert.equal(run.status, 1, name);
    assert.match(run.stderr,re,name);
    report.negative.push({name,exitCode:run.status,message:run.stderr.trim()});
  };
  fail('Unsupported route',[...valid,'--target','DELETE /api/cart','--student-id','23120289','--count','6','--output',path.join(testDir,'target')],/supported literal/);
  fail('Invalid MSSV',[...valid,'--target','POST /api/cart','--student-id','x','--count','6','--output',path.join(testDir,'student')],/eight digits/);
  fail('Invalid count',[...valid,'--target','POST /api/cart','--student-id','23120289','--count','0','--output',path.join(testDir,'count')],/1..200/);
  const fixture = path.join('generator','validation','fr-07');
  const attempt = (name, change, pattern) => {
    const output = path.join(testDir,name);
    fs.mkdirSync(output);
    for (const f of ['packet','analysis','draft','review','interaction']) fs.copyFileSync(path.join(fixture,f+'.json'),path.join(output,f+'.json'));
    change(output);
    fail(name,['build','--output',output],pattern);
    assert(!fs.existsSync(path.join(output,'artifacts')));
  };
  const modify = (dir,file,fn) => {
    const full = path.join(dir,file+'.json');
    const content=read(full); fn(content); save(full,content);
  };
  attempt('Count mismatch',d=>modify(d,'draft',a=>a.pop()),/match target/);
  attempt('Duplicate scenario',d=>modify(d,'draft',a=>{a[1].scenario=a[0].scenario;a[1].request=a[0].request;}),/Duplicate request and scenario/);
  attempt('Missing source',d=>modify(d,'draft',a=>{a[0].factIds=['MISSING'];}),/Untraced case/);
  attempt('Oracle from observation only',d=>modify(d,'draft',a=>{a[0].oracleFactIds=['U-Q'];a[0].factIds.push('U-Q');}),/lacks specification source/);
  attempt('Undocumented expectation marked valid',d=>modify(d,'review',a=>{a.at(-1).status='VALID';}),/Missing oracle cannot be marked VALID/);
  attempt('Stale input hash',d=>modify(d,'packet',a=>{a.sources.spec.sha256='invalid';}),/Source changed since prepare/);
  fail('No overwriting completed run',['build','--output',fixture],/Artifacts already exist/);
  const discovered = read(path.join('generator','validation','skill-discovery.json'));
  assert(discovered.scope.some(s=>s.name==='api-test-generator-orchestrator'&&s.enabled));
  report.discovery = { method:'skills/list',enabled:true,scope:'repo' };
  const output = process.argv[2];
  if (output) save(output,report);
  console.log('Validated ' + report.positive.length + ' builds, ' + report.negative.length + ' rejected invalid commands, and repo-scope discovery.');
}

runChecks().catch(error => { console.error(error.message); process.exitCode = 1; });
