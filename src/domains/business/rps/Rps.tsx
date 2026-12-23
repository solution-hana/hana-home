import { Box, Stack } from '@chakra-ui/react';

import RpsHeader from '@/domains/business/rps/RpsHeader';
import RpsExample from '@/domains/business/rps/RpsExample';
import RpsContents from '@/domains/business/rps/RpsContents';
import CompareTable from '@/domains/business/common/CompareTable';

import RecNotice2027 from '@/shared/components/common/RecNotice2027';

export default function Rps() {  
  return (
    <Box
      mb={24}
      mt={12}
      gap={12}
      p={{ base: 0, md: 12 }}
      width="100%"
      height="auto"
      maxW="1280px"
      overflow="hidden"
      direction="column"
      position="relative" 
    >
      <RpsHeader />

      <RecNotice2027 />

      <RpsContents />

      <Stack gap={12} p={{ base: 4, md: 0 }}>
        <CompareTable type="rps" />
      </Stack>

      <RpsExample />
    </Box>
  );
}