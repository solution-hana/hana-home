import { Box } from '@chakra-ui/react';

import HeroContents from './components/HeroContents';
import HeroBackgroundImages from './components/HeroBackgroundImages';

interface HeroProps {
  /** 머리 아래에 뜨는 공지 띠의 수. 두 건부터는 띠 높이만큼 첫 문구를 내린다 */
  noticeCount?: number;
}

export default function Hero({ noticeCount = 0 }: HeroProps) {
  return (
    <Box
      position='relative'
      w='100%'
      minH='100vh'
      overflow='hidden'
      _before={{
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        w: '100%',
        h: '100%',
        bgGradient: 'to-b',
        gradientFrom: 'blackAlpha.900',
        gradientVia: 'blackAlpha.600',
        gradientTo: 'whiteAlpha.500',
        opacity: 0.7,
        zIndex: 1,
        pointerEvents: 'none',
      }}
    >
      <HeroContents extraNotices={Math.max(0, noticeCount - 1)} />
      <HeroBackgroundImages />
    </Box>
  );
}