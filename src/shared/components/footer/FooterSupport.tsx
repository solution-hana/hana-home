import { Box, Button, Heading, Stack, Text } from '@chakra-ui/react';

import { COMPANY_KAKAO_ADD_FRIEND_URL, COMPANY_KAKAO_CHAT_URL, COMPANY_PHONE_HREF, COMPANY_PHONE_NUMBER } from '@/shared/config/constants';
import { countLead, trackKakaoClick } from '@/shared/utils/leadCounter';
import { trackNaverAdConversion } from '@/shared/utils/naverAd';
import { LucideMessageCircle, LucideUserPlus } from 'lucide-react';

export default function FooterSupport() {
  return (
    <Stack width='100%' align={{ base: 'center', md: 'stretch' }} mx='auto'>
      <Box
        p={8}
        gap={2}
        flex={1}
        display='flex'
        borderRadius='lg'
        alignItems='center'
        flexDirection='column'
        justifyContent='center'
        fontFamily='Pretendard'
        backgroundColor='gray.800'
      >
        <Heading fontSize='lg' fontWeight='medium' letterSpacing='0.05em' color='orange.600'>고객센터</Heading>

        <Text asChild fontSize='3xl' textAlign='center' fontWeight='semibold' color='gray.400'>
          <a href={COMPANY_PHONE_HREF} onClick={() => { countLead('call'); void trackNaverAdConversion('call'); }}>{COMPANY_PHONE_NUMBER}</a>
        </Text>

        <Text fontSize='xs' textAlign='center' fontWeight='medium' color='gray.400'>평일 10:00 - 17:00 <br />(공휴일, 주말 제외)</Text>

        <Button
          asChild
          size='sm'
          mt={2}
          px={5}
          width='full'
          borderRadius='lg'
          color='#191919'
          backgroundColor='#FEE500'
          _hover={{ backgroundColor: '#F5DC00' }}
          transition='all 0.3s ease-in-out'
        >
          <a
            href={COMPANY_KAKAO_ADD_FRIEND_URL}
            onClick={() => trackKakaoClick()}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='하나솔루션 카카오톡 채널 추가 (새 창)'
          >
            <LucideUserPlus size={14} />
            <Text fontSize='sm' fontWeight='semibold'>카카오톡 채널 추가</Text>
          </a>
        </Button>

        <Button
          size='sm'
          variant='plain'
          color='gray.400'
          borderColor='gray.400'
          borderRadius='lg'
          mt={0}
          px={5}
          width='full'
          _hover={{
            color: 'gray.200',
            borderColor: 'gray.200',
          }}
          transition='all 0.3s ease-in-out'
          onClick={() => { trackKakaoClick(); window.open(COMPANY_KAKAO_CHAT_URL, '_blank', 'noopener,noreferrer'); }}
        >
          <LucideMessageCircle size={14} />
          <Text fontSize='sm' fontWeight='semibold'>채널톡</Text>
        </Button>
      </Box>
    </Stack>
  );
}