import { Box, Heading, Text } from '@chakra-ui/react';

import { PAGE_INTROS } from '@/shared/config/pageIntros';

interface PageIntroProps {
  path: string;
}

// 목록·안내 쪽 아래의 소개 글. 글은 PAGE_INTROS 에서 경로로 찾는다.
export default function PageIntro(props: PageIntroProps) {
  const intro = PAGE_INTROS[props.path];

  if (!intro) {
    return null;
  }

  return (
    <Box
      as="section"
      width="100%"
      maxW="1024px"
      mx="auto"
      px={{ base: 5, md: 6 }}
      py={{ base: 6, md: 8 }}
      textAlign="start"
    >
      <Heading
        as="h2"
        mb={4}
        color="gray.800"
        fontWeight="bold"
        lineHeight="1.4"
        letterSpacing="-0.02em"
        fontFamily="pretendard"
        fontSize={{ base: 'lg', md: 'xl' }}
      >
        {intro.title}
      </Heading>
      {intro.paragraphs.map((paragraph) => (
        <Text
          key={paragraph}
          mb={3}
          color="gray.700"
          lineHeight="1.8"
          wordBreak="keep-all"
          fontFamily="pretendard"
          fontSize={{ base: 'sm', md: 'md' }}
        >
          {paragraph}
        </Text>
      ))}
    </Box>
  );
}
