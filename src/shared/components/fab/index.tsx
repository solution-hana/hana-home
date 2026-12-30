import { useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';
import { Stack } from '@chakra-ui/react'
;
import { MobileContactBar, MOBILE_CONTACT_BAR_SPACE } from './MobileContactBar';
import { PromotionButton } from './PromotionButton';
import { ScrollTopButton } from './ScrollTopButton';

// 휴대폰 첫 화면을 처음 열었을 때(맨 위) 떠 있는 단추가 입구 네 칸을 가리는지.
// 화면이 짧거나 공지 띠가 여러 건이면 네 칸이 단추 자리까지 내려온다. 그때만 단추를 감춘다.
const FAB_RESERVED_HEIGHT = 196; // 아래 상담 줄 + 여백 + 닫힌 단추 묶음 높이
const isCoveringEntriesAtTop = () => {
  if (!window.matchMedia('(max-width: 767px)').matches || window.scrollY >= 24) return false;
  const rect = document.querySelector('[data-hero-entries]')?.getBoundingClientRect();
  // 입구 칸이 아직 그려지지 않았으면(없거나 높이 0) 감춘 채로 기다린다. 잠깐 보였다 사라지지 않게 한다
  if (!rect || rect.height === 0) return true;
  return rect.bottom > window.innerHeight - FAB_RESERVED_HEIGHT;
};
const subscribeViewport = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  window.addEventListener('resize', onChange);
  // 공지가 늦게 불려 와 첫 화면 높이가 바뀌는 때도 다시 잰다
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(onChange);
  observer?.observe(document.body);
  // 첫 화면 글자가 아래에서 올라오는 효과가 끝난 뒤의 자리로 다시 잰다
  const timers = [600, 1500, 3000, 5000].map((ms) => window.setTimeout(onChange, ms));
  return () => {
    window.removeEventListener('scroll', onChange);
    window.removeEventListener('resize', onChange);
    observer?.disconnect();
    timers.forEach((timer) => window.clearTimeout(timer));
  };
};

export default function FloatingActionButton() {
  const { pathname } = useLocation();
  // 문의 화면에는 하단 상담 버튼 줄이 없으므로 떠 있는 버튼을 원래 자리에 둔다
  const hasContactBar = !pathname.startsWith('/support/inquiry');

  const coveringEntries = useSyncExternalStore(subscribeViewport, isCoveringEntriesAtTop, () => false);
  const hiddenAtTop = pathname === '/' && coveringEntries;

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
        <PromotionButton hasContactBar={hasContactBar} />
        <ScrollTopButton />
      </Stack>
      <MobileContactBar />
    </>
  );
}
