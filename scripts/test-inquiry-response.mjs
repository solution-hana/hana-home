import assert from 'node:assert/strict';
import fs from 'node:fs';

import { transform } from 'esbuild';

/**
 * 문의 접수 응답 판정(src/domains/support/hooks/inquiryResponse.ts) 시험.
 * 실행: node scripts/test-inquiry-response.mjs  (실제 서버로는 아무것도 보내지 않는다)
 */
const source = fs.readFileSync(new URL('../src/domains/support/hooks/inquiryResponse.ts', import.meta.url), 'utf8');
const { code } = await transform(source, { loader: 'ts', format: 'esm' });
const { readInquiryResponse } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

const fake = (status, body) => ({
  ok: status >= 200 && status < 300,
  status,
  text: async () => (typeof body === 'string' ? body : JSON.stringify(body)),
});

const cases = [
  ['200 정상(id 있음) → 성공', fake(200, { id: 'x' }), true],
  ['200 본문 없음 → 성공', fake(200, ''), true],
  ['200 JSON 아님 → 성공', fake(200, 'OK'), true],
  ['500 JSON → 실패', fake(500, { message: 'boom' }), false],
  ['500 본문 없음 → 실패', fake(500, ''), false],
  ['400 JSON → 실패', fake(400, { error: 'bad' }), false],
  ['429 → 실패', fake(429, { message: 'too many' }), false],
  ['200 인데 error 있음 → 실패', fake(200, { error: { message: 'x' } }), false],
  ['200 인데 statusCode 422 → 실패', fake(200, { statusCode: 422, message: 'x' }), false],
  ['200 인데 success false → 실패', fake(200, { success: false }), false],
  ['200 이고 error 가 null → 성공', fake(200, { data: { id: 'x' }, error: null }), true],
];

let failed = 0;

for (const [name, response, shouldPass] of cases) {
  let passed = true;

  try {
    await readInquiryResponse(response);
  } catch {
    passed = false;
  }

  try {
    assert.equal(passed, shouldPass);
    console.log('맞음', name);
  } catch {
    failed += 1;
    console.log('틀림', name);
  }
}

// 네트워크 끊김: fetch 가 던지면 readInquiryResponse 까지 오지 않고 그대로 오류가 된다(react-query 가 onError 로 보낸다)
await assert.rejects(async () => {
  const response = await Promise.reject(new TypeError('Failed to fetch'));
  return readInquiryResponse(response);
});
console.log('맞음', '네트워크 끊김 → 실패');

if (failed > 0) {
  console.log('틀림 수', failed);
  process.exit(1);
}
