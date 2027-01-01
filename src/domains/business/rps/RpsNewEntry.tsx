import { Text } from '@chakra-ui/react';

import { PageGuide, PageGuideText } from '@/shared/components/common/PageGuide';

import { NEW_PLANT_CONTRACT_PRICE } from '@/domains/business/profit/hooks/useProfit';

/**
 * 2027년 1월 1일부터 발전사업허가를 새로 받는 분께 먼저 보여 주는 안내.
 * 새로 시작하는 발전소는 REC가 나오지 않으므로, REC 거래 설명(아래)보다 장기 고정가격 계약을 먼저 말한다.
 * 사실 근거: 광고 담당이 2026-12-30 원문으로 확인해 보낸 내용만 썼다.
 */
export default function RpsNewEntry() {
  return (
    <PageGuide title="새로 시작하는 분은 입찰을 거쳐 장기 고정가격으로 계약합니다">
      <PageGuideText>
        2027년 1월 1일부터 발전사업허가를 새로 받는 곳은 REC가 나오지 않아 현물시장에 팔 수 없습니다.
        입찰에서 뽑혀야 한전과 장기 고정가격으로 계약합니다.
      </PageGuideText>
      <Text fontSize={{ base: 'xs', md: 'sm' }} color="gray.600" wordBreak="keep-all">
        2026년 12월 31일까지 허가를 받았다면 적용이 다를 수 있으니 문의해 주세요.
      </Text>
      {NEW_PLANT_CONTRACT_PRICE !== null && (
        <PageGuideText>
          참고로 2026년 제1차 태양광 고정가격계약 경쟁입찰의 낙찰평균가는 {NEW_PLANT_CONTRACT_PRICE}원/kWh(SMP+1REC 기준)였습니다
          (출처: 한국에너지공단 재생에너지센터). 2027년 계약시장 가격은 아직 공고되지 않았습니다.
        </PageGuideText>
      )}
      <PageGuideText>
        아래의 SMP·REC 수익 구조와 REC 가중치 설명은 2026년 말까지 REC를 발급받은 발전소에 해당하는 내용입니다.
      </PageGuideText>
    </PageGuide>
  );
}
