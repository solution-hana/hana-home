import { Link as RouterLink } from 'react-router-dom';

import { Box, Flex, Heading, Link, Text } from '@chakra-ui/react';

import { getLatestColumns } from '@/shared/config/columns';
import ColumnLinkList from '@/shared/components/common/ColumnLinkList';

const LATEST_COLUMN_COUNT = 3;

/** 첫 화면 — 새로 올라온 태양광 정보 글 */
export default function LatestColumns() {
  const columns = getLatestColumns(LATEST_COLUMN_COUNT);

  return (
    <Box as="section" width="100%" bg="white" py={{ base: '48px', md: '80px' }} px={{ base: 4, md: 8 }}>
      <Flex width="100%" maxW="1280px" mx="auto" px={{ base: 0, md: 8 }} direction="column" gap={8}>
        <Box display="flex" flexDirection="column" gap={4}>
          <Box width="100%" display="flex" alignItems="center" gap={4}>
            <Heading as="h2" fontSize={{ base: '36px', md: '52px' }} lineHeight="1.1">
              태양광 정보
            </Heading>
            <Box flex={1} height="1.5px" bg="gray.200" />
          </Box>
          <Flex alignItems="center" justifyContent="space-between" gap={4} px={1} flexWrap="wrap">
            <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="medium" color="gray.500" wordBreak="keep-all">
              새로 올라오거나 내용을 고친 글입니다. 설치 전에 많이 묻는 질문을 쉽게 풀어 드립니다.
            </Text>
            <Link asChild fontSize="md" fontWeight="bold" color="orange.600" textDecoration="underline">
              <RouterLink to="/promotion/column">전체 글 보기</RouterLink>
            </Link>
          </Flex>
        </Box>

        <ColumnLinkList columns={columns} titleAs="h3" />
      </Flex>
    </Box>
  );
}
