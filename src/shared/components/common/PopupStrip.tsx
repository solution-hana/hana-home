import { useState } from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';

import Popup from '@/shared/components/common/Popup';
import { hidePopupForToday, isPopupHiddenForToday } from '@/shared/utils/storage';
import { isExternalUrl, toSiteUrl } from '@/shared/utils/url';

interface PopupStripProps {
  title: string;
  text?: string;
  imageUrl?: string;
  link?: string;
  /** '오늘 하루 보지 않기' localStorage 키 (기존 팝업과 같은 키를 쓴다) */
  storageKey: string;
  /** 오늘 하루 닫았을 때 알린다(첫 화면이 띠 수를 다시 세는 데 쓴다) */
  onClosed?: () => void;
}

/**
 * 첫 화면 공지를 한 줄 띠로 보여 준다.
 * - 큰 팝업이 첫 문구와 문의 단추를 가리지 않도록 머리 아래 한 줄만 차지한다.
 * - '보기': 이동할 주소가 있으면 그 주소로 가고, 없으면 원래 팝업 내용을 띠 아래에 펼친다.
 * - '오늘 닫기': 오늘 하루 보이지 않는다.
 */
export default function PopupStrip({ title, text, imageUrl, link, storageKey, onClosed }: PopupStripProps) {
  const [visible, setVisible] = useState(() => !isPopupHiddenForToday(storageKey));
  const [expanded, setExpanded] = useState(false);

  if (!visible) {
    return null;
  }

  // 관리자 화면에서 넣은 주소라도 http(s)·사이트 안 경로가 아니면 쓰지 않는다
  const safeLink = toSiteUrl(link);
  const hasDetail = Boolean(imageUrl || text);
  const summary = text?.split('\n')[0]?.trim();

  const handleClose = () => {
    hidePopupForToday(storageKey);
    setVisible(false);
    onClosed?.();
  };

  const viewStyle = {
    flexShrink: 0,
    fontSize: '13px',
    fontWeight: '700',
    color: 'white',
    textDecoration: 'underline',
    textUnderlineOffset: '3px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  } as const;

  return (
    <Box w="full">
      <Flex
        role="region"
        aria-label={`공지: ${title}`}
        align="center"
        gap={2}
        minH="40px"
        px={3}
        bg="#0f2a6b"
        color="white"
        rounded="lg"
        borderBottomWidth="2px"
        borderBottomColor="#F97316"
        fontFamily="Pretendard"
        boxShadow="0 2px 8px rgba(0,0,0,0.25)"
      >
        <Text flex="1" minW={0} fontSize={{ base: '13px', md: '14px' }} fontWeight="600" lineHeight="1.35" py={1.5} lineClamp={{ base: 2, md: 1 }} wordBreak="keep-all">
          <Text as="span" color="#FFB347" fontWeight="700">{title}</Text>
          {summary ? ` · ${summary}` : ''}
        </Text>

        {safeLink ? (
          <Text asChild {...viewStyle}>
            <a
              href={safeLink}
              target={isExternalUrl(safeLink) ? '_blank' : undefined}
              rel={isExternalUrl(safeLink) ? 'noopener noreferrer' : undefined}
            >
              보기
            </a>
          </Text>
        ) : hasDetail ? (
          <Text asChild {...viewStyle}>
            <button type="button" aria-expanded={expanded} onClick={() => setExpanded((prev) => !prev)}>
              {expanded ? '접기' : '보기'}
            </button>
          </Text>
        ) : null}

        <Box
          asChild
          flexShrink={0}
          px={1.5}
          py={1}
          fontSize="12px"
          fontWeight="600"
          whiteSpace="nowrap"
          cursor="pointer"
          opacity={0.85}
          borderLeftWidth="1px"
          borderLeftColor="whiteAlpha.400"
          _hover={{ opacity: 1 }}
        >
          <button type="button" onClick={handleClose}>
            오늘 닫기
          </button>
        </Box>
      </Flex>

      {!safeLink && hasDetail && expanded && (
        <Box mt={2}>
          <Popup
            title={title}
            text={text}
            imageUrl={imageUrl}
            open
            onOpenChange={(open) => {
              if (open) return;
              setExpanded(false);
              // 펼친 공지에서 '오늘 하루 보지 않기'를 눌렀으면 띠도 같이 닫는다
              if (isPopupHiddenForToday(storageKey)) {
                setVisible(false);
                onClosed?.();
              }
            }}
            storageKey={storageKey}
          />
        </Box>
      )}
    </Box>
  );
}
