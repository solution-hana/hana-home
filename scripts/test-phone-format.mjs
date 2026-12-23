import fs from 'node:fs';

import { transform } from 'esbuild';

/**
 * 전화번호 입력 모양(src/shared/utils/validation.ts) 시험.
 * 실행: node scripts/test-phone-format.mjs
 * 숫자는 0으로 채운 가짜만 쓴다. 진짜 번호를 넣지 않는다.
 */
const source = fs.readFileSync(new URL('../src/shared/utils/validation.ts', import.meta.url), 'utf8');
const { code } = await transform(source, { loader: 'ts', format: 'esm' });
const { formatPhoneNumberInput, isValidPhoneNumber } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

// [설명, 누르는 숫자, 다 눌렀을 때 모양]
const ACCEPT = [
  ['휴대폰 11자리', '01000000000', '010-0000-0000'],
  ['옛 휴대폰 10자리(01X)', '0110000000', '011-000-0000'],
  ['지역번호 10자리', '0630000000', '063-000-0000'],
  ['지역번호 11자리', '06300000000', '063-0000-0000'],
  ['서울 9자리', '020000000', '02-000-0000'],
  ['서울 10자리', '0200000000', '02-0000-0000'],
  ['인터넷전화 070 11자리', '07000000000', '070-0000-0000'],
  ['앞자리 네 자리(050X) 11자리', '05000000000', '0500-000-0000'],
  ['앞자리 네 자리(050X) 12자리', '050000000000', '0500-0000-0000'],
  ['대표번호 15XX', '15000000', '1500-0000'],
  ['대표번호 16XX', '16000000', '1600-0000'],
  ['대표번호 18XX', '18000000', '1800-0000'],
];

// 다 눌러도 받으면 안 되는 것
const REJECT = [
  ['너무 짧음', '0100000'],
  ['지역번호 뒤가 6자리', '063000000'],
  ['0으로 시작하지 않는 일반 숫자', '12345678'],
  ['빈 값', ''],
];

let failed = 0;
const check = (ok, name) => {
  if (!ok) failed += 1;
  console.log(ok ? '맞음' : '틀림', name);
};

// 도중 모양: 하이픈으로 시작·끝나지 않고, 하이픈이 겹치지 않고, 숫자가 사라지지 않는다
const cleanShape = (text, digits) => !/^-|-$|--/.test(text) && text.replace(/\D/g, '') === digits;

for (const [name, keys, expected] of ACCEPT) {
  let value = '';
  let shapeOk = true;

  // 한 글자씩 입력
  for (let i = 0; i < keys.length; i += 1) {
    value = formatPhoneNumberInput(value + keys[i]);
    shapeOk = shapeOk && cleanShape(value, keys.slice(0, i + 1));
  }

  check(value === expected && isValidPhoneNumber(value), `${name}: 입력 끝 모양 ${expected} · 받음`);
  check(shapeOk, `${name}: 입력 도중 하이픈 정상`);

  // 한 글자씩 지움(맨 끝 글자를 지운 뒤 다시 모양을 잡는다)
  let eraseOk = true;
  let digitsLeft = keys;

  while (value.length > 0) {
    const cut = value.slice(0, -1);
    value = formatPhoneNumberInput(cut);
    digitsLeft = cut.replace(/\D/g, '');
    eraseOk = eraseOk && cleanShape(value, digitsLeft);
  }

  check(eraseOk, `${name}: 지우는 도중 하이픈 정상`);

  // 한꺼번에 붙여 넣기(하이픈·공백이 섞여 있어도 같은 결과)
  check(formatPhoneNumberInput(` ${expected.replace(/-/g, ' - ')} `) === expected, `${name}: 붙여 넣기`);
}

// 넘치게 눌러도 자릿수를 넘지 않는다
check(formatPhoneNumberInput('010000000000000') === '010-0000-0000', '휴대폰: 더 눌러도 11자리에서 멈춤');
check(formatPhoneNumberInput('02000000000000') === '02-0000-0000', '서울: 더 눌러도 10자리에서 멈춤');
check(formatPhoneNumberInput('150000000000') === '1500-0000', '대표번호: 더 눌러도 8자리에서 멈춤');

for (const [name, keys] of REJECT) {
  check(!isValidPhoneNumber(formatPhoneNumberInput(keys)), `${name}: 받지 않음`);
}

console.log('틀림 수', failed);
process.exit(failed > 0 ? 1 : 0);
