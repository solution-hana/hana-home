import { useEffect, useState } from 'react';

import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, createListCollection, Flex, Grid, Heading, SimpleGrid, Text } from '@chakra-ui/react';

import { RecMonthlyItem } from '@/types/rec';
import { SmpDailyWeightedSummary } from '@/types/smp';

import { calcProfit, NEW_PLANT_CONTRACT_PRICE, NEW_PLANT_CONTRACT_PRICE_NOTE } from '@/domains/business/profit/hooks/useProfit';
import { ProfitConditon } from '@/domains/business/profit/ProfitConditon';
import { ProfitAnalysis } from '@/domains/business/profit/ProfitAnalysis';

import { useWeeklySmp } from '@/shared/hooks/useSmp';
import { useMonthlyRec } from '@/shared/hooks/useRec';
import { formatManUnit } from '@/shared/utils/number';
import { useAddressToLocation } from '@/shared/hooks/useMap';
import { Impactor } from '@/shared/components/common/Impactor';
import RecNotice2027 from '@/shared/components/common/RecNotice2027';
import { PageGuide, PageGuideText } from '@/shared/components/common/PageGuide';

const areaType = createListCollection({
  items: [
    { value: 'land', label: '토지' },
    { value: 'building', label: '건물' },
  ]
});

/** 새로 시작하는 분(new) / 이미 발전소가 있는 분(existing). 고르기 전에는 null */
export type PlantType = 'new' | 'existing' | null;

export interface ProfitValues {
  plantType: PlantType;
  address: string;
  areaType: { value: string; label: string };
  capacity: number;
  constructionCost: number;
  recPrice: number;
  smpPrice: number;
  loanRate: number;
  loanInterestRate: number;
  generationTime: number;
  rateOfReturn: number;
  monthlyProfit: number;
  annualProfit: number;
  latitude: number;
  longitude: number;
  roadAddress: string;
  jibunAddress: string;
}

const initialValues: ProfitValues = {
  plantType: null,
  address: '',
  areaType: areaType.items[0],
  capacity: 0,
  // 공사비 (고정값)
  constructionCost: 1100000,
  // REC 가격 (실시간)
  recPrice: 0,
  // SMP 가격 (실시간)
  smpPrice: 0,
  // 대출 비율 (미사용)
  loanRate: 0,
  // 대출 이자율 (미사용)
  loanInterestRate: 0,
  // 발전 시간 (고정값)
  generationTime: 3.6,
  // 수익률
  rateOfReturn: 0,
  // 월간 수익
  monthlyProfit: 0,
  // 연간 수익
  annualProfit: 0,
  // 좌표
  latitude: 37.5665,
  longitude: 126.9780,
  roadAddress: '',
  jibunAddress: '',
}

const PLANT_TYPE_OPTIONS: { value: Exclude<PlantType, null>; title: string; desc: string }[] = [
  { value: 'new', title: '새로 시작하는 분', desc: '2027년 1월 1일부터 허가를 새로 받아 발전소를 지으려는 분. 장기계약 기준 단가로 계산합니다.' },
  { value: 'existing', title: '이미 발전소가 있는 분', desc: '2026년 말까지 REC를 발급받은 발전소. SMP와 REC 현물 시세로 계산합니다. 고정가격계약을 맺은 발전소는 계약서의 단가로 보세요.' },
];

export default function ProfitCalculator() {
  const [values, setValues] = useState(initialValues);

  // 주간 SMP 데이터
  const { data: weeklySmpData } = useWeeklySmp() as { data: SmpDailyWeightedSummary[] };
  
  // 월간 REC 데이터
  const { data: monthlyRecData } = useMonthlyRec() as { data: RecMonthlyItem[] };

  // 마운트 시 초기값 설정
  useEffect(() => {
    setValues(initialValues);
  }, []);

  // SMP·REC 데이터 로드 시 가격 반영
  useEffect(() => {
    if (weeklySmpData?.length && monthlyRecData?.length) {
      setValues((prev) => ({
        ...prev,
        smpPrice: weeklySmpData[weeklySmpData.length - 1].totalWeightedAvg,
        recPrice: monthlyRecData[0].unifiedAvgPrice / 1000,
      }));
    }
  }, [weeklySmpData, monthlyRecData]);

  // 값 변경 핸들러
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: name === 'capacity' ? (value === '' ? 0 : Number(value)) : value,
    }));
  };

  // 사업지유형 변경 핸들러
  const handleAreaTypeChange = (item: { value: string; label: string }) => {
    setValues((prev) => ({ ...prev, areaType: item }));
  };

  // 주소 좌표 조회 훅
  const { mutateAsync: addressToLocation, isPending: isAddressToLocationPending } = useAddressToLocation();
  
  // 주소 좌표 조회 핸들러
  const handleAddressToLocation = async (address: string) => {
    const data = await addressToLocation(address);
    setValues((prev) => ({
      ...prev,
      longitude: data.longitude,
      latitude: data.latitude,
      roadAddress: data.roadAddress ?? '',
      jibunAddress: data.jibunAddress ?? '',
    }));
  }

  // 수익 계산 핸들러
  const handleCalculateProfit = async (address: string) => {
    // 계산을 시작할 때 고른 쪽. 조회가 끝나기 전에 고르기가 바뀌면 결과를 넣지 않는다
    const startedType = values.plantType;

    // 주소 좌표 조회
    await handleAddressToLocation(address);

    // 예상 수익 계산
    const result = await calcProfit(values);

    if (result) {
      setValues((prev) => (prev.plantType !== startedType ? prev : {
        ...prev,
        generationTime: result.generationTime ?? 0,
        rateOfReturn: result.rateOfReturn ?? 0,
        monthlyProfit: Number(formatManUnit(result.monthlyProfit ?? 0)),
        annualProfit: Number(formatManUnit(result.annualProfit ?? 0)),
      }));
    }
  }

  return (
    <Flex 
      mb={12}
      mt={12}
      gap={6}
      width="100%"
      height="auto"
      maxW="960px"
      borderRadius="lg"
      overflow="hidden"
      direction="column"
      position="relative"
      p={{ base: 0, md: 12 }}
    >
      <Impactor direction="bottom" once>
        <Box px={{ base: 6, md: 8 }}>
          <Heading
            as='h1'
            mb={4}
            size="5xl"
            color="gray.800"
            lineHeight="1.35"
            fontWeight="semibold"
          >
            예상 수익계산기
          </Heading>
          <Text
            fontSize={{ base: 'sm', md: 'md' }}
            color="gray.600"
          >
            발전소 운영 데이터를 기반으로 예상 발전량과 수익을 지금 바로 확인해보세요.
          </Text>
        </Box>
      </Impactor>

      <RecNotice2027 />

      {/* 먼저 고르기: 새로 시작하는 분과 이미 발전소가 있는 분은 판매 단가 기준이 다르다 */}
      <Box px={4}>
        <Text mb={3} fontSize={{ base: 'md', md: 'lg' }} fontWeight="700" color="gray.800">
          먼저 골라 주세요
        </Text>
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={3}>
          {PLANT_TYPE_OPTIONS.map((option) => {
            const selected = values.plantType === option.value;
            return (
              <Button
                key={option.value}
                h="auto"
                py={4}
                px={5}
                display="block"
                textAlign="left"
                whiteSpace="normal"
                variant="outline"
                borderWidth="2px"
                borderColor={selected ? 'orange.500' : 'gray.300'}
                bg={selected ? 'orange.50' : 'white'}
                aria-pressed={selected}
                disabled={isAddressToLocationPending}
                onClick={() => setValues((prev) => ({ ...initialValues, smpPrice: prev.smpPrice, recPrice: prev.recPrice, plantType: option.value }))}
              >
                <Text fontSize="lg" fontWeight="800" color="gray.900">{option.title}</Text>
                <Text mt={1} fontSize="sm" fontWeight="500" color="gray.600" wordBreak="keep-all">{option.desc}</Text>
              </Button>
            );
          })}
        </SimpleGrid>
      </Box>

      {values.plantType === 'new' && NEW_PLANT_CONTRACT_PRICE === null && (
        <PageGuide title="새로 시작하는 발전소의 단가는 확인하고 있습니다">
          <PageGuideText>
            새로 시작하는 발전소는 현물시장의 SMP·REC 시세가 아니라 장기계약 기준 단가로 계산해야 합니다.
            기준 단가를 확인하는 중이어서 지금은 이 경우의 계산 결과를 보여 드리지 않습니다.
          </PageGuideText>
          <PageGuideText>
            주소를 남겨 주시면 현장에 맞춰 계산해 안내합니다.{' '}
            <Text asChild color="orange.600" fontWeight="700" textDecoration="underline">
              <RouterLink to="/support/inquiry">문의 남기기</RouterLink>
            </Text>
          </PageGuideText>
        </PageGuide>
      )}

      {values.plantType === 'new' && NEW_PLANT_CONTRACT_PRICE !== null && (
        <PageGuide title="새로 시작하는 발전소는 장기계약 기준 단가로 계산합니다">
          <PageGuideText>{NEW_PLANT_CONTRACT_PRICE_NOTE}</PageGuideText>
        </PageGuide>
      )}

      {(values.plantType === 'existing' || (values.plantType === 'new' && NEW_PLANT_CONTRACT_PRICE !== null)) && (
      <Grid
          p={4}
          width="100%"
          gap={{ base: 4, md: 8 }}
          templateColumns="1fr"
        >
          <Impactor direction="bottom" once delay={1.0}>
            <ProfitConditon 
              areaType={areaType} 
              values={values} 
              onChange={handleChange} 
              onAreaTypeChange={handleAreaTypeChange} 
              onCalculateProfit={handleCalculateProfit} 
              isPending={isAddressToLocationPending}
            />
          </Impactor>
          <Impactor direction="bottom" once delay={1.5}>
            <ProfitAnalysis values={values} />
          </Impactor>
        </Grid>
      )}

      {values.plantType !== null && (
        <Text px={{ base: 6, md: 8 }} fontSize={{ base: 'xs', md: 'sm' }} color="gray.600" wordBreak="keep-all">
          ※ 결과는 하루 발전시간을 3.6시간으로 가정한 값이며, 세금과 비용을 빼기 전입니다.
        </Text>
      )}

      <PageGuide title="이 계산기가 계산하는 방법">
        <PageGuideText>
          이 쪽은 태양광 발전소를 지었을 때 전기를 팔아 생기는 수익을 미리 어림해 보는 곳입니다.
          설치 주소와 사업지 유형(토지·건물), 설치 용량(kW)을 넣으면 월 평균 수익금과 연 평균 수익금, 수익률이 나옵니다.
        </PageGuideText>
        <PageGuideText>
          계산 기준은 이렇습니다. 연 수익금은 하루 발전시간 3.6시간 × 설치 용량 × 365일 × 판매 단가로 구합니다.
          판매 단가는 SMP(계통한계가격)에 REC(공급인증서) 단가와 REC 가중치를 곱한 값을 더한 것입니다.
          이 계산은 '이미 발전소가 있는 분'을 골랐을 때의 것으로, REC를 발급받는 발전소 기준입니다.
          '새로 시작하는 분'은 현물 시세가 아니라 장기계약 기준 단가(참고값)로 계산하며, REC 가중치는 곱하지 않습니다.
          수익률은 연 수익금을 공사비용(설치 용량 × kW당 110만 원)으로 나눈 값입니다.
          하루 발전시간과 공사비용은 계산을 위해 넣어 둔 가정값입니다.
        </PageGuideText>
        <PageGuideText>
          SMP와 REC 단가는 한국전력거래소가 공개하는 계통한계가격과 REC 현물시장 거래 자료(공공데이터포털 제공)의 최근 값을 불러와 씁니다.
          REC 가중치는 정부 고시 「신·재생에너지 공급의무화제도 및 연료 혼합의무화제도 관리·운영지침」 별표 2
          (기후에너지환경부고시 제2026-233호, 2026년 9월 18일 시행)를 따릅니다.
          토지(일반부지)는 100kW 미만 1.2, 100kW부터 1.0, 3,000kW 초과분 0.8이고,
          건물(건축물 등 기존 시설물)은 3,000kW 이하 1.5, 3,000kW 초과분 1.0입니다.
          용량이 구간을 넘으면 고시의 산정식대로 구간별 가중치를 용량 비율로 합산합니다.
          임야, 수상, 자가용 설비의 가중치는 이 계산기에서 다루지 않습니다.
        </PageGuideText>
        <PageGuideText>
          계산에 넣지 않은 것도 있습니다. 대출 이자, 유지관리비, 보험료, 세금, 한전 선로 비용, 모듈 효율 저하는 빠져 있습니다.
          SMP와 REC 단가는 계속 바뀌고 현장마다 일조 조건과 공사비용이 달라서, 결과는 참고용 어림값이며 실제 수익과 다를 수 있습니다.
          현장에 맞춘 계산은 견적문의로 주소를 남겨 주시면 검토해 안내합니다.
        </PageGuideText>
      </PageGuide>
    </Flex>
  );
}