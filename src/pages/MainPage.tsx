import { useState } from 'react';
import { Flex } from '@chakra-ui/react';

import PopupStrip from '@/shared/components/common/PopupStrip';
import PageLayout from '@/shared/components/layout/PageLayout';

import Hero from '@/domains/home/hero';
import Insight from '@/domains/home/insight';
import Business from '@/domains/home/business';
import Portfolio from '@/domains/home/portfolio';
import LatestColumns from '@/domains/home/column';
import { useActivePopups } from '@/shared/hooks/usePopup';
import { isPopupHiddenForToday } from '@/shared/utils/storage';

export default function MainPage() {
  const { data: allPopups = [] } = useActivePopups();
  // 띠를 닫을 때마다 다시 세기 위한 값(닫은 공지는 자리도 차지하지 않게 한다)
  const [, setClosedTick] = useState(0);
  // '오늘 닫기'를 누른 공지는 세지도, 그리지도 않는다
  const popups = allPopups.filter((popup) => !isPopupHiddenForToday(`popup-${popup.id}`));

  return (
    <PageLayout showSubHero={false}>
      {/* hero section */}
      <Hero noticeCount={popups.length} />
      {/* insight section */}
      <Insight />
      {/* business section */}
      <Business />
      {/* portfolio section */}
      <Portfolio />
      {/* latest columns section */}
      <LatestColumns />

      {/* 공지 — 첫 문구와 문의 단추를 가리지 않게 머리 아래 한 줄 띠로 보여 준다(화면과 같이 올라간다) */}
      {popups.length > 0 && (
        <Flex
          position="absolute"
          top={{ base: '100px', md: '124px' }}
          left={4}
          right={4}
          mx="auto"
          maxW="720px"
          zIndex={2}
          gap={2}
          direction="column"
        >
          {popups.map((popup) => (
            <PopupStrip
              key={popup.id}
              title={popup.title}
              storageKey={`popup-${popup.id}`}
              onClosed={() => setClosedTick((tick) => tick + 1)}
              text={popup.content ?? undefined}
              imageUrl={popup.image_url ?? undefined}
              link={popup.link_url ?? undefined}
            />
          ))}
        </Flex>
      )}
    </PageLayout>
  );
}
