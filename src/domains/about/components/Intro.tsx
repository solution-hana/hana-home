import { Box } from '@chakra-ui/react';

import { IntroCert } from './IntroCert';
import { IntroValue } from './IntroValue';
import { IntroHeader } from './IntroHeader';
import { IntroSummary } from './IntroSummary';
import { IntroVision } from './IntroVision';
import { IntroGreetings } from './IntroGreetings';

interface IntroProps {
  isDesktop: boolean;
}

export function Intro(props: IntroProps) {
  const { isDesktop } = props;

  return (
    <Box
      width="100%"
      maxW="1280px"
      mt={{ base: 0, md: 28 }}
    >
      {/* 최상단 */}
      <IntroHeader isDesktop={isDesktop} />

      {/* 무엇을 하는 회사인지 요약 */}
      <IntroSummary />

      {/* 인사말 */}
      <IntroGreetings />

      {/* 비전 */}
      <IntroVision isDesktop={isDesktop} />

      {/* 가치 */}
      <IntroValue />

      {/* 인증 */}
      <IntroCert isDesktop={isDesktop} />
    </Box>
  );
}