import {
  FAQ_ITEMS,
  HEADER_MENU,
  COMPANY_NAME,
  COMPANY_EMAIL,
  COMPANY_ADDRESS,
  COMPANY_TIKTOK_URL,
  COMPANY_THREAD_URL,
  COMPANY_YOUTUBE_URL,
  COMPANY_FAX_NUMBER,
  COMPANY_PHONE_NUMBER,
  COMPANY_INSTAGRAM_URL,
  COMPANY_NAVER_BLOG_URL,
  COMPANY_REPRESENTATIVE,
  COMPANY_BUSINESS_NUMBER,
  COMPANY_KAKAO_CHANNEL_URL,
} from './constants';
import { COLUMNS, findColumn } from './columns';
import { NEWS, findNews } from './news';
import type { ColumnInline } from '@/types/column';

// canonical·og:url·JSON-LD가 공유하는 기준 도메인
export const SITE_URL = 'https://www.solutionhana.co.kr';

export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

export interface PageSeo {
  title: string;
  description: string;
}

export const DEFAULT_SEO: PageSeo = {
  // 검색어 '하나솔루션'과 그대로 맞도록 첫 화면 제목은 상호(괄호 없는 이름)로 시작한다
  title: '하나솔루션 - 태양광 에너지 솔루션 | (주)하나솔루션',
  description: '(주)하나솔루션은 공장·축사 지붕과 토지에 태양광 발전소를 설계·시공·유지보수하는 태양광 전문기업입니다. 발전사업 RPS, 자가용 PPA, RE100, 리파워링을 함께 다룹니다.',
};

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': DEFAULT_SEO,

  '/about/introduction': {
    title: '회사소개 | (주)하나솔루션',
    description: '(주)하나솔루션은 태양광 발전소를 설계·시공하는 태양광 에너지 전문기업입니다. 품질경영시스템 인증과 중소벤처기업 확인서를 보유하고 전기공사업 등록(서울-06429) 기반으로 시공합니다.',
  },
  '/about/location': {
    title: '오시는 길 | (주)하나솔루션',
    description: `(주)하나솔루션 찾아오시는 길과 방문 상담 안내. 방문 전 대표번호 ${COMPANY_PHONE_NUMBER}로 먼저 연락해 주세요.`,
  },

  '/business/solar-home': {
    title: '가정용 태양광 | (주)하나솔루션',
    description: '가정용 태양광은 주택 지붕·마당에 설치해 직접 생산한 전기를 우선 사용하고 남은 전력을 한전으로 역전송해 전기요금에서 차감하는 상계거래 방식입니다. 설치 조건과 절감 효과를 안내합니다.',
  },
  '/business/solar-parking': {
    title: '주차장 태양광 | (주)하나솔루션',
    description: '주차장 상부 유휴공간에 태양광 구조물을 설치해 발전 수익과 차량 보호 효과를 동시에 얻는 주차장 태양광 사업을 안내합니다.',
  },
  '/business/ppa': {
    title: '자가용 PPA | (주)하나솔루션',
    description: '자가소비형 PPA는 건물 지붕에 태양광 설비를 설치해 생산 전력을 사업장에서 우선 사용하고 잉여 전력을 판매하는 방식입니다. 발전사업과 무엇이 다른지 표로 비교합니다.',
  },
  '/business/rps': {
    title: '발전사업 RPS | (주)하나솔루션',
    description: '태양광으로 만든 전기를 파는 발전사업입니다. 2027년 1월 1일부터 발전사업허가를 새로 받는 곳은 입찰에서 선정되면 장기 고정가격으로 계약합니다. 사업성 검토부터 인허가, 시공까지 지원합니다.',
  },
  '/business/re100': {
    title: 'RE100 | (주)하나솔루션',
    description: '기업이 사용하는 전력을 재생에너지로 전환하는 RE100 이행을 위한 태양광 설비 구축과 이행 수단을 안내합니다.',
  },
  '/business/re-powering': {
    title: '리파워링 | (주)하나솔루션',
    description: '노후 태양광 설비의 발전량 저하 원인을 진단하고 모듈·인버터 교체로 발전 효율을 회복하는 리파워링 절차와 기대 효과를 안내합니다.',
  },
  '/business/solar-cleaning': {
    title: '태양광 모듈 청소 | (주)하나솔루션',
    description: '먼지·황사·조류 배설물로 인한 태양광 모듈 오염은 발전량을 떨어뜨립니다. 전문 장비를 이용한 모듈 청소 방법과 발전량 회복 효과를 안내합니다.',
  },
  '/business/profit-calculator': {
    title: '예상 수익 계산기 | (주)하나솔루션',
    description: '설치 주소와 용량을 넣어 태양광 발전 예상 수익을 어림해 보세요. 새로 시작하는 분은 장기계약 기준 참고 단가로, 이미 발전소가 있는 분은 SMP·REC 시세로 계산합니다.',
  },

  '/portfolio/ppa': {
    title: 'PPA 시공사례 | (주)하나솔루션',
    description: '(주)하나솔루션이 수행한 자가소비형 PPA 태양광 시공사례입니다. 설치 현장과 용량별 실적을 확인하실 수 있습니다.',
  },
  '/portfolio/rps': {
    title: 'RPS 시공사례 | (주)하나솔루션',
    description: '(주)하나솔루션이 수행한 발전사업(RPS) 태양광 시공사례입니다. 지역별·용량별 발전소 구축 실적을 확인하실 수 있습니다.',
  },
  '/portfolio/residential': {
    title: '가정용 시공사례 | (주)하나솔루션',
    description: '(주)하나솔루션이 시공한 가정용(상계거래형) 태양광 설치 사례입니다. 주택 유형별 설치 모습을 확인하실 수 있습니다.',
  },
  '/portfolio/electrical-work': {
    title: '전기공사업 시공사례 | (주)하나솔루션',
    description: '(주)하나솔루션의 전기공사업 등록(서울-06429) 기반 전기설비 공사 수행 실적입니다.',
  },

  '/promotion/social-contribution': {
    title: '사회공헌 | (주)하나솔루션',
    description: '(주)하나솔루션이 지역사회와 함께한 사회공헌 활동과 나눔 사례를 소개합니다.',
  },
  '/promotion/column': {
    title: '태양광 정보 | (주)하나솔루션',
    description: '공장·축사·창고 지붕, 농지·임야, 설치 비용과 수익, 인허가·한전 연계까지 태양광 설치 전에 많이 묻는 질문을 쉽게 풀어 드립니다.',
  },
  ...Object.fromEntries(COLUMNS.map((column) => [
    `/promotion/column/${column.slug}`,
    { title: `${column.title} | 태양광 정보 | (주)하나솔루션`, description: column.description },
  ])),
  '/promotion/news': {
    title: '태양광 뉴스 | (주)하나솔루션',
    description: '정부·공공기관 공식 발표를 근거로 태양광 정책, 지원사업, REC·SMP 제도 변화를 정리한 (주)하나솔루션의 태양광 뉴스입니다.',
  },
  ...Object.fromEntries(NEWS.map((article) => [
    `/promotion/news/${article.slug}`,
    { title: `${article.title} | 태양광 뉴스 | (주)하나솔루션`, description: article.description },
  ])),

  '/support/faq': {
    title: '자주 묻는 질문 | (주)하나솔루션',
    description: '태양광 설치 비용, 상계거래, PPA, RPS, 설치 기간 등 태양광 사업에 대해 가장 많이 묻는 질문과 답변을 모았습니다.',
  },
  '/support/notice': {
    title: '공지사항 | (주)하나솔루션',
    description: '(주)하나솔루션의 공지사항과 태양광 지원사업·제도 변경 소식을 전해드립니다.',
  },
  '/support/inquiry': {
    title: '견적문의 | (주)하나솔루션',
    description: `태양광 설치 상담과 견적을 신청하세요. 대표번호 ${COMPANY_PHONE_NUMBER} 또는 온라인 문의로 접수하실 수 있습니다.`,
  },
};

// 공지사항 상세는 DB에서 불러온 제목·본문으로 메타데이터를 구성한다
export function buildNoticeSeo(title: string, contentText: string): PageSeo {
  const description = contentText.trim().replace(/\s+/g, ' ').slice(0, 160);

  return {
    title: `${title} | 공지사항 | (주)하나솔루션`,
    description: description || PAGE_SEO['/support/notice'].description,
  };
}

// PAGE_SEO에 없는 경로는 상위 경로로 거슬러 올라가며 탐색한다 (예: /support/notice/12 → /support/notice)
export function resolvePageSeo(pathname: string): PageSeo {
  const segments = pathname.replace(/\/+$/, '').split('/').filter(Boolean);

  for (let depth = segments.length; depth > 0; depth -= 1) {
    const candidate = `/${segments.slice(0, depth).join('/')}`;

    if (PAGE_SEO[candidate]) {
      return PAGE_SEO[candidate];
    }
  }

  return DEFAULT_SEO;
}

// 주소 상수의 '(본사)' 같은 접두 표기는 구조화 데이터에 넣지 않는다
const STREET_ADDRESS = COMPANY_ADDRESS.replace(/^\s*\([^)]*\)\s*/, '');

const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: STREET_ADDRESS,
  addressCountry: 'KR',
};

// 기본값이 외부 URL이 아닌 소셜 링크(/preparation 등)는 sameAs에서 제외한다
const SOCIAL_PROFILE_URLS = [
  COMPANY_NAVER_BLOG_URL,
  COMPANY_KAKAO_CHANNEL_URL,
  COMPANY_YOUTUBE_URL,
  COMPANY_TIKTOK_URL,
  COMPANY_INSTAGRAM_URL,
  COMPANY_THREAD_URL,
].filter((url) => url.startsWith('http'));

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SITE_NAME = '하나솔루션';

// 회사소개 쪽 요약 문단과 같은 내용으로 맞춘다
const ORGANIZATION_DESCRIPTION = '(주)하나솔루션은 공장·축사·창고 지붕과 토지에 태양광 발전소를 설계·시공하는 태양광 전문기업입니다. 전국에서 시공하며 사업성 검토와 설계부터 인허가, 시공, 사용전검사까지 맡아 진행합니다.';

const ORGANIZATION_TOPICS = [
  '공장 지붕 태양광',
  '축사 지붕 태양광',
  '창고 지붕 태양광',
  '토지 태양광 발전소',
  '태양광 발전사업 RPS',
  '자가용 PPA',
  'RE100',
  '태양광 리파워링',
];

// 사업 소개 쪽 경로(계산 도구인 예상 수익 계산기는 서비스 소개가 아니라서 뺀다)
const SERVICE_PATHS = [
  '/business/solar-home',
  '/business/solar-parking',
  '/business/ppa',
  '/business/rps',
  '/business/re100',
  '/business/re-powering',
  '/business/solar-cleaning',
];

// 검색엔진·생성형 AI가 회사 엔티티를 식별하는 기준 노드
export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    // 검색엔진이 사이트·회사 이름으로 쓰는 값: 사람들이 검색하는 '하나솔루션'을 대표 이름으로, 표기 변형은 alternateName 으로 둔다
    name: SITE_NAME,
    legalName: '주식회사 하나솔루션',
    alternateName: ['(주)하나솔루션', COMPANY_NAME, '하나솔루션 태양광'],
    url: SITE_URL,
    logo: `${SITE_URL}/favicon-512.png`,
    image: OG_IMAGE_URL,
    email: COMPANY_EMAIL,
    telephone: COMPANY_PHONE_NUMBER,
    faxNumber: COMPANY_FAX_NUMBER,
    taxID: COMPANY_BUSINESS_NUMBER,
    address: POSTAL_ADDRESS,
    employee: {
      '@type': 'Person',
      name: COMPANY_REPRESENTATIVE,
      jobTitle: '대표',
    },
    sameAs: SOCIAL_PROFILE_URLS,
    description: ORGANIZATION_DESCRIPTION,
    areaServed: { '@type': 'Country', name: '대한민국' },
    knowsAbout: ORGANIZATION_TOPICS,
    // 사업 소개 쪽과 같은 목록을 서비스 목록으로 싣는다
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '태양광 서비스',
      itemListElement: SERVICE_PATHS.map((path) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': `${SITE_URL}${path}#service`,
          name: PAGE_SEO[path].title.split(' | ')[0],
          url: `${SITE_URL}${path}`,
        },
      })),
    },
  };
}

// 검색 결과에 표시되는 사이트 이름의 기준 노드(첫 화면에만 싣는다)
export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    alternateName: ['(주)하나솔루션', '하나솔루션 태양광'],
    url: SITE_URL,
    inLanguage: 'ko-KR',
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function buildFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/support/faq#faqpage`,
    mainEntity: FAQ_ITEMS.filter((item) => item.isVisible).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

// 태양광 정보 상세 경로(/promotion/column/<slug>)의 글을 Article 노드로 만든다
function buildColumnArticleJsonLd(pathname: string) {
  const column = findColumn(pathname.match(/^\/promotion\/column\/([^/]+)\/?$/)?.[1]);

  if (!column) {
    return undefined;
  }

  const url = `${SITE_URL}/promotion/column/${column.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: column.title,
    description: column.description,
    datePublished: column.publishedAt,
    dateModified: column.modifiedAt ?? column.publishedAt,
    url,
    mainEntityOfPage: url,
    image: OG_IMAGE_URL,
    inLanguage: 'ko-KR',
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    ...(column.sources && column.sources.length > 0
      ? {
          // 글의 근거가 된 공식 원문 — 생성형 AI가 사실 출처를 확인할 수 있게 한다
          isBasedOn: column.sources.map((source) => source.url),
          citation: column.sources.map((source) => ({
            '@type': 'CreativeWork',
            name: source.name,
            url: source.url,
            datePublished: source.publishedAt,
          })),
        }
      : {}),
  };
}

// 태양광 뉴스 상세 경로(/promotion/news/<slug>)의 기사를 NewsArticle 노드로 만든다
function buildNewsArticleJsonLd(pathname: string) {
  const article = findNews(pathname.match(/^\/promotion\/news\/([^/]+)\/?$/)?.[1]);

  if (!article) {
    return undefined;
  }

  const url = `${SITE_URL}/promotion/news/${article.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    '@id': `${url}#article`,
    headline: article.title,
    alternativeHeadline: article.subtitle,
    description: article.description,
    articleSection: article.category,
    datePublished: article.publishedAt,
    dateModified: article.modifiedAt ?? article.publishedAt,
    url,
    mainEntityOfPage: url,
    image: OG_IMAGE_URL,
    inLanguage: 'ko-KR',
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    // 기사 근거가 된 공식 원문 — 생성형 AI가 사실 출처를 확인할 수 있게 한다
    isBasedOn: article.sources.map((source) => source.url),
    citation: article.sources.map((source) => ({
      '@type': 'CreativeWork',
      name: source.name,
      url: source.url,
      datePublished: source.publishedAt,
    })),
  };
}

// 본문 조각(굵은 글자·링크 포함)을 구조화 데이터용 일반 글자로 바꾼다
function inlineToText(inlines: ColumnInline[]) {
  return inlines
    .map((inline) => {
      if (typeof inline === 'string') {
        return inline;
      }

      return 'link' in inline ? inline.link : inline.strong;
    })
    .join('');
}

// 태양광 정보 상세의 질문과 답을 FAQPage 노드로 만든다.
// 화면에 실제로 보이는 것만 쓴다: 질문형 제목 + 맨 위 '짧은 답', 본문의 '자주 묻는 질문' 블록.
function buildColumnFaqJsonLd(pathname: string) {
  const column = findColumn(pathname.match(/^\/promotion\/column\/([^/]+)\/?$/)?.[1]);

  if (!column) {
    return undefined;
  }

  const questions: { question: string; answer: string }[] = [];
  const titleQuestionEnd = column.title.indexOf('?');

  if (titleQuestionEnd !== -1) {
    questions.push({
      question: column.title.slice(0, titleQuestionEnd + 1),
      answer: inlineToText(column.answer),
    });
  }

  column.blocks.forEach((block) => {
    if (block.type === 'faq') {
      questions.push(
        ...block.items.map((item) => ({
          question: item.question,
          answer: typeof item.answer === 'string' ? item.answer : inlineToText(item.answer),
        })),
      );
    }
  });

  if (questions.length === 0) {
    return undefined;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/promotion/column/${column.slug}#faqpage`,
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

// 사업 소개 쪽을 Service 노드로 만든다
function buildServiceJsonLd(pathname: string) {
  const path = pathname.replace(/\/+$/, '');

  if (!SERVICE_PATHS.includes(path)) {
    return undefined;
  }

  const { title, description } = PAGE_SEO[path];
  const name = title.split(' | ')[0];
  const url = `${SITE_URL}${path}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType: name,
    description,
    url,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'Country', name: '대한민국' },
  };
}

const COLLECTION_PATHS = [
  '/portfolio/ppa',
  '/portfolio/rps',
  '/portfolio/residential',
  '/portfolio/electrical-work',
];

// 시공사례 목록 쪽을 CollectionPage 노드로 만든다
function buildCollectionPageJsonLd(pathname: string) {
  const path = pathname.replace(/\/+$/, '');

  if (!COLLECTION_PATHS.includes(path)) {
    return undefined;
  }

  const { title, description } = PAGE_SEO[path];
  const url = `${SITE_URL}${path}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collectionpage`,
    name: title.split(' | ')[0],
    description,
    url,
    inLanguage: 'ko-KR',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

// 홈 > 상위 메뉴 > 현재 쪽(> 글 제목) 경로를 BreadcrumbList 로 만든다. 메뉴에 없는 쪽은 만들지 않는다
function buildBreadcrumbJsonLd(pathname: string) {
  const path = pathname.replace(/\/+$/, '');
  const parent = HEADER_MENU.find((menu) => path === menu.path || path.startsWith(`${menu.path}/`));

  if (!parent) {
    return undefined;
  }

  const child = parent.childMenu.find((item) => path === item.path || path.startsWith(`${item.path}/`));

  if (!child) {
    return undefined;
  }

  const trail = [
    { name: '홈', url: `${SITE_URL}/` },
    { name: parent.name, url: `${SITE_URL}${parent.path}` },
    { name: child.name, url: `${SITE_URL}${child.path}` },
  ];

  if (path !== child.path) {
    const slug = path.slice(child.path.length + 1);
    const title = findColumn(slug)?.title ?? findNews(slug)?.title;

    // 제목을 모르는 하위 쪽(공지사항 상세 등)은 목록 쪽까지만 적는다
    if (title && !slug.includes('/')) {
      trail.push({ name: title, url: `${SITE_URL}${path}` });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${path}#breadcrumb`,
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// 공지사항 상세는 DB에서 불러온 글로 Article 노드를 만든다
export function buildNoticeArticleJsonLd(notice: {
  id: number | string;
  title: string;
  content_text?: string | null;
  created_at: Date | string;
  updated_at?: Date | string | null;
}) {
  const url = `${SITE_URL}/support/notice/${notice.id}`;
  const datePublished = new Date(notice.created_at).toISOString();

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: notice.title,
    description: buildNoticeSeo(notice.title, notice.content_text ?? '').description,
    datePublished,
    dateModified: notice.updated_at ? new Date(notice.updated_at).toISOString() : datePublished,
    url,
    mainEntityOfPage: url,
    image: OG_IMAGE_URL,
    inLanguage: 'ko-KR',
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function resolveJsonLd(pathname: string) {
  const nodes: object[] = [buildOrganizationJsonLd()];

  if (pathname === '/') {
    nodes.push(buildWebSiteJsonLd());
  }

  // 오시는 길 쪽은 서울 지사를 안내하므로 본사 주소로 된 LocalBusiness 를 따로 넣지 않는다.
  // 본사 주소는 모든 쪽의 Organization 에만 둔다(지사는 구조화 데이터에 넣지 않음).

  if (pathname === '/support/faq') {
    nodes.push(buildFaqJsonLd());
  }

  const columnArticle = buildColumnArticleJsonLd(pathname);

  if (columnArticle) {
    nodes.push(columnArticle);
  }

  const columnFaq = buildColumnFaqJsonLd(pathname);

  if (columnFaq) {
    nodes.push(columnFaq);
  }

  const service = buildServiceJsonLd(pathname);

  if (service) {
    nodes.push(service);
  }

  const collectionPage = buildCollectionPageJsonLd(pathname);

  if (collectionPage) {
    nodes.push(collectionPage);
  }

  const newsArticle = buildNewsArticleJsonLd(pathname);

  if (newsArticle) {
    nodes.push(newsArticle);
  }

  const breadcrumb = buildBreadcrumbJsonLd(pathname);

  if (breadcrumb) {
    nodes.push(breadcrumb);
  }

  return nodes;
}
