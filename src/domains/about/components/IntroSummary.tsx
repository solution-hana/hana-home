import { Stack, Text, Link } from '@chakra-ui/react';

import { COMPANY_PHONE_HREF, COMPANY_PHONE_NUMBER } from '@/shared/config/constants';

const SUMMARY_FONT_SIZE = { base: '17px', sm: '18px', md: '19px', lg: '20px' };

// 회사소개 - 무엇을 하는 회사인지 한눈에 읽히는 요약
// 검색엔진·생성형 AI가 스크립트 실행 없이 읽도록 애니메이션 없이 일반 문단으로 둔다
export function IntroSummary() {
  return (
    <Stack
      as="section"
      mx="auto"
      px={{ base: 4, md: 10 }}
      py={{ base: 8, md: 12 }}
      gap={4}
      width={{ base: '100%', md: '70%' }}
    >
      <Text
        as="h2"
        color="gray.900"
        fontWeight="bold"
        fontSize={{ base: '22px', md: '28px' }}
      >
        하나솔루션은 무엇을 하는 회사인가요?
      </Text>
      <Text color="gray.700" fontSize={SUMMARY_FONT_SIZE} lineHeight="1.8">
        (주)하나솔루션은 태양광 발전소를 설계하고 시공하는 태양광 전문기업입니다.
        공장·축사·창고 지붕과 토지에 태양광 발전 설비를 설치하며, 전국에서 시공합니다.
      </Text>
      <Text color="gray.700" fontSize={SUMMARY_FONT_SIZE} lineHeight="1.8">
        사업성 검토와 설계부터 인허가, 시공, 사용전검사까지 맡아 진행합니다.
        발전사업(RPS), 자가용 PPA, RE100, 리파워링, 태양광 모듈 청소를 함께 다룹니다.
      </Text>
      <Text color="gray.700" fontSize={SUMMARY_FONT_SIZE} lineHeight="1.8">
        상담 전화{' '}
        <Link href={COMPANY_PHONE_HREF} color="orange.600" fontWeight="bold">
          {COMPANY_PHONE_NUMBER}
        </Link>
      </Text>
    </Stack>
  );
}
