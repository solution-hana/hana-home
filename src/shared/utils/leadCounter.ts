import { COMPANY_KAKAO_CHANNEL_URL, LEAD_COUNTER_URL } from '@/shared/config/constants';
import { trackNaverAdConversion } from '@/shared/utils/naverAd';

/**
 * 문의 건수 집계 (우리 집계 주소로 '건수·유입경로 분류'만 보낸다)
 *
 * - 이름·연락처·주소·문의 내용은 절대 보내지 않는다. 보내는 값은 아래 '정해진 목록' 중 하나뿐이다.
 * - 집계 주소(LEAD_COUNTER_URL)가 비어 있으면 아무것도 하지 않는다.
 * - 프리렌더(빌드 중 127.0.0.1)·로컬 개발·관리자 화면에서는 보내지 않는다.
 * - 실패해도 화면 동작에는 영향을 주지 않는다.
 */

export type LeadCountType = 'lead' | 'call' | 'kakao';

type InflowSource =
  | 'naver_ad' | 'naver_search' | 'naver_blog' | 'naver_etc'
  | 'google' | 'google_ad' | 'daum' | 'youtube' | 'instagram'
  | 'threads' | 'tiktok' | 'facebook' | 'kakao' | 'ai' | 'direct' | 'other';

const STORAGE_KEY = 'hana_inflow';

// 폼의 '유입경로' 선택값 → 집계용 코드
const VISIT_ROUTE_CODE: Record<string, string> = {
  '광고': 'ad',
  'SNS': 'sns',
  '블로그': 'blog',
  '검색엔진': 'search',
  '지인 소개': 'friend',
  '기타': 'etc',
};

function isEnabled() {
  if (!LEAD_COUNTER_URL) return false;
  if (typeof window === 'undefined') return false;
  if (['127.0.0.1', 'localhost'].includes(window.location.hostname)) return false;
  if (window.location.pathname.startsWith('/hana/back')) return false;

  return true;
}

// 들어온 주소의 꼬리표와 이전 페이지 주소로 유입경로를 분류한다. 분류 결과(코드)만 남기고 원래 주소·검색어는 버린다.
function classify(search: string, referrer: string): InflowSource {
  const params = new URLSearchParams(search);
  const has = (key: string) => params.has(key);
  const utm = (params.get('utm_source') ?? '').toLowerCase();

  // 네이버 검색광고 자동 추적 꼬리표
  if (has('n_media') || has('n_ad') || has('n_ad_group') || has('n_keyword') || has('NaPm')) return 'naver_ad';
  if (has('gclid') || has('gad_source')) return 'google_ad';

  let host = '';
  try {
    host = referrer ? new URL(referrer).hostname.toLowerCase() : '';
  } catch {
    host = '';
  }
  if (host.endsWith('solutionhana.co.kr')) host = '';

  const hint = `${utm} ${host}`;
  const includes = (...words: string[]) => words.some((word) => hint.includes(word));

  if (includes('blog.naver', 'naver_blog', 'naverblog')) return 'naver_blog';
  if (includes('search.naver')) return 'naver_search';
  if (includes('naver')) return 'naver_etc';
  if (includes('youtube', 'youtu.be')) return 'youtube';
  if (includes('instagram')) return 'instagram';
  if (includes('threads')) return 'threads';
  if (includes('tiktok')) return 'tiktok';
  if (includes('facebook', 'fb.')) return 'facebook';
  if (includes('kakao')) return 'kakao';
  if (includes('chatgpt', 'openai', 'perplexity', 'gemini', 'copilot', 'claude')) return 'ai';
  if (includes('google')) return 'google';
  if (includes('daum')) return 'daum';
  if (!utm && !host) return 'direct';

  return 'other';
}

// 영문·숫자·/-_ 로만 된 경로만 보낸다(한글·물음표 뒤 값은 버린다)
function safePath(pathname: string) {
  return /^\/[A-Za-z0-9/_-]{0,59}$/.test(pathname) ? pathname : '/';
}

// 광고 캠페인 표시: 영문·숫자·-_ 로만 된 꼬리표만 남긴다(한글 검색어는 버린다)
function campaign(search: string) {
  const params = new URLSearchParams(search);
  const value = params.get('utm_campaign') ?? params.get('n_ad_group') ?? '';

  return /^[A-Za-z0-9_-]{1,40}$/.test(value) ? value : '';
}

function readInflow(): { src: InflowSource; path: string; camp?: string } | null {
  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

// 사이트에 처음 들어온 순간의 유입경로를 한 번만 기억한다(탭을 닫으면 사라진다)
export function rememberInflow() {
  if (!isEnabled()) return;
  if (readInflow()) return;

  const inflow = {
    src: classify(window.location.search, document.referrer),
    path: safePath(window.location.pathname),
    camp: campaign(window.location.search),
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(inflow));
  } catch {
    // 저장이 막힌 브라우저에서는 기억하지 않는다
  }
}

// 문의 접수 성공·전화 버튼 누름·카톡 버튼 누름을 각각 따로 한 건씩 센다
export function countLead(type: LeadCountType, visitRoute?: string) {
  if (!isEnabled()) return;

  const inflow = readInflow() ?? { src: 'direct' as InflowSource, path: '/', camp: '' };
  const body = JSON.stringify({
    t: type,
    src: inflow.src,
    route: type === 'lead' ? VISIT_ROUTE_CODE[visitRoute ?? ''] ?? '' : '',
    path: inflow.path,
    page: safePath(window.location.pathname),
    camp: inflow.camp ?? '',
  });

  try {
    // 단순 요청(text/plain)으로 보내 사전 확인 요청 없이 한 번에 끝낸다. 전화 앱으로 넘어가도 끊기지 않게 keepalive.
    void fetch(LEAD_COUNTER_URL, {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'text/plain' },
      keepalive: true,
      credentials: 'omit',
    }).catch(() => undefined);
  } catch {
    // 집계 실패는 무시한다
  }
}

// 카카오톡 상담·채널 링크를 누르면 카톡 버튼 누름으로 세고, 네이버 검색광고 전환(문의/상담하기)도 보낸다
export function trackKakaoClick() {
  countLead('kakao');
  void trackNaverAdConversion('inquiry');
}

// 주소가 카카오톡 채널 링크일 때만 센다(유튜브·블로그 같은 다른 소셜 링크는 세지 않는다)
export function trackIfKakao(url: string) {
  if (url.startsWith(COMPANY_KAKAO_CHANNEL_URL.replace(/\/$/, ''))) trackKakaoClick();
}
