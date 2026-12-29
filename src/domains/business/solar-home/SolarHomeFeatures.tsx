import { Box, Heading, Text, Grid, GridItem } from '@chakra-ui/react';
import { useRef } from 'react';

// 모듈 설명은 SolarHomeSpec 제원표와 같은 제품의 제조사 자료(HD현대에너지솔루션 HiS-S475~495YJ 카탈로그, 2022년 4월)에서 확인한 것만 적는다
const features = [
  {
    num: '01',
    title: '앞뒤로 빛을 받는\n양면형 모듈',
    body: '양면 단결정 PERC 셀 156개를 쓴 모듈입니다. 모듈 효율은 20.5~21.4%입니다(제조사 자료 기준).',
  },
  {
    num: '02',
    title: '모듈 제조사의\n경영시스템 인증',
    body: '모듈 제조사는 ISO 9001(품질), ISO 14001(환경), ISO 45001(안전보건) 인증을 받았습니다(제조사 자료 기준).',
  },
  {
    num: '03',
    title: '지붕부터\n확인합니다',
    body: '지붕 상태와 구조, 그늘을 확인한 뒤 설치할 수 있는지 알려 드립니다.',
  },
  {
    num: '04',
    title: '국내에서 만든 모듈,\n제조사 보증',
    body: '제조사가 국내에서 만든 모듈입니다(제조사 자료 기준). 모듈 보증 기간과 조건은 제조사 보증서에 적힌 대로입니다.',
  },
  {
    num: '05',
    title: '강화유리와\n알루미늄 프레임',
    body: '저철분 강화유리와 6063-T5 산화피막 알루미늄 합금 프레임을 씁니다. 견디는 하중은 눈 5,400Pa, 바람 2,400Pa입니다(제조사 자료 기준).',
  },
  {
    num: '06',
    title: '쓰고 남은 전기는\n상계거래',
    body: '쓰고 남은 전기를 한전에 보내면, 그 양을 한전에서 받은 전기량에서 뺍니다.',
  },
];

export default function SolarHomeFeatures() {
  const ref = useRef(null);

  return (
    <Box
      as="section"
      id="features"
      bg="gray.900"
      position="relative"
      overflow="hidden"
      py={{ base: 16, md: 28 }}
      px={{ base: 4, md: '6vw' }}
    >
      <Box
        position="absolute"
        right="-2rem"
        bottom="-3rem"
        fontFamily="NanumSquareNeo"
        fontSize="18vw"
        color="whiteAlpha.100"
        pointerEvents="none"
        lineHeight={1}
      >
        SOLAR
      </Box>

      <Box ref={ref} maxW="1200px" margin="0 auto" position="relative" zIndex={1}>
        <Heading
          as="h2"
          fontSize={{ base: '2xl', md: '3xl', lg: '3.2rem' }}
          lineHeight={1.15}
          color="white"
          mb={6}
        >
          가정용 태양광 <Text as="span" color="orange.500">모듈 특징</Text>
        </Heading>
        <Text
          fontFamily="pretendard"
          fontSize="md"
          color="whiteAlpha.700"
          lineHeight={1.8}
          maxW="580px"
          mb={16}
        >
          모듈 설명은 제조사 자료에서 확인한 내용만 적었습니다.
        </Text>

        <Grid
          templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }}
          gap="1px"
          bg="whiteAlpha.100"
          border="1px solid"
          borderColor="whiteAlpha.100"
          mt={16}
        >
          {features.map((feat) => (
            <GridItem key={feat.num} height="100%">
              <Box
                bg="gray.800"
                p={{ base: 6, md: 8 }}
                position="relative"
                overflow="hidden"
                height="100%"
                transition="background 0.3s"
                _hover={{
                  bg: 'gray.700',
                  _before: { height: '100%' },
                }}
                _before={{
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '3px',
                  height: 0,
                  bg: 'orange.500',
                  transition: 'height 0.4s ease',
                }}
              >
                <Text
                  fontSize="3.5rem"
                  color="orange.500"
                  opacity={0.5}
                  lineHeight={1}
                  mb={4}
                >
                  {feat.num}
                </Text>
                <Text
                  fontFamily="NanumSquareNeo"
                  fontSize="md"
                  fontWeight={700}
                  color="white"
                  mb={3}
                  lineHeight={1.4}
                  whiteSpace="pre-line"
                >
                  {feat.title}
                </Text>
                <Text
                  fontFamily="NanumSquareNeo"
                  fontSize="sm"
                  color="whiteAlpha.700"
                  lineHeight={1.7}
                >
                  {feat.body}
                </Text>
              </Box>
            </GridItem>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
