import { Link as RouterLink } from 'react-router-dom';

import { PageGuide, PageGuideText } from '@/shared/components/common/PageGuide';

/**
 * 2027년 1월 1일부터 바뀌는 REC 제도 안내.
 * 근거: 「재생에너지 개발ㆍ이용ㆍ보급 촉진법」(법률 제21943호, 2026. 9. 15. 일부개정, 2027. 1. 1. 시행)
 *       제12조의14(계약시장제도), 부칙 제3조(공급인증서 발급 및 거래 관련 경과조치)
 * 원문 확인: 국가법령정보센터(law.go.kr) 2026-12-23, 2027-01-01.
 * REC를 받는 것을 전제로 쓴 쪽(발전사업, 수익 계산기)에 같이 넣는다.
 */
export const REC_BASIS_NOTE = '2026년 말까지 REC를 발급받은 발전소 기준';

export const REC_2027_TITLE = '2027년부터 새로 허가받는 발전소는 방식이 바뀝니다';

// 부칙 제3조 제3항은 짓는 날이 아니라 허가받은 날로 가른다. 예외를 '끝났습니다' 바로 뒤에 둔다.
export const REC_2027_TEXT =
  '공급인증서(REC)를 새로 발급받을 수 있는 기한은 2026년 12월 31일로 끝났습니다. ' +
  '다만 두 경우는 계속 발급받을 수 있습니다. ' +
  '하나는 그날까지 REC를 발급받은 발전소이고, ' +
  '다른 하나는 2027년 1월 1일 전에 전기사업 허가를 받고 정부 고시에 따라 인정받은 발전소입니다. ' +
  '2027년 1월 1일부터는 장기 고정가격계약 등을 맺는 계약시장제도 규정이 시행되고 있습니다. ' +
  '허가일과 설비 상태에 따라 달라지니 먼저 확인하세요.';

export const REC_2027_SOURCE =
  '근거: 「재생에너지 개발ㆍ이용ㆍ보급 촉진법」(법률 제21943호, 2027년 1월 1일 시행) 제12조의14, 부칙 제3조';

// 설비확인 신청 기한을 설비 종류별로 정리한 칼럼(주소는 scripts/routes.mjs 와 같아야 한다)
export const REC_2027_COLUMN_PATH = '/promotion/column/rps-facility-confirmation-deadline';

export const REC_2027_COLUMN_LABEL = 'RPS 설비확인 신청 기한 자세히 보기';

export default function RecNotice2027() {
  return (
    <PageGuide title={REC_2027_TITLE}>
      <PageGuideText>{REC_2027_TEXT}</PageGuideText>
      <PageGuideText>{REC_2027_SOURCE}</PageGuideText>
      <PageGuideText>
        <RouterLink to={REC_2027_COLUMN_PATH} style={{ textDecoration: 'underline', fontWeight: 600 }}>
          {REC_2027_COLUMN_LABEL}
        </RouterLink>
      </PageGuideText>
    </PageGuide>
  );
}
