# WP6.5 — Pseudocode draft cho sinh viên review

```text
prepare(spec, context, target, student_id, count, output_folder)
  require supported literal METHOD/path, 8-digit MSSV, count in 1..200
  read source text, locate exactly one matching route, keep line numbers
  save route, source paths + SHA256, target count and provenance in packet

agent_generate(packet)
  analyze route + business/SRS sources into located facts and applicability
  derive domain partitions and boundaries from defined constraints
  derive state/setup/read-back checks where stated
  assess SEC-01..07 and documented response fields
  keep unknown expected values null, record reason
  consolidate distinct scenarios; report target deficits, do not pad
  save analysis and drafts
  separately review each draft against source and save reason + correction
  record interaction metadata and original prompt/output references

build(packet, analysis, drafts, reviews)
  re-hash input files and re-check literal route
  validate located facts and required applicability matrix
  detect repeated conditions and identical normalized request/scenario
  require SPEC_DEFINED references for present oracles
  record missing-oracle cases and reject a VALID label without an oracle
  create canonical baseline with human PENDING and execution NOT_RUN
  append reviewed step corrections to a separate candidate with history
  verify schema and write JSON, Excel, coverage, review sheet and AI audit
  publish artifact directory only after successful export

human checkpoints
  A: confirm sources, applicability and oracle decisions
  B: review each case and record own reasoning
  C: design own additional cases
  D: review real execution evidence from separate runner
```

Đây là bản nháp kỹ thuật luồng đã chạy. Sinh viên đối chiếu với generate.cjs, sửa nếu quyết định thiết kế khác, tự trình bày/pseudocode cuối và giải thích trong bài.
