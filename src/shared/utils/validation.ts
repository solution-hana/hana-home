/**
 * 한국 전화번호 형식 검사 (하이픈이 들어간 모양 기준)
 * - 휴대폰·지역번호·인터넷전화: 0XX-국번(3~4자리)-뒤 4자리
 * - 서울: 02-국번(3~4자리)-뒤 4자리
 * - 안심번호 등 앞자리가 네 자리인 번호: 050X-국번(3~4자리)-뒤 4자리
 * - 대표번호: 15XX·16XX·18XX-뒤 4자리
 */
const PHONE_REGEX =
  /^(02-[0-9]{3,4}-[0-9]{4}|0[13-9][0-9]-[0-9]{3,4}-[0-9]{4}|050[0-9]-[0-9]{3,4}-[0-9]{4}|1[568][0-9]{2}-[0-9]{4})$/;

export function isValidPhoneNumber(phone: string): boolean {
  if (!phone?.trim()) return false;
  return PHONE_REGEX.test(phone.trim());
}

// 앞자리(지역번호·통신사 번호) 뒤의 숫자를 '국번-뒤 4자리'로 끊는다. 8자리가 되면 4-4, 그 전에는 3-나머지.
function splitSubscriber(rest: string): string {
  if (rest.length <= 3) return rest;
  if (rest.length <= 7) return `${rest.slice(0, 3)}-${rest.slice(3)}`;
  return `${rest.slice(0, 4)}-${rest.slice(4, 8)}`;
}

/**
 * 입력값에서 숫자만 뽑아 전화번호 모양으로 하이픈을 넣는다.
 * 숫자만 보고 다시 만들기 때문에, 한 글자씩 입력하거나 지우는 도중에도 하이픈이 끝에 남지 않는다.
 * - 02-XXX-XXXX / 02-XXXX-XXXX
 * - 0XX-XXX-XXXX / 0XX-XXXX-XXXX (휴대폰, 지역번호, 070 등)
 * - 050X-XXX-XXXX / 050X-XXXX-XXXX
 * - 15XX-XXXX, 16XX-XXXX, 18XX-XXXX (대표번호)
 */
export function formatPhoneNumberInput(value: string): string {
  const digits = (value ?? '').replace(/\D/g, '');
  if (digits.length === 0) return '';

  // 대표번호: 4-4
  if (/^1[568]/.test(digits)) {
    const number = digits.slice(0, 8);
    return number.length <= 4 ? number : `${number.slice(0, 4)}-${number.slice(4)}`;
  }

  if (digits[0] !== '0') return digits.slice(0, 11);

  let areaLength = 3;
  if (digits.startsWith('02')) areaLength = 2;
  else if (digits.startsWith('050')) areaLength = 4;

  if (digits.length <= areaLength) return digits;

  const area = digits.slice(0, areaLength);
  const rest = digits.slice(areaLength, areaLength + 8);

  return `${area}-${splitSubscriber(rest)}`;
}

// 동·리(또는 도로명의 로·길, 종로1가 같은 가) 뒤에 번지 숫자가 있어야 한다. '산 12', '읍내리(안마을) 12'도 받는다.
// 숫자가 동네·길 이름의 일부면('팔복동3가', '중앙로12번길', '중앙로94나길') 번지로 보지 않는다.
const LOT_ADDRESS_REGEX = /[동리가로길]\s*(\([^)]*\)\s*)?(산\s*)?[0-9]+(?![0-9]|가|동|리|로|길|[가-힣]길)/;

// 주소 칸에 함께 적는 넓이·용량·층수('200평', '660㎡', '30kW', '3층'). 번지로 잘못 보지 않게 검사 전에 걷어 낸다.
const SIZE_TEXT_REGEX =
  /[0-9][0-9,.]*여?(평|층)|[0-9][0-9,.]*\s*여?\s*(평|㎡|m²|m2|kw)(?![가-힣a-z])/gi;

/**
 * 지붕이나 땅을 찾을 수 있게 번지까지 적은 주소인지 검사한다.
 * 시·군이나 읍·면·동까지만 적은 주소는 거절한다. 실제로 있는 번지인지는 확인하지 않는다.
 */
export function hasLotNumber(address: string): boolean {
  return LOT_ADDRESS_REGEX.test((address ?? '').replace(SIZE_TEXT_REGEX, '').trim());
}

/**
 * 이메일 로컬파트 + 도메인을 합쳐 이메일 포맷 검사
 * @param email - @ 앞쪽 로컬 파트
 * @param emailDomain - @ 뒤쪽 도메인 (예: naver.com, gmail.com)
 */
export function isValidEmailWithDomain(email: string, emailDomain: string): boolean {
  const local = (email ?? '').trim();
  const domain = (emailDomain ?? '').trim();
  if (!local || !domain) return false;

  const fullEmail = `${local}@${domain}`;
  // 일반적인 이메일 형식: 로컬@도메인 (RFC 5322 간소화)
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return EMAIL_REGEX.test(fullEmail);
}
