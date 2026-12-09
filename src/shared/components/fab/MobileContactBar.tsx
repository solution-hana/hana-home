import { Link as RouterLink, useLocation } from 'react-router-dom';
import { MessageCircle, PencilLine, Phone } from 'lucide-react';
import { Flex, Text } from '@chakra-ui/react';

import { COMPANY_KAKAO_CHAT_URL, COMPANY_PHONE_HREF, COMPANY_PHONE_NUMBER } from '@/shared/config/constants';
import { countLead, trackKakaoClick } from '@/shared/utils/leadCounter';
import { trackNaverAdConversion } from '@/shared/utils/naverAd';

// 휴대폰 화면 맨 아래에 붙는 상담 버튼 줄의 높이(아래 여백·떠 있는 버튼 위치 계산에 같이 쓴다)
export const MOBILE_CONTACT_BAR_HEIGHT = '56px';
export const MOBILE_CONTACT_BAR_SPACE = `calc(${MOBILE_CONTACT_BAR_HEIGHT} + env(safe-area-inset-bottom, 0px))`;

const INQUIRY_PATH = '/support/inquiry';

const itemStyle = {
  flex: 1,
  gap: 1.5,
  height: MOBILE_CONTACT_BAR_HEIGHT,
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Pretendard',
  fontWeight: 'bold',
  fontSize: 'sm',
  whiteSpace: 'nowrap',
} as const;

/**
 * 휴대폰 전용 하단 고정 상담 버튼 줄: 전화 · 카톡 상담 · 문의 남기기
 * - 전화·카톡 누름 집계와 네이버 광고 전환 신호는 기존 버튼과 같은 함수를 쓴다(문의 접수는 문의 화면에서 센다).
 * - 문의 화면에서는 입력을 가리지 않도록 보이지 않는다. PC 화면(md 이상)에서도 보이지 않는다.
 */
export function MobileContactBar() {
  const { pathname } = useLocation();

  if (pathname.startsWith(INQUIRY_PATH)) return null;

  return (
    <Flex
      as="nav"
      aria-label="빠른 상담"
      display={{ base: 'flex', md: 'none' }}
      position="fixed"
      left={0}
      right={0}
      bottom={0}
      zIndex={900}
      paddingBottom="env(safe-area-inset-bottom, 0px)"
      backgroundColor="white"
      borderTopWidth="1px"
      borderTopColor="gray.200"
      boxShadow="0 -1px 8px -4px rgba(0,0,0,0.4)"
    >
      <Flex asChild {...itemStyle} color="white" backgroundColor="orange.600">
        <a
          href={COMPANY_PHONE_HREF}
          aria-label={`전화 상담 ${COMPANY_PHONE_NUMBER}`}
          onClick={() => { countLead('call'); void trackNaverAdConversion('call'); }}
        >
          <Phone width={18} height={18} strokeWidth={2.5} aria-hidden="true" />
          <Text as="span">전화 {COMPANY_PHONE_NUMBER}</Text>
        </a>
      </Flex>
      <Flex asChild {...itemStyle} color="gray.900" backgroundColor="#FEE500">
        <a
          href={COMPANY_KAKAO_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackKakaoClick()}
        >
          <MessageCircle width={18} height={18} strokeWidth={2.5} aria-hidden="true" />
          <Text as="span">카톡 상담</Text>
        </a>
      </Flex>
      <Flex asChild {...itemStyle} color="white" backgroundColor="blue.700">
        <RouterLink to={INQUIRY_PATH}>
          <PencilLine width={18} height={18} strokeWidth={2.5} aria-hidden="true" />
          <Text as="span">문의 남기기</Text>
        </RouterLink>
      </Flex>
    </Flex>
  );
}
