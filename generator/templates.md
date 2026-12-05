# Agent stage templates

- analysis.json: {"summary":"...","facts":[{"id":"F1","kind":"SPEC_DEFINED","claim":"...","source":"spec","line":118}],"coverage":{"DOMAIN":{"applicability":"APPLICABLE","reason":"..."}},"security":{"SEC-01":{"applicability":"NOT_APPLICABLE","reason":"..."}}}. Thêm đủ DOMAIN, STATE_TRANSITION, SECURITY, SCHEMA và SEC-01–07. applicability hợp lệ APPLICABLE / NOT_SPECIFIED / NOT_APPLICABLE. Dùng context cho file bổ sung.
- draft.json: array có một record cho mỗi ca: conditionId, scenario (phân biệt setup hoặc chuyển trạng thái), objective, techniques, factIds, oracleFactIds, preconditions, request (headers/path/query/body theo canonical), steps, expected (httpStatus, response, state, unknownReason nếu status null), priority tùy chọn. Dùng token placeholder, không secrets. Thiếu oracle phải ghi rõ, không chèn expected từ source implementation.
- review.json: mỗi conditionId có status (VALID/INVALID/INCOMPLETE), reason, correction và steps (mảng bước bổ sung, có thể rỗng). Ghi một review độc lập theo case ID điều kiện, không điền quyết định sinh viên.
- interaction.json: tool, timestamp (giờ thật hoặc UNKNOWN), promptRef, outputRef, provenance (AI_AGENT hoặc UNKNOWN), các ghi chú tùy chọn.

Dùng [mẫu đã kiểm chứng](validation/) để đối chiếu giá trị thực của mỗi file.
