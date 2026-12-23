/**
 * 문의 접수 요청의 응답이 '실제로 성공'인지 가린다. 성공이 아니면 오류를 던진다.
 *
 * - 서버가 4xx·5xx로 답하면 실패다(본문이 JSON이어도 실패).
 * - 200으로 답했더라도 본문에 실패 표시가 있으면 실패로 본다.
 *   접수 함수(send-mail)의 응답 모양은 저장소에 없어 확인하지 못했다.
 *   그래서 메일 서비스가 흔히 쓰는 표시(error 값이 있음, statusCode 400 이상, success/ok 가 false)만 실패로 본다.
 * - 200인데 본문이 비었거나 JSON이 아니면 성공으로 본다(서버가 본문 없이 성공을 알릴 수 있어서).
 *
 * 이 파일은 다른 모듈을 불러오지 않는다(scripts/test-inquiry-response.mjs 가 그대로 불러 시험한다).
 */
export interface InquiryResponseLike {
  ok: boolean;
  status: number;
  text: () => Promise<string>;
}

export class InquirySendError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'InquirySendError';
    this.status = status;
  }
}

const hasFailureMark = (body: unknown): boolean => {
  if (!body || typeof body !== 'object') {
    return false;
  }

  const data = body as Record<string, unknown>;

  if (data.error) {
    return true;
  }

  if (typeof data.statusCode === 'number' && data.statusCode >= 400) {
    return true;
  }

  return data.success === false || data.ok === false;
};

export const readInquiryResponse = async (response: InquiryResponseLike): Promise<unknown> => {
  const raw = await response.text().catch(() => '');
  let body: unknown = null;

  try {
    body = raw ? JSON.parse(raw) : null;
  } catch {
    body = null;
  }

  if (!response.ok) {
    throw new InquirySendError(`문의 접수 실패 (HTTP ${response.status})`, response.status);
  }

  if (hasFailureMark(body)) {
    throw new InquirySendError('문의 접수 실패 (응답 본문에 실패 표시)', response.status);
  }

  return body;
};
