import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, Flex } from '@chakra-ui/react';

import Header from '@/shared/components/header';
import Footer from '@/shared/components/footer';
import SubHero from '@/shared/components/sub/SubHero';
import FloatingActionButton from '@/shared/components/fab';
import { MOBILE_CONTACT_BAR_SPACE } from '@/shared/components/fab/MobileContactBar';

import { useSeo } from '@/shared/hooks/useSeo';
import { rememberInflow } from '@/shared/utils/leadCounter';
import { trackNaverAdPageView } from '@/shared/utils/naverAd';

interface PageLayoutProps {
  children: React.ReactNode;
  showSubHero?: boolean;
}

export default function PageLayout({ children, showSubHero = true }: PageLayoutProps) {
  const location = useLocation();

  useSeo();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // 네이버 검색광고 공통 스크립트: 주소가 바뀔 때마다 페이지 열람을 한 번 보낸다
  useEffect(() => {
    // 문의 건수 집계용: 처음 들어온 유입경로를 한 번만 기억한다
    rememberInflow();
    void trackNaverAdPageView();
  }, [location.pathname]);

  return (
    <Flex minH="100dvh" direction="column">
      <Header />
      {showSubHero && <SubHero />}
      <Box as="main" flex="1" display="flex" flexDirection="column">
        {children}
      </Box>
      <Footer />
      {/* 휴대폰 하단 상담 버튼 줄이 바닥글을 가리지 않게 그 높이만큼 비워 둔다(문의 화면에는 버튼 줄이 없다) */}
      {!location.pathname.startsWith('/support/inquiry') && (
        <Box display={{ base: 'block', md: 'none' }} height={MOBILE_CONTACT_BAR_SPACE} backgroundColor="gray.900" aria-hidden="true" />
      )}
      <FloatingActionButton />
    </Flex>
  );
}
