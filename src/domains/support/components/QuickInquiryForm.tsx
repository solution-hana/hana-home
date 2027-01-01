import { useState } from 'react';

import { Box, Button, Checkbox, Field, Flex, Input, Text } from '@chakra-ui/react';

import { COMPANY_PHONE_NUMBER } from '@/shared/config/constants';
import { useMinSubmitTime } from '@/shared/hooks/useMinSubmitTime';
import { countLead } from '@/shared/utils/leadCounter';
import { trackNaverAdConversion } from '@/shared/utils/naverAd';
import { formatPhoneNumberInput, hasLotNumber, isValidPhoneNumber } from '@/shared/utils/validation';

import { useSendInquiry } from '@/domains/support/hooks/useInquiry';

import SimplePrivacyModal from './SimplePrivacyModal';

const PLACES = ['지붕', '땅'] as const;
type Place = (typeof PLACES)[number];

interface QuickValues {
  phone: string;
  address: string;
  place: Place | '';
  robot: string;
  agreement: boolean;
}

const initialValues: QuickValues = {
  phone: '',
  address: '',
  place: '',
  robot: '',
  agreement: false,
};

/** 제출 허용 최소 경과 시간(초). 칸이 3개뿐이라 긴 양식(5초)보다 짧게 둔다 */
const MIN_SUBMIT_SECONDS = 3;

const inputStyle = {
  borderRadius: 'lg',
  borderColor: 'gray.300',
  backgroundColor: 'white',
  _hover: { borderColor: 'orange.500', outlineColor: 'none' },
  _focus: { borderColor: 'orange.500', outlineColor: 'orange.400' },
} as const;

const labelStyle = {
  ms: 1,
  fontSize: 'md',
  fontWeight: '500',
  color: 'gray.700',
} as const;

/**
 * 간단 문의: 연락처 · 설치할 곳 주소(번지까지) · 설치 장소(지붕/땅) + 동의만 받는다. 나머지는 상담 때 묻는다.
 * - 주소는 번지까지 받아야 지붕과 땅을 미리 확인할 수 있다(대표 지시 2026-12-28). 시·군만 적으면 접수하지 않는다.
 * - 접수 메일은 긴 양식과 같은 길로 보낸다(제목·표시만 '간단 문의').
 * - 집계는 긴 양식과 같은 'lead' 한 건이다. 유입경로 칸이 없어 route 는 빈 값으로 들어간다.
 */
export default function QuickInquiryForm() {
  const [values, setValues] = useState<QuickValues>(initialValues);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const { isAllowedToSubmit } = useMinSubmitTime(MIN_SUBMIT_SECONDS);

  const update = <K extends keyof QuickValues>(key: K, value: QuickValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const { mutate: sendInquiryMutation, isPending } = useSendInquiry();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 숨긴 칸이 채워졌거나 너무 빨리 누르면 무시한다(봇 방지)
    if (values.robot) return;
    if (!isAllowedToSubmit()) return;

    let message = '';
    if (!values.phone.trim()) message = '연락처를 입력해 주세요.';
    else if (!isValidPhoneNumber(values.phone)) message = '연락처 형식이 올바르지 않습니다. (예: 010-1234-5678, 집 전화·대표번호도 됩니다)';
    else if (!values.address.trim()) message = '설치할 곳의 지번 주소를 입력해 주세요.';
    else if (!hasLotNumber(values.address)) message = `설치할 곳의 주소를 번지까지 적어 주세요. (예: 충남 논산시 ○○면 ○○리 123-4)\n주소를 모르시면 ${COMPANY_PHONE_NUMBER}로 전화해 주세요.`;
    else if (!values.place) message = '설치 장소를 선택해 주세요.';
    else if (!values.agreement) message = '개인정보 수집 및 이용에 동의해 주세요.';

    if (message) {
      alert(message);
      return;
    }

    sendInquiryMutation(
      {
        quick: true,
        name: '',
        phone: values.phone,
        address: values.address.trim(),
        content: `설치 장소: ${values.place}`,
        visitRoute: '',
        robot: '',
        agreement: true,
      },
      {
        onSuccess: () => {
          // 네이버 검색광고 전환(신청완료): 접수가 실제로 성공한 때에만 보낸다. 입력한 연락처·주소는 보내지 않는다.
          void trackNaverAdConversion('lead');
          // 문의 건수 집계: 건수만 보낸다. 연락처·주소·설치 장소는 보내지 않는다.
          countLead('lead');
          alert('문의가 접수되었습니다. 담당자가 연락드리겠습니다.');
          setValues(initialValues);
        },
        // 실패하면 다시 누를 수 있게 입력값은 그대로 둔다
        onError: () => alert('문의 접수에 실패했습니다. 잠시 후 다시 시도해 주세요.'),
      },
    );
  };

  return (
    <Box
      as="form"
      id="quickInquiryForm"
      onSubmit={handleSubmit}
      p={{ base: 5, md: 8 }}
      gap={5}
      width="100%"
      maxW={{ base: '100%', md: '640px' }}
      display="flex"
      flexDirection="column"
      borderWidth="1px"
      borderColor="gray.200"
      borderRadius={{ base: 'none', md: 'xl' }}
      fontFamily="Pretendard"
      backgroundColor="gray.50"
    >
      <Field.Root>
        <Field.Label {...labelStyle}>연락처</Field.Label>
        <Input
          type="tel"
          name="phone"
          inputMode="numeric"
          autoComplete="tel"
          value={values.phone}
          placeholder="예) 010-1234-5678"
          onChange={(e) => update('phone', formatPhoneNumberInput(e.target.value))}
          {...inputStyle}
        />
      </Field.Root>

      <Field.Root>
        <Field.Label {...labelStyle}>설치할 곳 지번 주소</Field.Label>
        <Input
          name="address"
          maxLength={100}
          autoComplete="off"
          value={values.address}
          placeholder="예) 충남 논산시 ○○면 ○○리 123-4"
          onChange={(e) => update('address', e.target.value)}
          {...inputStyle}
        />
        <Field.HelperText ms={1} fontSize="sm" color="gray.600">
          번지까지 있어야 지붕이나 땅을 확인할 수 있습니다. 지번을 모르시면 도로명 주소를 적어 주세요.
        </Field.HelperText>
      </Field.Root>

      <Box as="fieldset" border="none" p={0} m={0}>
        <Text as="legend" mb={1.5} {...labelStyle}>
          설치 장소
        </Text>
        <Flex gap={3}>
          {PLACES.map((place) => {
            const selected = values.place === place;
            return (
              <Button
                key={place}
                flex={1}
                py={5}
                type="button"
                fontSize="md"
                fontWeight="600"
                borderRadius="lg"
                borderWidth="1px"
                aria-pressed={selected}
                color={selected ? 'white' : 'gray.700'}
                borderColor={selected ? 'orange.600' : 'gray.300'}
                backgroundColor={selected ? 'orange.600' : 'white'}
                _hover={{ borderColor: 'orange.500' }}
                onClick={() => update('place', place)}
              >
                {place}
              </Button>
            );
          })}
        </Flex>
      </Box>

      <Flex alignItems="center" gap={2} flexWrap="wrap">
        <Checkbox.Root
          minH="44px"
          alignItems="center"
          colorPalette="orange"
          checked={values.agreement}
          onCheckedChange={(e) => update('agreement', !!e.checked)}
        >
          <Checkbox.HiddenInput />
          <Checkbox.Control
            borderRadius="sm"
            borderColor={values.agreement ? 'orange.500' : 'gray.300'}
            _hover={{ borderColor: 'orange.500', outlineColor: 'none' }}
          />
          <Checkbox.Label fontSize="sm" fontWeight="400" color="gray.600">
            개인정보 수집 및 이용에 동의합니다.
          </Checkbox.Label>
        </Checkbox.Root>
        <Button
          px={2}
          py={0}
          size="sm"
          minH="44px"
          type="button"
          fontWeight="400"
          color="gray.700"
          textDecoration="underline"
          backgroundColor="transparent"
          onClick={() => setPrivacyModalOpen(true)}
        >
          자세히보기
        </Button>
      </Flex>

      {/* 봇 방지 */}
      <Box display="none" aria-hidden="true">
        <input
          name="robot"
          tabIndex={-1}
          autoComplete="off"
          value={values.robot}
          onChange={(e) => update('robot', e.target.value)}
        />
      </Box>

      <Button
        py={6}
        size="xl"
        type="submit"
        fontSize="lg"
        color="white"
        fontWeight="600"
        borderRadius="xl"
        backgroundColor="orange.600"
        _hover={{ backgroundColor: 'orange.700' }}
        loading={isPending}
        disabled={isPending}
      >
        문의 남기기
      </Button>

      <SimplePrivacyModal open={privacyModalOpen} onOpenChange={setPrivacyModalOpen} />
    </Box>
  );
}
