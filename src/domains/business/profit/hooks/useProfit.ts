import { ProfitValues } from '@/domains/business/profit/Profit';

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

  const weight = calcRecWeight(areaType.value, capacity);
  const smpRecRate = calcSmpRecRate(smpPrice, recPrice, weight);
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
