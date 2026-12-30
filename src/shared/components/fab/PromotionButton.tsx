import { useState } from 'react';
import { X } from 'lucide-react';

import { Flex, Image, Collapsible, Link, Box, Text } from '@chakra-ui/react';

import { COMPANY_PHONE_HREF, PROMOTION_KAKAO_LINK, PROMOTION_NAV_LINKS } from '@/shared/config/constants';
import { countLead, trackIfKakao } from '@/shared/utils/leadCounter';
import { trackNaverAdConversion } from '@/shared/utils/naverAd';

interface ChannelLinkProps {
  name: string;
  image: string;
  url: string;
  /** PC 화면에서만 보인다(휴대폰은 아래 상담 줄에 같은 단추가 있다) */
  desktopOnly?: boolean;
}

// 아이콘과 이름을 같이 보여 준다. 휴대폰: 아이콘 아래 이름(가로 줄) / PC: 이름 옆 아이콘(세로 줄)
function ChannelLink({ name, image, url, desktopOnly }: ChannelLinkProps) {
  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      display={desktopOnly ? { base: 'none', md: 'flex' } : 'flex'}
      flexDirection={{ base: 'column', md: 'row' }}
      alignItems="center"
      justifyContent={{ base: 'center', md: 'flex-end' }}
      gap={{ base: 0.5, md: 2 }}
      w={{ base: 'auto', md: 'full' }}
      minW={{ base: '46px', md: 'auto' }}
      outline="none"
      textDecoration="none"
      transition="all 0.3s ease"
      _hover={{ transform: 'scale(1.06)', textDecoration: 'none' }}
      onClick={() => trackIfKakao(url)}
    >
      <Text
        order={{ base: 1, md: 0 }}
        fontFamily="Pretendard"
        fontSize={{ base: '10px', md: 'sm' }}
        fontWeight="700"
        color="gray.800"
        whiteSpace="nowrap"
        letterSpacing="-0.02em"
      >
        {name}
      </Text>
      <Image src={image} alt="" width={{ base: 9, md: 11 }} height={{ base: 9, md: 11 }} objectFit="contain" />
    </Link>
  );
}

export function PromotionButton() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible.Root position="relative" open={open} onOpenChange={(details) => setOpen(details.open)}>
      <Collapsible.Content overflow="visible">
        {/* 휴대폰: 단추 왼쪽에 가로 한 줄로 펼친다(첫 문구와 입구 칸을 가리지 않게) / PC: 단추 위로 세로로 펼친다 */}
        <Flex
          position={{ base: 'absolute', md: 'static' }}
          right={{ base: 'calc(100% + 18px)', md: 'auto' }}
          bottom={{ base: 0, md: 'auto' }}
          mb={{ base: 0, md: 2 }}
          px={{ base: 2, md: 1 }}
          py={{ base: 1.5, md: 0 }}
          gap={{ base: 1, md: 2.5 }}
          alignItems={{ base: 'flex-start', md: 'flex-end' }}
          flexDirection={{ base: 'row', md: 'column' }}
          justifyContent="center"
          rounded={{ base: '2xl', md: 'none' }}
          backgroundColor={{ base: 'whiteAlpha.950', md: 'transparent' }}
          boxShadow={{ base: '0 1px 8px -4px rgba(0,0,0,0.8)', md: 'none' }}
        >
          <Box
            display={{ base: 'none', md: 'block' }}
            w="full"
            py={2}
            mt={2}
            cursor="default"
            fontFamily="Pretendard"
            borderBottomWidth="1px"
            borderBottomColor="gray.300"
          >
            <Text
              fontSize="sm"
              color="gray.900"
              fontWeight="bold"
              textAlign="center"
            >
              견적문의
            </Text>
            <Text
              asChild
              display="block"
              fontSize="lg"
              fontWeight="bold"
              color="orange.600"
              textAlign="center"
            >
              <a href={COMPANY_PHONE_HREF} onClick={() => { countLead('call'); void trackNaverAdConversion('call'); }}>
                1577-1497
              </a>
            </Text>
          </Box>
          <ChannelLink {...PROMOTION_KAKAO_LINK} desktopOnly />
          {PROMOTION_NAV_LINKS.map((link) => (
            <ChannelLink key={link.name} {...link} />
          ))}
        </Flex>
      </Collapsible.Content>
      {/* Collapse Trigger */}
      <Collapsible.Trigger
        display="flex"
        alignItems="center"
        justifyContent="center"
        ml="auto"
        aria-label={open ? '영상·소식 닫기' : '영상·소식 보기(블로그, 유튜브, 인스타그램, 틱톡, 스레드)'}
      >
        <Flex
          w="52px"
          h="52px"
          color="white"
          cursor="pointer"
          alignItems="center"
          justifyContent="center"
          borderRadius="full"
          transition="all 0.3s ease"
          backgroundColor="orange.600"
          boxShadow="0 1px 8px -4px rgba(0,0,0,0.8)"
          _hover={{ transform: 'scale(1.05)' }}
        >
          {open ? (
            <X width={20} height={20} strokeWidth={2.5} />
          ) : (
            <Text fontFamily="Pretendard" fontSize="12px" fontWeight="800" lineHeight="1.25" textAlign="center">
              영상<br />소식
            </Text>
          )}
        </Flex>
      </Collapsible.Trigger>
    </Collapsible.Root>
  );
}
