import { Link as RouterLink, useNavigate } from 'react-router-dom';

import { FileExclamationPoint, LucideChevronRight } from 'lucide-react';

import {Flex, Box, Text, Heading, Button, Link} from '@chakra-ui/react';

import { COLUMNS } from '@/shared/config/columns';

import { formatDateToKorean } from '@/shared/utils/date';
import { Impactor } from '@/shared/components/common/Impactor';
import { PageGuide, PageGuideText } from '@/shared/components/common/PageGuide';

import { useNotice } from '@/domains/support/hooks/useNotice';

import type { Post } from '@/types/common';

export default function NoticeContents() {
  const { data: notices } = useNotice();
  
  const navigate = useNavigate();

  const handleWriteNotice = () => {
    navigate('/support/notice/new');
  }

  return (
    <Flex
      mb={24}
      mt={12}
      gap={8}
      p={{ base: 0, md: 12 }}
      width="100%"
      height="auto"
      maxW="1280px"
      direction="column"
      position="relative"
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        gap={4}
        mb={4}
      >
        <Heading
          as="h1"
          fontWeight="bold"
          color="gray.800"
          letterSpacing="0.02em"
          ms={{ base: 4, md: 0 }}
          fontSize={{ base: '28px', sm: '32px', md: '36px', lg: '48px' }}
        >
          공지사항
        </Heading>
        {sessionStorage.getItem('access_token') && (
          <Button
            px={6}
            py={2}
            size="sm"
            fontSize="sm"
            fontWeight="600"
            borderRadius="none"
            letterSpacing="0.05em"
            fontFamily="pretendard"
            backgroundColor="orange.500"
            color="white"
            _hover={{
              backgroundColor: "orange.600",
            }}
            onClick={handleWriteNotice}
          > 
            새 공지 작성
          </Button>
        )}
      </Box>

      {/* 공지에서 태양광 정보(칼럼)로 가는 안내 줄. 스크롤 효과 밖에 두어 바로 보이게 한다 */}
      <Link
        asChild
        display="block"
        mx={{ base: 4, md: 0 }}
        px={{ base: 4, md: 6 }}
        py={4}
        borderWidth="1px"
        borderColor="orange.200"
        borderRadius="lg"
        bg="orange.50"
        outline="none"
        textDecoration="none"
        fontFamily="pretendard"
        transition="all 0.3s ease-in-out"
        _hover={{ borderColor: 'orange.500', textDecoration: 'none' }}
      >
        <RouterLink to="/promotion/column">
          <Flex alignItems="center" gap={3}>
            <Box flex="1" minW={0}>
              <Text fontSize={{ base: 'md', md: 'lg' }} fontWeight="bold" color="gray.800" wordBreak="keep-all">
                태양광 정보 {COLUMNS.length}편 보기
              </Text>
              <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.600" wordBreak="keep-all">
                태양광 설치 전에 많이 묻는 질문을 쉽게 풀어 드립니다.
              </Text>
            </Box>
            <Box color="orange.500" flexShrink={0}>
              <LucideChevronRight size={24} />
            </Box>
          </Flex>
        </RouterLink>
      </Link>

      <Impactor direction="bottom" once>
        <Box
          overflowX="auto"
          fontFamily="NanumSquareNeo"
        >
          <Box>
            {notices?.length === 0 ? (
              <Box
                gap={12}
                minH="40vh"
                display="flex"
                color="gray.500"
                alignItems="center"
                flexDirection="column"
                justifyContent="center"
              >
                <FileExclamationPoint
                  size={64}
                  strokeWidth={1.5}
                />
                <Text fontSize="xl" fontWeight="bold">등록된 공지사항이 없습니다.</Text>
              </Box>
            ) : (
              <Box
                borderTopWidth="2px"
                borderColor="gray.500"
              >
                {notices?.map((notice: Post) => (
                  <Box
                    key={notice.id}
                    px={6}
                    py={6}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    borderBottomWidth="1px"
                    borderColor="gray.200"
                    cursor="pointer"
                    _hover={{ backgroundColor: 'gray.100' }}
                    onClick={() => navigate(`/support/notice/${notice.id}`)}
                  >
                    <Text fontSize="lg" fontWeight="bold">{notice.title}</Text>
                    <Text fontSize="sm" color="gray.500">{formatDateToKorean(notice.created_at)}</Text>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Impactor>

      <PageGuide title="공지사항 안내">
        <PageGuideText>
          이 쪽은 (주)하나솔루션이 알리는 공지를 모아 둔 곳입니다.
          회사 소식과 함께 태양광 지원사업 일정, 제도 변경처럼 설치를 준비하는 분이 알아 두면 좋은 내용을 올립니다.
          목록에서 제목을 누르면 전체 글을 볼 수 있고, 글마다 올린 날짜가 함께 적혀 있습니다.
        </PageGuideText>
        <PageGuideText>
          지원사업과 제도는 해마다 공고 내용과 접수 기간이 달라집니다.
          공지에 적힌 날짜를 먼저 확인하시고, 신청 전에는 해당 기관의 공고문 원문을 함께 보시기 바랍니다.
        </PageGuideText>
        <PageGuideText>
          제도 설명이나 설치 전에 따져 볼 내용은{' '}
          <RouterLink to="/promotion/column" style={{ textDecoration: 'underline' }}>태양광 정보</RouterLink>와{' '}
          <RouterLink to="/promotion/news" style={{ textDecoration: 'underline' }}>태양광 뉴스</RouterLink>에,
          자주 받는 질문은{' '}
          <RouterLink to="/support/faq" style={{ textDecoration: 'underline' }}>FAQ</RouterLink>에 정리해 두었습니다.
          우리 현장에 해당하는지 궁금하시면{' '}
          <RouterLink to="/support/inquiry" style={{ textDecoration: 'underline' }}>견적문의</RouterLink>로 남겨 주세요.
        </PageGuideText>
      </PageGuide>
    </Flex>
  );
}