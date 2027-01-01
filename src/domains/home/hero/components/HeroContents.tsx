import { useNavigate } from 'react-router-dom';

import { Button, Container, Heading, Stack, Text } from '@chakra-ui/react';

import { Impactor } from '@/shared/components/common/Impactor';

import HeroEntries from './HeroEntries';

interface HeroContentsProps {
  /** 첫 번째 말고 더 뜨는 공지 띠의 수 */
  extraNotices?: number;
}

// 공지 띠 하나가 차지하는 높이(휴대폰은 두 줄까지라 더 높다)
const STRIP_SPACE = { base: 60, md: 50 };

export default function HeroContents({ extraNotices = 0 }: HeroContentsProps) {
  const navigate = useNavigate();
  return (
      <Container
        maxW='container.xl'
        minH='100vh'
        pt={{ base: `${160 + extraNotices * STRIP_SPACE.base}px`, md: `${184 + extraNotices * STRIP_SPACE.md}px` }}
        pb={{ base: '80px', md: '56px' }}
        position='relative'
        zIndex='1'
        display='flex'
        alignItems={{ base: 'flex-start', md: 'center' }}
        justifyContent='center'
      >
        <Stack
          w='full'
          maxW='920px'
          align='center'
          cursor='default'
          textAlign='center'
        >
          <Impactor direction='bottom'>
            <Heading
              as='h1'
              mb={{ base: 3, md: 6 }}
              color="white"
              fontWeight="700"
              lineHeight="1.35"
              textAlign="center"
              wordBreak="keep-all"
              fontFamily="Pretendard"
              letterSpacing="0.01em"
              overflowWrap="break-word"
              textShadow="1px 1px 2px rgba(0,0,0,0.2)"
              fontSize={{ base: "26px", sm: "30px", md: "44px", lg: "50px" }}
            >
              <Text as='span' color="#66CC55">공장·축사·주택 지붕</Text>과 땅에<br />
              태양광을 설계하고 시공합니다.
            </Heading>
          </Impactor>
          <Impactor direction='bottom' delay={1}>
            <Text
              mb={{ base: 4, md: 7 }}
              color="white"
              fontWeight="600"
              lineHeight="1.5"
              textAlign="center"
              wordBreak="keep-all"
              fontFamily="Pretendard"
              overflowWrap="break-word"
              textShadow="1px 1px 2px rgba(0,0,0,0.2)"
              fontSize={{ base: "15px", sm: "16px", md: "19px", lg: "21px" }}
            >
              상담부터 인허가, 시공까지 한 곳에서 진행합니다.
              <br />전국 어디든 상담합니다.
            </Text>
          </Impactor>
          <Impactor direction='bottom' delay={1.3}>
            <Stack direction={{ base: 'column', sm: 'row' }} gap={4} align='center' justify='center' mb={{ base: 5, md: 10 }}>
              <Button
                px={12}
                py={6}
                size='xl'
                shadow='xl'
                bg='#F97316'
                color='white'
                fontSize='xl'
                variant='solid'
                borderRadius='xl'
                fontWeight='800'
                letterSpacing='0.05em'
                fontFamily='NanumSquareNeo'
                transition='all 0.3s ease-in-out'
                textShadow="1px 1px 2px rgba(0,0,0,0.2)"
                _hover={{ transform: 'translateY(-3px)', bg: 'orange.600' }}
                onClick={() => {
                  navigate('/support/inquiry');
                }}
              >
                견적문의
              </Button>
            </Stack>
          </Impactor>
          <Impactor direction='bottom' delay={1.6}>
            <HeroEntries />
          </Impactor>
        </Stack>
      </Container>
  );
}
