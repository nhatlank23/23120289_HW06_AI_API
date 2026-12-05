const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { parseArgs } = require('node:util');
const { execFileSync } = require('node:child_process');
const { readCases } = require('../scripts/cases.cjs');

const targets = {
  'PUT /api/users/me': 'FR-04',
  'POST /api/cart': 'FR-07',
  'POST /api/admin/import-products': 'FR-16'
};
const techniques = ['DOMAIN', 'STATE_TRANSITION', 'SECURITY', 'SCHEMA'];
const kinds = ['SPEC_DEFINED', 'CODE_OBSERVED', 'ASSUMPTION', 'UNKNOWN'];
const tags = ['APPLICABLE', 'NOT_SPECIFIED', 'NOT_APPLICABLE'];
const read = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const save = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
const present = value => typeof value === 'string' && value.trim().length > 0;

function check(value, message) {
  if (!value) throw Error(message);
}

function source(file) {
  const data = fs.readFileSync(file);
  return { file: path.relative(process.cwd(), path.resolve(file)).replaceAll(path.sep, '/'),
    sha256: crypto.createHash('sha256').update(data).digest('hex'),
    lines: data.toString('utf8').replace(/^\uFEFF/, '').split(/\r?\n/) };
}

function extract(list, target) {
  const hits = list.flatMap((line, index) =>
    line.includes(target) && /^[\s\-_*]*Endpoint\b/i.test(line) ? [index] : []);
  // Match the literal method/path as a token. No endpoint prefix matching.
  const exact = hits.filter(index => {
    const line = list[index];
    const following = line[line.indexOf(target) + target.length];
    return !following || /[\s`*]/.test(following);
  });
  check(exact.length === 1, 'Target endpoint declaration must appear exactly once');
  const endpoint = exact[0];
  let start = endpoint;
  while (start > 0 && !/^#{1,6} /.test(list[start])) start--;
  let end = endpoint + 1;
  while (end < list.length && !/^#{1,6} /.test(list[end])) end++;
  return { line: endpoint + 1, section: list.slice(start, end).map((line, index) => [start + index + 1, line]) };
}

function prepare(args, destination) {
  check(present(args.spec) && Object.hasOwn(targets, args.target), 'Expected spec and supported literal method/path');
  check(/^\d{8}$/.test(args['student-id'] || ''), 'Student ID must contain exactly eight digits');
  check(/^\d+$/.test(args.count || '') && Number(args.count) >= 1 && Number(args.count) <= 200, 'Target count must be in 1..200');
  const spec = source(args.spec), context = args.context ? source(args.context) : null;
  const route = extract(spec.lines, args.target);
  const { lines: specLines, ...specRef } = spec;
  const contextRef = context ? { file: context.file, sha256: context.sha256 } : null;
  const packet = { target: args.target, frId: targets[args.target], studentId: args['student-id'],
    count: Number(args.count), preparedAt: new Date().toISOString(),
    sources: { spec: specRef, context: contextRef }, route };
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.mkdirSync(destination);
  save(path.join(destination, 'packet.json'), packet);
  console.log('Prepared ' + packet.target + ' for ' + packet.count + ' cases');
}

function ordered(value) {
  if (Array.isArray(value)) return value.map(ordered);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, ordered(value[key])]));
  }
  return value;
}

function build(destination) {
  const loaded = name => read(path.join(destination, name + '.json'));
  const packet = loaded('packet');
  const analysis = loaded('analysis');
  const draft = loaded('draft');
  const review = loaded('review');
  const interaction = loaded('interaction');
  check(Object.hasOwn(targets, packet.target) && targets[packet.target] === packet.frId &&
    /^\d{8}$/.test(packet.studentId) && Number.isInteger(packet.count) &&
    packet.count >= 1 && packet.count <= 200, 'Invalid packet target or metadata');
  const files = Object.fromEntries(Object.entries(packet.sources).filter(([, val]) => val).map(([key, val]) => {
    const current = source(val.file);
    check(current.sha256 === val.sha256, 'Source changed since prepare: ' + key);
    return [key, current];
  }));
  check(JSON.stringify(extract(files.spec.lines, packet.target)) === JSON.stringify(packet.route), 'Prepared route mismatch');
  check(present(analysis.summary) && Array.isArray(analysis.facts) && analysis.facts.length &&
    analysis.coverage && analysis.security, 'Analysis missing summary, facts, coverage or security');
  for (const t of techniques) {
    check(tags.includes(analysis.coverage[t]?.applicability) && present(analysis.coverage[t].reason), 'Missing applicability for ' + t);
  }
  for (let i = 1; i <= 7; i++) {
    const id = 'SEC-0' + i;
    check(tags.includes(analysis.security[id]?.applicability) && present(analysis.security[id].reason), 'Missing assessment for ' + id);
  }
  const facts = new Map();
  for (const fact of analysis.facts) {
    const file = files[fact.source];
    check(present(fact.id) && !facts.has(fact.id) && kinds.includes(fact.kind) && present(fact.claim) &&
      Number.isInteger(fact.line) && fact.line >= 1 && present(file?.lines[fact.line - 1]), 'Invalid or duplicate located fact');
    facts.set(fact.id, fact);
  }
  check(Array.isArray(draft) && draft.length === packet.count, 'Draft count must match target exactly');
  check(Array.isArray(review) && review.length === draft.length, 'Each draft requires one independent review');
  check(present(interaction.tool) && present(interaction.timestamp) && present(interaction.promptRef) &&
    present(interaction.outputRef) && ['UNKNOWN','AI_AGENT'].includes(interaction.provenance), 'Incomplete AI Audit provenance');
  const records = new Map();
  for (const row of review) {
    check(present(row.conditionId) && !records.has(row.conditionId) &&
      ['VALID', 'INVALID', 'INCOMPLETE'].includes(row.status) && present(row.reason) &&
      present(row.correction) && Array.isArray(row.steps) && row.steps.every(present), 'Invalid or duplicate review');
    records.set(row.conditionId, row);
  }
  const keys = new Set(), signatures = new Set();
  const [method, endpoint] = packet.target.split(' ');
  const missingOracles = [];
  const baseline = draft.map((item, index) => {
    const id = packet.frId.replace('-', '') + '-' + String(index + 1).padStart(3, '0');
    const conditionKey = String(item.conditionId ?? '').trim().toLowerCase();
    check(conditionKey && !keys.has(conditionKey) && present(item.scenario) && present(item.objective), 'Invalid or duplicate condition ' + item.conditionId);
    keys.add(conditionKey);
    check(Array.isArray(item.techniques) && item.techniques.every(t => analysis.coverage[t]?.applicability === 'APPLICABLE'), 'Case includes unsupported technique ' + id);
    check(Array.isArray(item.factIds) && item.factIds.length && item.factIds.every(k => facts.has(k)), 'Untraced case ' + id);
    const referenced = item.factIds.map(k => facts.get(k));
    const expected = item.expected;
    check(expected && ['httpStatus', 'response', 'state'].every(field => Object.hasOwn(expected, field)), 'Malformed expected result ' + id);
    const hasOracle = expected.httpStatus !== null || expected.response !== null || expected.state !== null;
    const audit = records.get(item.conditionId);
    check(audit, 'Missing review for ' + item.conditionId);
    if (hasOracle) {
      check(Array.isArray(item.oracleFactIds) && item.oracleFactIds.length &&
        item.oracleFactIds.every(k => item.factIds.includes(k) && facts.get(k)?.kind === 'SPEC_DEFINED'), 'Oracle lacks specification source ' + id);
    } else {
      check(audit.status !== 'VALID' && present(expected.unknownReason), 'Missing oracle cannot be marked VALID ' + id);
      missingOracles.push(id);
    }
    const request = { headers: { 'X-Student-Id': packet.studentId, ...item.request?.headers },
      path: item.request?.path || {}, query: item.request?.query || {}, body: item.request?.body };
    check(request.headers['X-Student-Id'] === packet.studentId &&
      Object.keys(request.headers).filter(k => k.toLowerCase() === 'x-student-id').length === 1, 'Mismatched student header ' + id);
    const signature = JSON.stringify(ordered({ scenario: item.scenario.trim().toLowerCase(), request }));
    check(!signatures.has(signature), 'Duplicate request and scenario for ' + id);
    signatures.add(signature);
    return { id, frId: packet.frId, endpoint, method, techniques: item.techniques,
      conditionId: item.conditionId, objective: item.objective,
      references: referenced.map(f => ({ kind: f.kind, source: files[f.source].file + ':' + f.line + ' — ' + f.claim })),
      preconditions: item.preconditions, request, steps: item.steps, expected,
      priority: item.priority ?? 'MEDIUM', origin: 'AI_GENERATED',
      audit: { status: 'PENDING' }, execution: { status: 'NOT_RUN' } };
  });
  const coverage = Object.fromEntries(techniques.map(t => [t, { ...analysis.coverage[t],
    caseIds: baseline.filter(c => c.techniques.includes(t)).map(c => c.id) }]));
  for (const [name, entry] of Object.entries(coverage)) {
    check(entry.applicability !== 'APPLICABLE' || entry.caseIds.length, 'Applicable technique has no cases: ' + name);
  }
  const corrections = [];
  const candidate = baseline.map(c => {
    const reviewed = records.get(c.conditionId);
    if (!reviewed.steps.length) return structuredClone(c);
    const fixedSteps = [...c.steps, ...reviewed.steps];
    corrections.push({ caseId: c.id, field: 'steps', original: c.steps, corrected: fixedSteps,
      reason: reviewed.reason, evidence: c.references });
    return { ...structuredClone(c), steps: fixedSteps };
  });
  const target = path.join(destination, 'artifacts');
  check(!fs.existsSync(target), 'Artifacts already exist; choose a new output run');
  const staging = fs.mkdtempSync(path.join(destination, '.artifacts-'));
  for (const [name, obj] of [
    ['api-analysis', analysis], ['baseline', baseline], ['candidate', candidate], ['coverage', { techniques: coverage, security: analysis.security, missingOracles }],
    ['audit-findings', review], ['correction-history', corrections],
    ['ai-audit', { ...interaction, target: packet.target, preparedAt: packet.preparedAt,
      builtAt: new Date().toISOString(), humanReview: 'PENDING', sources: packet.sources }]
  ]) save(path.join(staging, name + '.json'), obj);
  for (const file of ['baseline.json','candidate.json']) readCases(path.join(staging, file));
  const worksheet = ['# Human review — ' + packet.target, '',
    'Gate A: verify sources/oracles. Gate B: decide per case and record reasons. Gate C: student extension. Gate D: approve actual execution evidence.', '',
    '| ID | Objective | AI suggestion | Reason | Proposed correction | Decision | Human reasoning |',
    '|---|---|---|---|---|---|---|'];
  for (const c of baseline) {
    const a = records.get(c.conditionId);
    worksheet.push('| ' + [c.id,c.objective,a.status,a.reason,a.correction,'PENDING','PENDING']
      .map(v => v.replaceAll('|', '\\|').replaceAll(/\r?\n/g, ' ')).join(' | ') + ' |');
  }
  fs.writeFileSync(path.join(staging,'human-review.md'), worksheet.join('\n') + '\n');
  execFileSync(process.execPath, [path.resolve(__dirname,'../scripts/export-excel.cjs'),
    path.join(staging,'baseline.json'), path.join(staging,'test-cases.xlsx')], { stdio: 'inherit' });
  fs.renameSync(staging, target);
  console.log('Verified and exported ' + baseline.length + ' cases; ' + missingOracles.length + ' unresolved');
}

try {
  const [mode, ...argv] = process.argv.slice(2);
  const options = { output: {type:'string'} };
  if (mode === 'prepare') Object.assign(options, Object.fromEntries(
    ['spec','context','target','student-id','count'].map(k => [k,{type:'string'}])));
  check(mode === 'prepare' || mode === 'build', 'Use prepare or build');
  const { values } = parseArgs({ args:argv, options });
  check(present(values.output), 'Required --output');
  const destination = path.resolve(values.output);
  if (mode === 'prepare') prepare(values, destination);
  else build(destination);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
