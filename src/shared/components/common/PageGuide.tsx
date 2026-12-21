import type { ReactNode } from 'react';

import { Box, Heading, Text } from '@chakra-ui/react';

interface PageGuideProps {
  title: string;
  children: ReactNode;
}

/**
 * 쪽 아래에 두는 설명 글 상자.
 * 스크롤 효과(Impactor) 밖에 두어 스크립트 없이도 글이 그대로 읽히게 한다.
 */
export function PageGuide({ title, children }: PageGuideProps) {
  return (
    <Box
      as="section"
      width="100%"
      mx={{ base: 4, md: 0 }}
      px={{ base: 5, md: 8 }}
      py={{ base: 5, md: 6 }}
      borderWidth="1px"
      borderColor="gray.200"
      borderRadius="lg"
      bg="gray.50"
      fontFamily="pretendard"
      maxW={{ base: 'calc(100% - 32px)', md: '100%' }}
    >
      <Heading as="h2" mb={3} fontSize={{ base: 'lg', md: 'xl' }} fontWeight="bold" color="gray.800">
        {title}
      </Heading>
      <Box display="flex" flexDirection="column" gap={2}>
        {children}
      </Box>
    </Box>
  );
}

/** 설명 글 상자 안의 문단 */
export function PageGuideText({ children }: { children: ReactNode }) {
  return (
    <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.700" lineHeight="1.8" wordBreak="keep-all">
      {children}
    </Text>
  );
}
