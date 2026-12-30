import { useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';
import { Stack } from '@chakra-ui/react'
;
import { MobileContactBar, MOBILE_CONTACT_BAR_SPACE } from './MobileContactBar';
import { PromotionButton } from './PromotionButton';
import { ScrollTopButton } from './ScrollTopButton';

// 세로가 짧은 휴대폰(높이 800 미만)에서 화면 맨 위에 있는지
const SHORT_PHONE_QUERY = '(max-width: 767px) and (max-height: 799px)';
const isShortPhoneAtTop = () => window.matchMedia(SHORT_PHONE_QUERY).matches && window.scrollY < 24;
const subscribeViewport = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  window.addEventListener('resize', onChange);
  return () => {
    window.removeEventListener('scroll', onChange);
    window.removeEventListener('resize', onChange);
  };
};

export default function FloatingActionButton() {
  const { pathname } = useLocation();
  // 문의 화면에는 하단 상담 버튼 줄이 없으므로 떠 있는 버튼을 원래 자리에 둔다
  const hasContactBar = !pathname.startsWith('/support/inquiry');

  // 첫 화면을 세로가 짧은 휴대폰(높이 800 미만)에서 처음 열면 떠 있는 단추가 입구 네 칸의 오른쪽 아래와 겹친다.
  // 그 경우에만 맨 위에 있는 동안 단추를 감추고, 조금이라도 내리면 다시 보인다.
  const shortPhoneAtTop = useSyncExternalStore(subscribeViewport, isShortPhoneAtTop, () => false);
  const hiddenAtTop = pathname === '/' && shortPhoneAtTop;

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
        opacity={hiddenAtTop ? 0 : 1}
        visibility={hiddenAtTop ? 'hidden' : 'visible'}
        transition="opacity 0.2s ease"
      >
        <PromotionButton />
        <ScrollTopButton />
      </Stack>
      <MobileContactBar />
    </>
  );
}
