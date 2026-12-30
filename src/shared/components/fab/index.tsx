import { useLocation } from 'react-router-dom';
import { Stack } from '@chakra-ui/react'
;
import { MobileContactBar, MOBILE_CONTACT_BAR_SPACE } from './MobileContactBar';
import { PromotionButton } from './PromotionButton';
import { ScrollTopButton } from './ScrollTopButton';

export default function FloatingActionButton() {
  const { pathname } = useLocation();
  // 문의 화면에는 하단 상담 버튼 줄이 없으므로 떠 있는 버튼을 원래 자리에 둔다
  const hasContactBar = !pathname.startsWith('/support/inquiry');

  return (
    <>
      <Stack
        padding={2.5}
        alignItems="flex-end"
        zIndex={900}
        position="fixed"
        bottom={{ base: hasContactBar ? `calc(${MOBILE_CONTACT_BAR_SPACE} + 8px)` : 2, md: 4 }}
        right={{ base: 4, md: 6 }}
        rounded="36px"
        backgroundColor="whiteAlpha.900"
        boxShadow="0 1px 8px -4px rgba(0,0,0,0.8)"
      >
        <PromotionButton />
        <ScrollTopButton />
      </Stack>
      <MobileContactBar />
    </>
  );
}
