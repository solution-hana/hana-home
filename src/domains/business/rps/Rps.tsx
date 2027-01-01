import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, Heading, Stack, Text } from '@chakra-ui/react';

import RpsHeader from '@/domains/business/rps/RpsHeader';
import RpsNewEntry from '@/domains/business/rps/RpsNewEntry';
import RpsExample from '@/domains/business/rps/RpsExample';
import RpsContents from '@/domains/business/rps/RpsContents';
import CompareTable from '@/domains/business/common/CompareTable';

import { OWNER_MARKET_ID, OwnerMarketInsight } from '@/domains/home/insight';

import RecNotice2027, { REC_BASIS_NOTE } from '@/shared/components/common/RecNotice2027';

export default function Rps() {
  const { hash } = useLocation();

  // 첫 화면의 '발전소 운영자용 시세' 링크로 들어오면 그 자리로 내려간다
  useEffect(() => {
    if (hash !== `#${OWNER_MARKET_ID}`) return;
    // 화면이 다 그려진 뒤에 높이가 정해지므로 조금 뒤에 두 번 내려간다
    const go = () => document.getElementById(OWNER_MARKET_ID)?.scrollIntoView({ block: 'start' });
    const timers = [window.setTimeout(go, 300), window.setTimeout(go, 1500)];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [hash]);

  return (
    <Box
      mb={24}
      mt={12}
      gap={12}
      p={{ base: 0, md: 12 }}
      width="100%"
      height="auto"
      maxW="1280px"
      overflow="hidden"
      direction="column"
      position="relative" 
    >
      <RpsHeader />

      {/* 새로 시작하는 분께 먼저: 장기 고정가격 계약 */}
      <Box mb={6}>
        <RpsNewEntry />
      </Box>

      <RecNotice2027 />

      {/* 아래부터는 이미 REC를 발급받은 발전소의 이야기 */}
      <Stack gap={2} mt={12} px={{ base: 4, md: 8 }}>
        <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="700" wordBreak="keep-all">
          이미 REC를 발급받은 발전소의 수익 구조
        </Heading>
        <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.600" wordBreak="keep-all">
          아래 내용은 {REC_BASIS_NOTE}입니다. 새로 시작하는 발전소에는 해당하지 않습니다.
        </Text>
      </Stack>

      <RpsContents />

      <Stack gap={12} p={{ base: 4, md: 0 }}>
        <CompareTable type="rps" />
      </Stack>

      <RpsExample />

      {/* 이미 발전소를 운영하는 분이 보는 시세: 첫 화면에서 옮겨 온 REC 현물·합산 단가 */}
      <Box id={OWNER_MARKET_ID} mt={16} scrollMarginTop="120px">
        <Stack gap={2} px={{ base: 4, md: 8 }}>
          <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="700" wordBreak="keep-all">
            발전소 운영자용 시세
          </Heading>
          <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.600" wordBreak="keep-all">
            아래 REC 현물 시세와 합산 단가는 {REC_BASIS_NOTE}입니다. 새로 시작하는 발전소의 단가가 아닙니다.
          </Text>
        </Stack>
        <OwnerMarketInsight />
      </Box>
    </Box>
  );
}