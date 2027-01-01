import { Box, Heading, Text, Grid, GridItem } from '@chakra-ui/react';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

// 한전 주택용 저압 요금표와 한전의 상계거래 계산기준(기본요금·부가세는 상계 전, 전력량요금은 상계 후)으로 계산
// 월 요금은 7·8월이 아닌 달, 연간 절감액은 10달 + 7·8월 2달. 만든 전기를 모두 한전에 보내 상계한 경우
const savingsRows = [
  { usage: '500 kWh', before: '12.6만원', after: '4.9만원', saving: '90만원' },
  { usage: '600 kWh', before: '16.2만원', after: '7.6만원', saving: '103만원' },
  { usage: '700 kWh', before: '19.9만원', after: '10.4만원', saving: '113만원' },
];

export default function SolarHomeSavings() {
  const ref = useRef(null);
  const isView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <Box
      as="section"
      id="savings"
      bg="white"
      position="relative"
      overflow="hidden"
      py={{ base: 12, md: 16 }}
      px={{ base: 4, md: '6vw' }}
    >
      <Box
        position="absolute"
        top={0}
        left={0}
        width="50%"
        height="4px"
        bgGradient="linear(to-r, orange.500, transparent)"
      />

      <Box
        ref={ref}
        maxW="1200px"
        margin="0 auto"
        opacity={isView ? 1 : 0}
        transform={isView ? 'translateY(0)' : 'translateY(30px)'}
        transition="opacity 0.7s ease, transform 0.7s ease"
      >
        <Grid
          templateColumns={{ base: '1fr', lg: '1fr 1.3fr' }}
          gap={{ base: 8, lg: 16 }}
          alignItems="center"
        >
          <GridItem>
            <Text
              fontFamily="pretendard"
              fontSize="xs"
              fontWeight={600}
              letterSpacing="0.35em"
              textTransform="uppercase"
              color="orange.500"
              mb={3}
            >
              누진세 절감 효과
            </Text>
            <Heading
              as="h2"
              fontFamily="pretendard"
              fontSize={{ base: '2xl', md: '3xl', lg: '3.2rem' }}
              lineHeight={1.15}
              color="gray.800"
              mb={6}
            >
              월 700kWh 쓰는 집
              <br />
              연간
              <br />
              <Box as="span" fontFamily="NanumSquareNeo" fontWeight={800} lineHeight={1} my={2} display="block">
                <Text as="span" color="orange.600" fontSize={{ base: '3rem', md: '3rem', lg: '3.5rem' }} letterSpacing="0.09em">약</Text>
                <Text as="span" color="orange.600" fontSize={{ base: '4rem', md: '4rem', lg: '4.5rem' }}>113</Text>
                <Text as="span" color="orange.600" fontSize={{ base: '3rem', md: '3rem', lg: '3.5rem' }}>만원</Text>
              </Box>
              절감(계산 예시)
            </Heading>
            <Text
              mb={6}
              fontSize="md"
              color="gray.700"
              lineHeight={1.8}
              fontFamily="pretendard"
            >
              전력 사용량이 많은 가정일수록 절감 효과가 크게 나타날 수 있습니다. 태양광으로 생산된 전력은 우선 가정에서 사용되며,
              남는 전력은 전력망으로 보내져 이후 사용 전력에서 상계(차감) 됩니다.
              이를 통해 가정의 전기요금 부담을 크게 줄일 수 있습니다.
            </Text>
            <Text
              fontFamily="pretendard"
              fontSize="sm"
              color="gray.500"
              mt={6}
              lineHeight={1.7}
              borderTop="1px solid"
              borderColor="gray.200"
              pt={4}
            >
              ※ 한전 주택용 저압, 2023년 11월 요금표, 3kW 기준 계산 예시입니다. 연료비조정단가는 2027년 1분기 값입니다.
              <br />
              ※ 3kW가 한 달에 288kWh를 만들고(서울시 안내값), 모두 한전에 보내 상계한 것으로 셈했습니다. 실제 금액은 일조량과 전기 쓰는 시간에 따라 달라집니다.
              <br />
              ※ 월 요금은 7·8월이 아닌 달 기준이고, 연간 절감액에는 7·8월 요금 단계도 넣었습니다. 기본요금, 기후환경요금, 연료비조정요금, 부가가치세, 전력산업기반기금을 모두 넣은 금액입니다.
              <br />
              ※ 상계거래의 기후환경요금, 연료비조정요금, 기금은 상계 뒤 전기량으로 셈했으며 실제 고지서와 다를 수 있습니다.
            </Text>
          </GridItem>

          <GridItem>
            <Box bg="gray.50" borderRadius="xl" overflow="hidden">
              <Grid
                templateColumns="1fr 1fr 1fr 1fr"
                bg="gray.800"
                py={4}
                px={6}
              >
                <Text
                  fontFamily="pretendard"
                  fontSize="sm"
                  fontWeight={500}
                  letterSpacing="0.08em"
                  color="gray.200"
                  textAlign="center"
                >
                  월 사용량
                </Text>
                <Text
                  fontFamily="pretendard"
                  fontSize="sm"
                  fontWeight={500}
                  letterSpacing="0.08em"
                  color="gray.200"
                  textAlign="center"
                >
                  설치 전
                </Text>
                <Text
                  fontFamily="pretendard"
                  fontSize="sm"
                  fontWeight={500}
                  letterSpacing="0.08em"
                  color="gray.200"
                  textAlign="center"
                >
                  설치 후
                </Text>
                <Text
                  fontFamily="pretendard"
                  fontSize="sm"
                  fontWeight={500}
                  letterSpacing="0.08em"
                  color="gray.200"
                  textAlign="center"
                >
                  연간 절감액
                </Text>
              </Grid>
              {savingsRows.map((row) => (
                <Grid
                  key={row.usage}
                  templateColumns="1fr 1fr 1fr 1fr"
                  py={5}
                  px={6}
                  borderBottom="1px solid"
                  borderColor="gray.200"
                  _last={{ borderBottom: 'none' }}
                  _hover={{ bg: 'orange.50' }}
                  transition="background 0.2s"
                >
                  <Text fontFamily="pretendard" fontSize="md" fontWeight={500} color="gray.800" textAlign="center">
                    {row.usage}
                  </Text>
                  <Text fontFamily="pretendard" fontSize="md" color="gray.800" textAlign="center">
                    {row.before}
                  </Text>
                  <Text fontFamily="pretendard" fontSize="md" color="gray.800" textAlign="center">
                    {row.after}
                  </Text>
                  <Text
                    fontFamily="NanumSquareNeo"
                    fontSize="lg"
                    color="orange.600"
                    fontWeight={700}
                    textAlign="center"
                  >
                    {row.saving}
                  </Text>
                </Grid>
              ))}
            </Box>
          </GridItem>
        </Grid>
      </Box>
    </Box>
  );
}
