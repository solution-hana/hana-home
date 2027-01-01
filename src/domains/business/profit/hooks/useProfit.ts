import { ProfitValues } from '@/domains/business/profit/Profit';

/**
 * 새로 시작하는 발전소의 판매 단가(원/kWh, 장기계약 기준).
 * 1차 출처로 확인된 값만 넣는다. 확인 전에는 null 로 두며, 그동안 계산기는 이 경우의 결과를 보여 주지 않는다.
 */
export const NEW_PLANT_CONTRACT_PRICE: number | null = 146.92;

/**
 * 위 단가의 뜻(화면에 같이 적는다).
 * 2026년 1차 입찰 낙찰평균가 146.92원/kWh(SMP+1REC). 공단 공지 7166 첨부 1의 1쪽(광고 담당이 2026-12-30 원문 확인).
 * 2027년 계약시장 가격은 아직 공고되지 않았으므로 참고값이다. REC 가중치는 곱하지 않는다. 자가용 PPA 계산에는 쓰지 않는다.
 */
export const NEW_PLANT_CONTRACT_PRICE_NOTE =
  '참고 단가는 2026년 제1차 태양광 고정가격계약 경쟁입찰의 낙찰평균가 146.92원/kWh(SMP+1REC 기준, 출처: 한국에너지공단 재생에너지센터)입니다. ' +
  '2027년 계약시장 가격은 아직 공고되지 않았습니다. ' +
  '실제 단가는 입찰에서 뽑혀 계약할 때 정해지므로 아래 결과는 어림값입니다. ' +
  'REC 가중치는 곱하지 않으며, 자가용 PPA에는 이 계산이 맞지 않습니다.';

export const calcProfit = async (values: ProfitValues): Promise<{
  generationTime: number;
  rateOfReturn: number;
  monthlyProfit: number;
  annualProfit: number;
} | undefined> => {
  const {
    // 사업지유형
    areaType,
    // 설치용량
    capacity,
    // SMP 가격
    smpPrice,
    // REC 가격
    recPrice,
    // 공사비
    constructionCost,
    // 발전 시간
    generationTime,
  } = values;

  if (areaType.value !== 'land' && areaType.value !== 'building') return undefined;

  let smpRecRate: number;
  if (values.plantType === 'new') {
    // 새로 시작하는 발전소: 현물(SMP·REC)이 아니라 장기계약 기준 단가로 계산한다. 확인된 단가가 없으면 계산하지 않는다.
    if (NEW_PLANT_CONTRACT_PRICE === null) return undefined;
    smpRecRate = NEW_PLANT_CONTRACT_PRICE;
  } else {
    const weight = calcRecWeight(areaType.value, capacity);
    smpRecRate = calcSmpRecRate(smpPrice, recPrice, weight);
  }
  const annualProfit = calcAnnualProfit(generationTime, smpRecRate, capacity);
  const rateOfReturn = calcRateOfReturn(annualProfit, capacity, constructionCost);
  const monthlyProfit = annualProfit / 12;

  return {
    generationTime,
    rateOfReturn,
    monthlyProfit,
    annualProfit,
  };
}

/**
 * 태양광 REC 가중치.
 * 출처: 「신·재생에너지 공급의무화제도 및 연료 혼합의무화제도 관리·운영지침」 별표 2 및 비고 제4호
 *       (기후에너지환경부고시 제2026-233호, 시행 2026. 9. 18. — 국가법령정보센터 원문 2026-12-21 확인)
 * 가중치는 전체 용량에 대해 부여하되, 용량 구간별 가중치를 용량 비율로 합산하고 소수점 넷째 자리에서 절사한다.
 * - 일반부지(토지): 100kW 미만 1.2 / 100kW부터 1.0 / 3,000kW 초과부터 0.8
 * - 건축물 등 기존 시설물(건물): 3,000kW 이하 1.5 / 3,000kW 초과부터 1.0
 * 임야(0.5)·수상·자가용 설비는 이 계산기에서 다루지 않는다.
 */
export const calcRecWeight = (type: 'land' | 'building', capacity: number) => {
  if (!(capacity > 0)) return type === 'land' ? 1.2 : 1.5;

  let weight: number;

  if (type === 'land') {
    if (capacity < 100) {
      weight = 1.2;
    } else if (capacity <= 3000) {
      weight = (99.999 * 1.2 + (capacity - 99.999) * 1.0) / capacity;
    } else {
      weight = (99.999 * 1.2 + 2900.001 * 1.0 + (capacity - 3000) * 0.8) / capacity;
    }
  } else {
    weight = capacity <= 3000
      ? 1.5
      : (3000 * 1.5 + (capacity - 3000) * 1.0) / capacity;
  }

  // 소수점 넷째 자리에서 절사 (부동소수 오차로 한 자리 내려가지 않게 보정)
  return Math.floor(weight * 1000 + 1e-9) / 1000;
}

// SMP + REC * 가중치
const calcSmpRecRate = (smpPrice: number, recPrice: number, weight: number) => {
  return smpPrice + recPrice * weight;
}

// 연간 수익금 계산
const calcAnnualProfit = (generationTime: number, calcSmpRecRate: number, capacity: number) => {
  return generationTime * calcSmpRecRate * capacity * 365;
}

// 수익률 계산
const calcRateOfReturn = (annualProfit: number, capacity: number, constructionCost: number) => {
  return (annualProfit / (capacity * constructionCost)) * 100;
}
