import { Box, Flex, Link, Text } from '@chakra-ui/react';

import { HEADER_MENU } from '@/shared/config/constants';

// 헤더 메뉴는 펼칠 때만 그려져서, 처음 받은 HTML 에는 하위 쪽으로 가는 링크가 없다.
// 같은 목록을 푸터에 항상 그려 모든 쪽에서 하위 쪽으로 갈 수 있게 한다.
// 다른 사이트(유튜브·블로그 등)는 푸터 소셜 칸에 이미 있어 여기서는 뺀다.
const SITE_MAP = HEADER_MENU.map((menu) => ({
  name: menu.name,
  childMenu: menu.childMenu.filter((child) => child.path.startsWith('/')),
}));

export default function FooterSiteMap() {
  return (
    <Box
      as='nav'
      aria-label='전체 메뉴'
      maxW='1280px'
      mx='auto'
      px={{ base: '24px', md: '40px' }}
      py={{ base: '24px', md: '28px' }}
      fontFamily='Pretendard'
    >
      <Flex
        direction='column'
        gap='10px'
        align={{ base: 'center', md: 'flex-start' }}
        textAlign={{ base: 'center', md: 'left' }}
      >
        {SITE_MAP.map((menu) => (
          <Flex
            key={menu.name}
            wrap='wrap'
            columnGap='14px'
            rowGap='6px'
            align='center'
            justify={{ base: 'center', md: 'flex-start' }}
          >
            <Text fontSize='sm' fontWeight='medium' color='gray.300' minW={{ md: '72px' }}>
              {menu.name}
            </Text>
            {menu.childMenu.map((child) => (
              <Link
                key={child.path}
                href={child.path}
                outline='none'
                fontSize='sm'
                color='gray.400'
                _hover={{ color: 'gray.200' }}
                transition='all 0.3s ease-in-out'
              >
                {child.name}
              </Link>
            ))}
          </Flex>
        ))}
      </Flex>
    </Box>
  );
}
