import { Link as RouterLink } from 'react-router-dom';

import { Box, Heading, Link, SimpleGrid, Text } from '@chakra-ui/react';

import type { Column } from '@/types/column';

import { formatDateToKorean } from '@/shared/utils/date';

interface ColumnLinkListProps {
  columns: Column[];
  /** 카드 제목의 제목 단계 — 놓이는 곳의 제목 바로 아래 단계로 맞춘다 */
  titleAs?: 'h3' | 'h4';
}

/** 태양광 정보 글로 가는 카드 링크 묶음. 화면에 그릴 때 바로 a 태그로 나온다 */
export default function ColumnLinkList(props: ColumnLinkListProps) {
  const { columns, titleAs = 'h3' } = props;

  return (
    <SimpleGrid as="ul" columns={{ base: 1, md: 3 }} gap={4} listStyleType="none" m={0} p={0}>
      {columns.map((column) => (
        <Box as="li" key={column.slug} display="flex">
          <Link
            asChild
            display="block"
            width="100%"
            p={{ base: 5, md: 6 }}
            borderWidth="1px"
            borderColor="gray.200"
            borderRadius="lg"
            bg="white"
            textDecoration="none"
            transition="all 0.3s ease-in-out"
            _hover={{ borderColor: 'orange.500', shadow: 'md', textDecoration: 'none' }}
            _focusVisible={{ borderColor: 'orange.500', outline: '2px solid', outlineColor: 'orange.500', outlineOffset: '2px' }}
          >
            <RouterLink to={`/promotion/column/${column.slug}`}>
              <Text fontSize="sm" fontWeight="bold" color="orange.600" fontFamily="pretendard" mb={1}>
                {column.category}
              </Text>
              <Heading
                as={titleAs}
                fontSize={{ base: 'lg', md: 'xl' }}
                fontWeight="bold"
                color="gray.800"
                fontFamily="pretendard"
                lineHeight="1.5"
                wordBreak="keep-all"
                mb={2}
              >
                {column.title}
              </Heading>
              <Text fontSize="sm" color="gray.500" fontFamily="pretendard">
                {column.modifiedAt && column.modifiedAt !== column.publishedAt
                  ? `최종 수정 ${formatDateToKorean(column.modifiedAt)}`
                  : formatDateToKorean(column.publishedAt)}
              </Text>
            </RouterLink>
          </Link>
        </Box>
      ))}
    </SimpleGrid>
  );
}
