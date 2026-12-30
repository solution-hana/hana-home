import { Box, Grid, GridItem, Text, Heading } from '@chakra-ui/react';
import {
  Zap,
  Leaf,
  XCircle,
  BarChart2,
  CircleCheckBig,
  CircleDollarSign,
  HandCoins,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

import { REC_2027_TEXT, REC_BASIS_NOTE } from '@/shared/components/common/RecNotice2027';

const ROWS: {
  criterion: string;
  ppa: { text: string; Icon: LucideIcon; color?: string };
  rps: { text: string; Icon: LucideIcon; color?: string };
}[] = [
  {
    criterion: '전기 사용 방식',
    ppa: { text: '생산 전기를 먼저 직접 사용', Icon: Zap },
    rps: { text: '생산 전력 전량 판매', Icon: Zap },
  },
  {
    criterion: '잉여 전력 처리',
    ppa: { text: '남는 전기는 그달 월평균 SMP로 판매 **', Icon: HandCoins },
    rps: { text: '생산 전력 전량 판매', Icon: HandCoins },
  },
  {
    criterion: '수익 구조',
    ppa: { text: '전기요금 절감 + 남는 전기 판매(월평균 SMP)', Icon: BarChart2 },
    rps: { text: '새로 시작: 입찰 뒤 장기 고정가격 계약 / 기존: SMP + REC 판매 *', Icon: CircleDollarSign },
  },
  {
    criterion: 'REC',
    ppa: { text: '새로 시작하는 곳은 REC가 나오지 않음', Icon: XCircle },
    rps: { text: '새로 시작: REC 없음 / 기존: REC 가중치 적용 *', Icon: CircleCheckBig },
  },
  {
    criterion: 'RE100 적용',
    ppa: { text: '활용 가능', Icon: Leaf },
    rps: { text: '불가능', Icon: XCircle },
  },
];

interface CompareTableProps {
  type: 'ppa' | 'rps';
}

export default function CompareTable(props: CompareTableProps) {
  const { type } = props;

  return (
    <Box mt={12} p={{ base: 0, md: 12 }}>
      <Heading
        fontSize={{ base: '20px', md: '28px', lg: '32px' }}
        fontWeight="800"
        color="gray.800"
        fontFamily="pretendard"
        mb={2}
        textAlign="center"
        letterSpacing="-0.04em"
      >
        자가소비형 PPA와 태양광 발전사업 RPS 비교
      </Heading>
      <Text
        fontSize={{ base: 'sm', md: 'md' }}
        color="gray.600"
        textAlign="center"
        mb={8}
        fontFamily="pretendard"
      >
        두 가지 태양광 활용 방식을 한눈에 쉽게 비교해 보세요.
      </Text>

      {/* Header row */}
      <Grid templateColumns={{ base: "1.3fr 0.8fr 1.3fr", md: "1.2fr 1fr 1.2fr" }} gap={{ base: 1, md: 2 }} overflow="hidden">
        <GridItem
          p={{ base: 2, md: 5 }}
          display="flex"
          borderRadius="xl"
          borderWidth="1px"
          alignItems="center"
          flexDirection="column"
          justifyContent="center"
          fontFamily="NanumSquareNeo"
          bg={type === 'ppa' ? 'orange.50' : 'gray.50'}
          color={type === 'ppa' ? 'orange.600' : 'gray.600'}
          borderColor={type === 'ppa' ? 'orange.400' : 'gray.200'}
        >
          <Text fontSize={{ base: 'sm', md: 'lg' }} fontWeight="800">
            자가소비형 PPA
          </Text>
        </GridItem>

        <GridItem
          p={{ base: 2, md: 5 }}
          display="flex"
          justifyContent="center"
          alignItems="center"
          borderRadius="xl"
          fontFamily="NanumSquareNeo"
          borderWidth="1px"
          bg="white"
          color="gray.600"
          borderColor="gray.400"
        >
          <Text
            fontSize={{ base: 'sm', md: 'lg' }}
            fontWeight="800"
            letterSpacing="wide"
            textAlign="center"
          >
            목적
          </Text>
        </GridItem>

        <GridItem
          p={{ base: 2, md: 5 }}
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          borderRadius="xl"
          fontFamily="NanumSquareNeo"
          borderWidth="1px"
          bg={type === 'rps' ? 'orange.50' : 'gray.50'}
          color={type === 'rps' ? 'orange.600' : 'gray.600'}
          borderColor={type === 'rps' ? 'orange.400' : 'gray.200'}
        >
          <Text fontSize={{ base: 'sm', md: 'lg' }} fontWeight="800">
            태양광 발전사업 (RPS)
          </Text>
        </GridItem>
      </Grid>

      {/* Data rows */}
      {ROWS.map((row, index) => {
        const PpaIcon = row.ppa.Icon;
        const RpsIcon = row.rps.Icon;
        return (
          <Grid
            key={index}
            templateColumns={{ base: "1.3fr 0.8fr 1.3fr", md: "1.2fr 1fr 1.2fr" }}
            gap={{ base: 1, md: 2 }}
            mt={2}
            borderRadius="xl"
            overflow="hidden"
          >
            <GridItem
              p={{ base: 2, md: 5 }}
              display="flex"
              alignItems="center"
              flexDirection={{ base: 'column', md: 'row' }}
              justifyContent={{ base: 'center', md: 'flex-start' }}
              gap={3}
              borderWidth="1px"
              borderRadius="xl"
              fontFamily="NanumSquareNeo"
              bg={type === 'ppa' ? 'orange.50' : 'gray.50'}
              borderColor={type === 'ppa' ? 'orange.200' : 'gray.200'}
            >
              <Box
                flexShrink={0}
                w={10}
                h={10}
                borderRadius="full"
                color="white"
                boxShadow="lg"
                display="flex"
                alignItems="center"
                justifyContent="center"
                bg={type === 'ppa' ? 'orange.500' : 'gray.500'}
              >
                <PpaIcon size={20} strokeWidth={2} />
              </Box>
              <Text
                fontSize={{ base: 'xs', md: 'sm' }}
                fontWeight="700"
                letterSpacing="wide"
                textAlign={{ base: 'center', md: 'start' }}
                color={type === 'ppa' ? 'orange.600' : 'gray.600'}
              >
                {row.ppa.text}
              </Text>
            </GridItem>

            <GridItem
              p={{ base: 2, md: 5 }}
              display="flex"
              justifyContent="center"
              alignItems="center"
              fontFamily="NanumSquareNeo"
              bg="white"
              borderWidth="1px"
              borderColor="gray.200"
              borderRadius="xl"
            >
              <Text
                fontSize={{ base: 'xs', md: 'sm' }}
                fontWeight="700"
                color="gray.800"
                letterSpacing="wide"
                textAlign="center"
              >
                {row.criterion}
              </Text>
            </GridItem>

            <GridItem
              p={{ base: 2, md: 5 }}
              display="flex"
              alignItems="center"
              flexDirection={{ base: 'column', md: 'row' }}
              justifyContent={{ base: 'center', md: 'flex-start' }}
              gap={3}
              borderWidth="1px"
              borderRadius="xl"
              fontFamily="NanumSquareNeo"
              bg={type === 'rps' ? 'orange.50' : 'gray.50'}
              borderColor={type === 'rps' ? 'orange.200' : 'gray.200'}
            >
              <Box
                flexShrink={0}
                w={10}
                h={10}
                color="white"
                display="flex"
                boxShadow="lg"
                borderRadius="full"
                alignItems="center"
                justifyContent="center"
                bg={type === 'rps' ? 'orange.500' : 'gray.500'}
              >
                <RpsIcon size={20} strokeWidth={2} />
              </Box>
              <Text
                fontSize={{ base: 'xs', md: 'sm' }}
                fontWeight="700"
                letterSpacing="wide"
                textAlign={{ base: 'center', md: 'start' }}
                color={type === 'rps' ? 'orange.600' : 'gray.600'}
              >
                {row.rps.text}
              </Text>
            </GridItem>
          </Grid>
        );
      })}

      <Text mt={4} fontSize={{ base: 'xs', md: 'sm' }} color="gray.600" fontFamily="pretendard" lineHeight="1.7" wordBreak="keep-all">
        * '기존'은 {REC_BASIS_NOTE}입니다. {REC_2027_TEXT}
      </Text>
      <Text mt={2} fontSize={{ base: 'xs', md: 'sm' }} color="gray.600" fontFamily="pretendard" lineHeight="1.7" wordBreak="keep-all">
        ** 2027년 1월 1일부터 새로 시작하는 자가용 설비 기준입니다. 쓰고 남은 전기를 한전에 팔 때(1,000kW 이하) 그달의 월평균 SMP로 받습니다.
      </Text>
    </Box>
  );
}
