import { Link as RouterLink } from 'react-router-dom';
import { Building2, Factory, House, Mountain } from 'lucide-react';
import { Box, SimpleGrid, Text } from '@chakra-ui/react';

// 고객이 가진 것(지붕·땅)으로 고르는 입구. 기존 사업 소개 화면으로 이어진다.
const ENTRIES = [
  { icon: Factory, title: '공장·창고 지붕', desc: '전기요금 줄이기, 전기 팔기', href: '/business/ppa' },
  { icon: Building2, title: '축사 지붕', desc: '축사 위에서 전기 만들어 팔기', href: '/business/rps' },
  { icon: House, title: '주택 지붕', desc: '집에서 쓰는 전기 줄이기', href: '/business/solar-home' },
  { icon: Mountain, title: '땅(토지)', desc: '설치가 되는 땅인지 확인', href: '/support/inquiry' },
] as const;

export default function HeroEntries() {
  return (
    <Box w="full" fontFamily="Pretendard">
      <Text
        mb={2.5}
        color="white"
        fontSize={{ base: '14px', md: '16px' }}
        fontWeight="700"
        textAlign={{ base: 'left', md: 'center' }}
        textShadow="1px 1px 2px rgba(0,0,0,0.3)"
      >
        가지고 계신 곳을 골라 주세요
      </Text>
      <SimpleGrid data-hero-entries columns={{ base: 2, md: 4 }} gap={{ base: 2.5, md: 4 }}>
        {ENTRIES.map((entry) => (
          <Box
            key={entry.title}
            asChild
            display="block"
            p={{ base: '12px', md: '18px' }}
            bg="whiteAlpha.950"
            color="gray.900"
            rounded="xl"
            textAlign="left"
            boxShadow="0 4px 14px rgba(0,0,0,0.25)"
            transition="transform 0.2s ease"
            _hover={{ transform: 'translateY(-3px)' }}
          >
            <RouterLink to={entry.href}>
              <entry.icon width={24} height={24} strokeWidth={1.8} color="#F97316" aria-hidden />
              <Text mt={1.5} fontSize={{ base: '16px', md: '18px' }} fontWeight="700" wordBreak="keep-all">
                {entry.title}
              </Text>
              <Text mt={0.5} fontSize={{ base: '12px', md: '13px' }} color="gray.600" wordBreak="keep-all">
                {entry.desc}
              </Text>
            </RouterLink>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
