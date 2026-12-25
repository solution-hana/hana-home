import type { NewsSource } from '@/types/news';

/** 본문 한 줄 안의 조각 — 문자열은 일반 글자, strong은 굵은 글자, link는 사이트 안 다른 쪽으로 가는 링크(to는 /로 시작하는 경로) */
export type ColumnInline = string | { strong: string } | { link: string; to: string };

/** 태양광 정보 글 본문 블록 */
export type ColumnBlock =
  | { type: 'heading'; text: string }
  | { type: 'list'; ordered?: boolean; items: ColumnInline[][] }
  /** compact: 칸이 적고 값이 짧은 표. 휴대폰에서도 카드로 풀지 않고 표 그대로 보여 준다 */
  | { type: 'table'; headers: string[]; rows: string[][]; compact?: boolean }
  | { type: 'note'; text: string }
  | { type: 'faq'; items: { question: string; answer: string | ColumnInline[] }[] };

/** 태양광 정보 글 1편 */
export interface Column {
  slug: string;
  /** 목록에서 제목 위에 보이는 분류 */
  category: string;
  title: string;
  summary: string;
  description: string;
  publishedAt: string;
  /** 글을 실제로 고친 날(YYYY-MM-DD). 고친 적이 없으면 비운다 */
  modifiedAt?: string;
  /** 본문 맨 위 '짧은 답' 문단 */
  answer: ColumnInline[];
  blocks: ColumnBlock[];
  /** 본문 맨 아래 맺음 문장 */
  closing: string;
  /** 글의 근거가 된 공식 원문(정부·공공기관 발표, 법령) */
  sources?: NewsSource[];
}
