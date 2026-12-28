import fs from 'node:fs';

import { transform } from 'esbuild';

/**
 * 견적문의 주소에 번지가 있는지 보는 검사(src/shared/utils/validation.ts 의 hasLotNumber) 시험.
 * 실행: node scripts/test-lot-address.mjs
 * 주소는 지어낸 것만 쓴다. 고객 주소를 넣지 않는다.
 */
const source = fs.readFileSync(new URL('../src/shared/utils/validation.ts', import.meta.url), 'utf8');
const { code } = await transform(source, { loader: 'ts', format: 'esm' });
const { hasLotNumber } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

const ACCEPT = [
  '충남 논산시 가나면 다라리 123-4',
  '충남 논산시 가나면 다라리123번지',
  '가나면 다라리 산 12-1',
  '가나면 다라리 산12',
  '가나면 다라리(안마을) 12',
  '가나시 다라동 77',
  '서울 가나구 다라동2가 12-3',
  '가나시 다라로 25',
  '가나시 다라대로12번길 5',
  '가나시 다라길 8-1 공장',
  '  가나면 다라리 5  ',
];
const REJECT = ['', '   ', '충남 논산시', '논산', '충남 논산시 가나면', '충남 논산시 가나면 다라리', '가나시 다라동 공장', '010-0000-0000', '100평 창고'];

let failed = 0;
const check = (ok, name) => {
  if (!ok) failed += 1;
  console.log(`${ok ? '통과' : '실패'} ${name}`);
};
for (const a of ACCEPT) check(hasLotNumber(a) === true, `받음: ${a.trim()}`);
for (const a of REJECT) check(hasLotNumber(a) === false, `거절: ${a.trim() || '(빈 값)'}`);
console.log(failed ? `실패 ${failed}건` : `모두 통과 ${ACCEPT.length + REJECT.length}건`);
process.exit(failed ? 1 : 0);
