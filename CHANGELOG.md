# Changelog

이 프로젝트의 모든 주목할 만한 변경 사항은 이 파일에 문서화됩니다.

형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.1.0/)를 따르며,
이 프로젝트는 [Semantic Versioning](https://semver.org/lang/ko/)을 준수합니다.

## [Unreleased]

## [1.6.35] - 2026-12-21

### Fixed

- 뉴스 '재생에너지 금융지원 이월 신청': 재생에너지센터 공지가 12/21 13:00 기준 '접수 재개 일정 미정'으로 바뀌어 제목·요약·리드·공지 인용·출처 안내를 원문대로 정정

## [1.6.34] - 2026-12-21

### Added

- 뉴스: 2026년 재생에너지 금융지원 이월 신청 안내(재생에너지센터 공지 기준) (#126)
- 칼럼: 2026년 제2차 태양광 경쟁입찰 설명회 질의답변 정리 (#126)

## [1.6.33] - 2026-12-19

### Added

- 푸터: 전체 메뉴 링크(사업·시공사례 등) 추가, llms.txt 수치에 출처 표기 (#106)
- 헤더: 메뉴·로고를 실제 링크(a href)로 변경 (#119)
- 시공사례: 전기공사 사진 56장 alt·크기 속성, alt 없던 이미지 5곳 보완 (#120)
- 칼럼: 게시 주체·최종 수정일 표시, Article dateModified (#121)
- 구조화 데이터: BreadcrumbList 추가, /assets 1년 캐시 (#122)

### Fixed

- 팝업: 우리 주소 링크 정리 (#106)
- 오시는 길: 본사 주소 LocalBusiness 구조화 데이터 제거 (#107)

## [1.6.32] - 2026-12-18

### Added

- 뉴스: 기후에너지환경부 장관 순창 햇빛소득마을 현장 간담회 예정(12월 17일 발표) (#115)
- 칼럼: 햇빛소득마을 전력계통 우선 접속이란? (#115)

## [1.6.31] - 2026-12-16

### Added

- 뉴스: 케이-인버터 합작법인 주주 간 계약 체결식(12월 16일 발표) (#110)
- 칼럼: 태양광 인버터란? 하는 일과 보안이 중요해진 이유 (#110)

## [1.6.30] - 2026-12-15

### Added

- 회사소개: 사업 요약 문단 추가, Organization JSON-LD에 서비스 지역·목록 보강 (#101)

### Fixed

- 전환 추적: 전화·카카오톡 전환을 광고보고서에 나오는 유형 코드(사용자 정의)로 전송 (#108)

## [1.6.29] - 2026-12-14

### Added

- 태양광 뉴스: 전기설비 기술기준 71건 심의(영농형 태양광 시설기준, 모듈·인버터·접속함 KS 적합 또는 동등 이상 제품)
- 태양광 정보: 계통햇빛소득마을이란? 송전망 주변 마을 태양광, 일반 햇빛소득마을과 다른 점

## [1.6.28] - 2026-12-11

### Changed

- sitemap priority·changefreq를 경로별로 지정(메인 1.0·글 목록 0.8·일반 0.7·글 상세 0.6, 메인·목록 weekly 그 외 monthly)

## [1.6.27] - 2026-12-11

### Added
- 태양광 뉴스: RPS 진입기한 안내(재생에너지센터 공지 2026.12.9., 자가용 발전설비 2026.12.31. 설비확인 신청 등)
- 태양광 정보 칼럼: 발전정보인증서(REGO)란? (2027 보급 제도 설명회 자료집 고시(안) 초안 기준)

## [1.6.26] - 2026-12-09

### Added
- 휴대폰 화면 하단 고정 상담 버튼 줄(전화 1577-1497 · 카톡 상담 · 문의 남기기): 전화·카톡 누름 집계와 광고 전환 신호는 기존 버튼과 동일, 문의 화면과 PC 화면에서는 표시하지 않음

### Changed
- 전화 연결 화면(/call): 주소에 `t=test`를 붙여 시험으로 누른 건은 집계 표시를 `call_link_test`로 따로 보냄

## [1.6.25] - 2026-12-09

### Added
- 뉴스: 2026년 제2차 태양광 고정가격계약 경쟁입찰 공고(2027.1.15. 18시 마감, 준공연도별 상한가격)
- 칼럼: 고정가격계약 경쟁입찰 고정가격 계산식과 탄소검증 모듈 우대가격

## [1.6.24] - 2026-12-08

### Added
- 전화 연결 화면(/call): 블로그 글의 상담 전화 줄을 누르면 휴대폰에서 전화 화면이 바로 뜨고, 전화 누름 건수를 집계(검색 제외)

## [1.6.23] - 2026-12-07

### Changed

- 태양광 정보: REC·SMP·상계거래 글의 제목·검색 설명에 실제 검색어(REC 뜻, SMP 뜻·약자, 한전 상계거래) 반영(본문 변경 없음)

## [1.6.22] - 2026-12-07

### Added

- 태양광 정보: 태양광 출력제어란? 왜 하고, 언제 미리 알려 주나(기후에너지환경부 발표 정리)
- 태양광 정보: 송전망 주변 마을 태양광 지원 — 국가기간전력망법 하위법령 개정안 입법예고 정리

## [1.6.21] - 2026-12-07

### Added

- 시공사례 4쪽·오시는 길·사회공헌 아래에 소개 글 추가, 시공사례 목록에 CollectionPage 구조화 데이터 추가

## [1.6.20] - 2026-12-04

### Added

- 태양광 정보·뉴스 RSS 피드(/rss.xml): 빌드 때 글 목록에서 자동 생성, 첫 화면에 RSS 자동 발견 link 추가

## [1.6.19] - 2026-12-04

### Added

- 회사 네이버 계정의 서치어드바이저 소유확인 태그(사이트맵 제출·수집 요청용)

## [1.6.18] - 2026-12-04

### Changed

- 첫 화면 제목·사이트 이름(og:site_name)을 '하나솔루션'으로 시작하게 변경(정식 표기 (주)하나솔루션은 제목에 유지)
- Organization 구조화 데이터의 대표 이름을 '하나솔루션'으로, 다른 표기('(주)하나솔루션'·'하나솔루션 태양광')를 alternateName 으로 정리

### Added

- 첫 화면에 WebSite 구조화 데이터 추가(검색 결과의 사이트 이름 기준)

## [1.6.17] - 2026-12-04

### Added

- 태양광 뉴스: 2027년 기후에너지환경부 예산·기금 확정(재생에너지 금융지원 1조 1,108억 원)
- 태양광 정보: 태양광 이격거리, 2026년 9월 18일부터 달라진 기준(재생에너지법 제27조의3·시행령)

## [1.6.16] - 2026-12-03

### Added

- 태양광 뉴스: 2026년 재생에너지 금융지원 12월 11일 18시 접수 마감, 추천취소 제외 신청(12월 1~4일) 안내

## [1.6.15] - 2026-12-02

### Added

- 문의 건수 집계: 폼 접수·전화 버튼·카톡 버튼 누름을 건수와 유입경로 분류만 집계 주소로 전송(이름·연락처·주소·문의 내용은 보내지 않음)
- 카카오톡 버튼 누름에 네이버 검색광고 전환(문의/상담) 신호 추가

## [1.6.14] - 2026-12-02

### Added

- 태양광 뉴스: 햇빛소득마을 주민 간담회(1·2차 528개 마을 선정, 3차 12월 말 발표 예정)
- 태양광 정보: 지붕 태양광 공사 전 안전 체크 — 고용노동부·안전보건공단 수칙 8가지와 안전시설 비용 지원

## [1.6.13] - 2026-12-01

### Added

- 블로그 위젯용 배너 이미지(`/banner/blog-widget-170x300.png`) 추가

## [1.6.12] - 2026-12-01

### Fixed

- 공장 지붕 칼럼 2편: 상계거래 잉여전력을 '판매'가 아닌 '차감·별도 정산'으로 바로잡음

## [1.6.11] - 2026-11-30

### Added

- 검색·AI 노출(GEO): 쪽별 h1 지정, 법인명(주식회사 하나솔루션) 표기, `/llms.txt`, 칼럼 FAQPage·사업 Service·공지 Article 구조화 데이터

## [1.6.10] - 2026-11-30

### Fixed

- 네이버 전환추적: 자동화 브라우저(검수 포함)에서도 방문·전환 스크립트가 동작하도록 수정. 빌드 중 프리렌더(127.0.0.1)와 로컬 화면에서만 끈다

## [1.6.9] - 2026-11-30

### Added

- 검색엔진 새 글 알림(IndexNow) 확인 파일

## [1.6.8] - 2026-11-30

### Added

- 태양광 뉴스: 2027년 1월 1일부터 20kW 이상 모니터링·제어 장비 구축 의무 확대
- 태양광 정보: 태양광 고정가격계약 경쟁입찰 — 2026년 제1차 상한가격과 탄소검증모듈 우대가격

## [1.6.7] - 2026-11-27

### Added

- 태양광 뉴스: 2027년부터 재생에너지 보급 제도 개편 시작(11/27 설명회, 고시 초안 공개)
- 태양광 정보: RPS 제도 전환 시 기존 사업자와 신규 설비 차이

## [1.6.6] - 2026-11-26

### Fixed
- 견적문의 페이지 설명 문구 정리 (#45)

## [1.6.5] - 2026-11-26

### Added
- 견적문의 접수 성공 시 네이버 검색광고 전환(신청완료) 전송 (#43)

## [1.6.4] - 2026-11-26

### Fixed
- 메인 검색 설명 문구를 주력 사업(공장·축사 지붕, 토지 발전소) 기준으로 (#41)

## [1.6.3] - 2026-11-26

### Fixed
- 검색 결과 로고 노출: 정사각형 파비콘(favicon.ico·192·512 PNG·apple-touch-icon) 추가, Organization 스키마 logo PNG로 (#39)
- 메타 설명 지역 표기 정리, 전국 대상 문구로 (#39)

## [1.6.2] - 2026-11-25

### Added

- 태양광 뉴스 2편 — 2026년도 커뮤니티솔라 사업 공고, 재생에너지 금융지원 4분기 대출금리·올해 변경 기준 (#37)
- 태양광 정보 3편 — 유연접속이란, 계통 접속권 경쟁입찰 전환, 금융지원 공장/건축물 태양광 구분 (#37)
- 태양광 정보 글에 공식 원문 출처 표시와 구조화데이터(isBasedOn·citation) (#37)

## [1.6.1] - 2026-11-25

### Fixed

- 메인 팝업의 '이동하기' 버튼을 이미지 위에서 하단 바 왼쪽으로 옮겨, 이미지 아래쪽 전화번호를 가리지 않게 함 (#35)

### Added

- 태양광 뉴스 기사 — 고용노동부 지붕·태양광 공사 추락주의보 (#34)

### Changed

- 개발 의존성 minor·patch 업데이트 2건 (#33)

## [1.6.0] - 2026-11-23

### Added

- 홍보센터 '태양광 뉴스' 코너 (`/promotion/news`) — 기사 목록(`NewsList`)·상세(`NewsDetail`)와 첫 기사 2편. 기사 데이터는 `src/shared/config/news.ts`, 본문 블록 형식은 `src/types/news.ts` 에 두고 코드로 관리한다
  - 호남권 계통관리변전소 지정 해제 발표 (정책)
  - (주)하나솔루션 ISO 9001:2015 품질경영시스템 인증 (인증)
- 뉴스 기사별 `NewsArticle` 구조화 데이터 (`src/shared/config/seo.ts`) — 근거가 된 공식 원문을 `isBasedOn`·`citation` 으로 함께 내보내 생성형 AI 가 사실 출처를 확인할 수 있게 했다. 경로별 title·description, 프리렌더·사이트맵 경로도 포함
- '태양광 뉴스' 메뉴 — 헤더 홍보센터 하위, 홍보센터 서브 내비게이션, 푸터 소셜 묶음
- 네이버 검색광고 전환 추적 (`src/shared/utils/naverAd.ts`) — 공통 스크립트는 `PageLayout` 에서 주소가 바뀔 때마다 페이지 열람을 보내고, 전환 스크립트는 전화번호를 누를 때(`call`) 호출한다. `NAVER_AD_SITE_ID` 가 비어 있으면 스크립트를 불러오지 않으며, 프리렌더(`navigator.webdriver`)와 관리자 화면(`/hana/back`)에서는 실행하지 않는다
- 전화번호 걸기 링크 (`COMPANY_PHONE_HREF`) — 푸터 회사 정보·고객센터, 플로팅 견적문의 상자. 전환 추적 지점과 같은 곳이다
- 문의 동의 창(`SimplePrivacyModal`)에 '광고 성과 측정을 위한 방문 기록 수집 안내' — 전송 대상(쿠키·방문 일시·페이지 주소·브라우저 정보), 문의 입력값은 보내지 않는다는 사실, 쿠키 거부 방법을 적었다
- 사이트맵 경로별 `lastmod` (`buildLastmod` · `scripts/routes.mjs`) — 글 상세는 그 글의 게시일, 글 목록은 가장 최근 글의 게시일, 공지사항 상세는 DB 작성일, 그 외는 `STATIC_LASTMOD`

### Changed

- `vercel.json` 의 CSP Report-Only `script-src` 에 `https://wcs.naver.net` 추가 — 네이버 전환 추적 스크립트 출처
- 의존성 minor·patch 업데이트 16건 — `@tiptap/*` 3.34.0, `@supabase/supabase-js` 2.119.2, `@tanstack/react-query` 5.108.1, `react-router-dom` 7.18.6, `recharts` 3.11.0, `@typescript-eslint/*`·`typescript-eslint` 8.73.0, `eslint-plugin-react-refresh` 0.5.8, `puppeteer` 25.18.1, `vite-plugin-sitemap` 0.11.0
- Dependabot 설정 (`.github/dependabot.yml`) — 동시 PR 수를 3 → 1 로 줄이고, 호환성이 맞물리는 패키지의 major 업데이트는 PR 을 올리지 않게 했다. 빌드 툴체인(`vite`·`vite-plugin-*`·`@vitejs/plugin-react`), 타입·린트(`typescript`·`eslint`·`@eslint/js`·`eslint-plugin-*`·`typescript-eslint`·`@typescript-eslint/*`), React 코어(`react`·`react-dom`·`@types/react`·`@types/react-dom`), 프리렌더(`puppeteer`·`@sparticuz/chromium`)가 대상이다. major 로만 고쳐지는 보안 건도 함께 걸러지므로 Dependabot alerts 는 따로 확인한다

### Fixed

- 사이트맵에서 구글 소유확인 파일 경로(`/googlec6f6252f97816075`)를 제외 (`SITEMAP_EXCLUDE`) — 확장자 없는 404 주소가 색인 대상으로 들어가 있었다
- 사이트맵의 `lastmod` 가 모든 주소에 빌드 시각으로 똑같이 찍히던 문제

## [1.5.4] - 2026-11-19

### Added

- 고객센터 상자에 '카카오톡 채널 추가' 버튼 (`FooterSupport`) — 채널 친구 추가 주소로 새 창 이동
- `COMPANY_KAKAO_ADD_FRIEND_URL` (`src/shared/config/constants.ts`) — 기존 `COMPANY_KAKAO_CHANNEL_URL` 뒤에 `/friend` 를 붙여 파생

### Changed

- 의존성 minor·patch 업데이트 11건 — `@tiptap/*` 3.33.1, `axios` 1.21.1, `@typescript-eslint/*`·`typescript-eslint` 8.72.2, `puppeteer` 25.17.0

### Fixed

- 고객센터 상자의 '카카오톡 채널 추가'·'채널톡' 버튼 크기 통일 — 높이가 서로 달랐고(`size` sm/xs) 글자 수 차이로 너비도 어긋나 있었다. 둘 다 `size` sm·`width` full 로 맞추고 아이콘·글자 크기도 같게 했다. 칼럼 상세의 고객센터 상자 `maxW` 480px 는 버튼이 폭을 채우도록 제거
- 태양광 정보 글의 '짧은 답' 상자 둥근 모서리 제거

## [1.5.3] - 2026-11-16

### Added

- 구글 서치 콘솔 소유확인 파일 (`public/googlec6f6252f97816075.html`) — 확인 상태 유지를 위해 삭제하지 않는다

## [1.5.2] - 2026-11-13

### Added

- 공지사항(`/support/notice`) 상단에 '태양광 정보' 안내 줄 — 홍보센터의 태양광 정보 글 목록(`/promotion/column`)으로 이동

### Fixed

- 태양광 정보 2번·7번 글의 부처명을 '기후에너지환경부(구 환경부)'로 수정 (2025-10-01 정부조직 개편 반영)

## [1.5.1] - 2026-11-12

### Changed

- 의존성 minor·patch 업데이트 14건 — `@chakra-ui/react` 3.38.0, `@supabase/supabase-js` 2.119.0, `@tanstack/react-query` 5.107.1, `@tiptap/*` 3.33.0, `recharts` 3.10.1, `typescript-eslint` 8.72.1, `eslint-plugin-react-refresh` 0.5.7
- `slick-carousel` 2.0.0 — 메이저 업데이트지만 영향 범위가 좁다. 이 프로젝트는 CSS 두 개(`slick.css`·`slick-theme.css`)만 가져다 쓰고 `react-slick` 은 이 패키지에 의존하지 않는다. 실질 변경은 `.slick-slider` 의 `user-select` 가 `none` → `text` 로 바뀐 것뿐이며, 보완 규칙 `.slick-list.draggable` 은 react-slick 이 해당 클래스를 붙이지 않아 적용되지 않는다. 시공사례 캐러셀은 자동 재생 전용(`arrows`·`dots` 미사용)이라 조작에 영향 없음
- `eslint-plugin-react-hooks` 7.1.1 — `recommended` 가 React Compiler 규칙 14개를 추가로 켜면서 기존 코드에서 error 16건이 발생해 린트가 실패했음(`set-state-in-effect` 13건, `refs` 2건, `purity` 1건). `rules-of-hooks`·`exhaustive-deps` 는 v5 와 같은 수준으로 유지하고 신규 규칙은 warn 으로 내려 단계적으로 수정하도록 `eslint.config.js` 에 명시

## [1.5.0] - 2026-11-11

### Added

- 홍보센터 '태양광 정보' 페이지 (`/promotion/column`) — 질문형 글 19편을 코드 페이지로 추가. 글별 주소·Article 구조화 데이터·프리렌더·사이트맵 경로 포함
- 보안 헤더 (`vercel.json`) — HSTS, nosniff, 프레임 차단, Referrer-Policy, Permissions-Policy. 스크립트·연결 출처를 제한하는 전체 CSP 는 Report-Only 로 추가
- 외부 주소 검사 (`src/shared/utils/url.ts`), 게시글 본문 거르개 (`sanitizeContent`), JSON-LD 이스케이프 (`serializeJsonLd`)
- Dependabot 설정 (`.github/dependabot.yml`)
- 스레드·인스타그램 링크와 소셜 채널 주소
- README 작업 원칙(브랜치 · PR 흐름)

### Fixed

- SMP·REC 시세가 0 으로 보이는 경우 보완 — 가중치·거래량 값이 비어 있을 때의 계산, REC 조회 범위, 조회 실패 시 마지막 정상값 표시

### Security

- 팝업·포트폴리오 링크와 이미지 주소, 게시글 본문의 주소·색상 값을 그리기 전에 검증
- 이미지 올리기 형식 제한(jpg·png·webp·gif·avif), 새 창 링크에 `noopener,noreferrer`
- 브라우저 콘솔에 값을 찍던 디버그 로그 제거

## [1.4.0] - 2026-11-05

### Added

- 빌드 후 프리렌더 파이프라인 (`scripts/prerender.mjs`) — Puppeteer로 전 경로를 실제 렌더링해 정적 HTML로 저장. 시공사례·공지사항처럼 Supabase에서 데이터를 받아오는 페이지도 내용이 채워진 상태로 생성되므로, JS를 실행하지 않는 검색·AI 크롤러가 본문을 읽을 수 있음
- 프리렌더와 사이트맵이 공유하는 경로 모듈 (`scripts/routes.mjs`) — 공지사항 상세 경로는 빌드 시점에 DB에서 조회해 둘이 어긋나지 않도록 구성
- 경로별 SEO 설정 (`src/shared/config/seo.ts`)과 적용 훅 (`src/shared/hooks/useSeo.ts`) — 페이지마다 title·description·canonical·OG 태그를 분리
- 구조화 데이터(JSON-LD) — 전 페이지 `Organization`, 오시는 길 `LocalBusiness`, 자주묻는질문 `FAQPage`. 회사 정보는 `constants.ts`의 기존 상수를 그대로 사용
- OG 공유 이미지 (`public/og-image.jpg`)와 생성 스크립트 (`scripts/generate-og-image.mjs`)
- 404 페이지 정적 생성 (`404.html`)

### Changed

- 사이트맵 수록 URL 6개 → 24개 (전 콘텐츠 경로 + 공지사항 상세)
- robots.txt 정책을 `vite.config.ts`에서 관리 — 관리자·공지 편집기·준비중 경로 `Disallow` 추가, 네이버(Yeti) 크롤러 정책 명시
- `vercel.json` — 부모 경로(`/about`, `/business` 등)를 301 리다이렉트로 전환하고, 전체 경로 rewrite를 관리자·공지 상세로만 한정
- 공지사항 상세 메타데이터를 DB의 제목·본문으로 구성해 글마다 구분되도록 변경
- 빌드·배포 Node 버전을 22 LTS로 고정 (`engines.node`, `.nvmrc`)
- 견적 문의 메일 발송 요청에서 수신자 주소 필드 제거 — Edge Function이 `subject`·`html`만 받고 수신자를 서버에서 고정 처리하도록 변경된 데 맞춤
- ESLint 9 플랫 설정(`eslint.config.js`)으로 전환 — ESLint 9가 `.eslintrc.*`를 읽지 않아 린트가 설정 파일을 찾지 못하고 실패하던 상태를 복구. `typescript-eslint`·`@eslint/js`·`globals`를 명시적 devDependency로 추가하고, lint 스크립트에서 불필요해진 `--ext` 제거
- 타입체크 룰셋(`recommendedTypeChecked`)은 보류하고 `no-explicit-any`를 warn으로 강등 — 설정 오류로 한 번도 실제 적용된 적이 없어 위반 183건(41개 파일)이 누적되어 있어, 린트 게이트를 먼저 통과시킨 뒤 단계적으로 도입
- `sendInquiry`를 `useSendInquiry`로 이름 변경 — `useMutation`을 호출하는 커스텀 훅이므로 훅 네이밍 규칙 적용

### Removed

- 태양광 모듈 청소 페이지에 주석으로 남아 있던 외부 업체 연락처·명함 이미지 — 요구사항에 따라 비노출 처리된 뒤 소스에만 보존되어 있던 정보를 완전히 제거

### Security

- 의존성 보안 취약점 16건(high 15, moderate 1) 해소 — axios, vite, svgo, `@tiptap/core`, brace-expansion 등. `sharp`는 libvips·libheif·librsvg 취약점 해소를 위해 0.35.5로 상향
- 견적 문의 메일 템플릿의 HTML 이스케이프 누락 해소 — 고객이 입력한 이름·연락처·주소·문의 내용이 이스케이프 없이 보간되어 임의 마크업 삽입(HTML 인젝션)이 가능했고, `<`·`&`가 포함된 일반적인 입력에도 메일 레이아웃이 깨졌음

### Fixed

- 모든 하위 페이지의 canonical이 홈(`/`)을 가리켜 색인에서 중복 페이지로 취급되던 문제
- `og:image`에 해당하는 실제 파일이 없어 공유·미리보기 이미지가 HTML로 응답되던 문제
- 존재하지 않는 URL이 404 대신 200을 반환하던 soft 404 문제
- 에디터 툴바·링크 메뉴가 훅 호출보다 앞에서 조기 반환해, `editor`가 준비되는 시점에 훅 개수가 바뀌며 렌더가 깨질 수 있던 문제

## [1.3.0] - 2026-08-27

### Added

- 공통 페이지 레이아웃 컴포넌트 (`PageLayout`) — 헤더, 푸터, 서브히어로, 플로팅 버튼을 한곳에서 구성
- 회사소개 페이지 인증·증명 섹션 (`IntroCert`) — 중소벤처기업 확인서, 품질경영시스템 인증서, 생산물배상책임보험 가입증명서를 그리드로 표시. 이미지는 프로젝트 내부 에셋(`src/assets/images/cert/`)을 사용

### Changed

- `PageLayout`을 메인, 회사소개, 사업소개, 시공사례, 홍보, 고객센터 페이지에 적용. 페이지마다 헤더·푸터·서브히어로를 반복하던 구조를 제거하고, 본문이 짧아도 푸터가 화면 하단에 유지되도록 개선. 라우트 변경 시 스크롤 초기화도 레이아웃에서 일괄 처리
- 팝업창 컴포넌트 스타일 수정 — 모서리 라운드, 그림자·테두리, 하단 버튼 정렬 및 순서
- 회사소개 페이지 전반 UI 수정 — 인증 섹션 추가에 맞춰 인사말, 비전, 핵심가치 등 섹션 스타일 정리

### Fixed

- 서브히어로 섹션 높이 기본값 수정

## [1.2.0] - 2026-08-04

### Added

- 관리자 시공사례 관리 대시보드 및 라우트 연결
- 시공사례 공통 컴포넌트

### Changed

- 시공사례 페이지 리팩토링 및 메인 페이지 조회 로직 개선
- 시공사례 타입 정의 정리 및 하드코딩 데이터 제거

### Fixed

- 팝업 관리 대시보드 스타일 수정

### Removed

- 미사용 리소스

## [1.1.0] - 2026-07-27

### Added

- 관리자 대시보드, 사이드바, 인증(세션 토큰 검증) 및 관리자 라우트
- 팝업 표시/숨기기(로컬 스토리지) 및 관리자 팝업 CRUD·미리보기
- 헤더 로그아웃·설정 아이콘
- 이미지 업로드 경로 설정 (`useBucket` 통합)

### Changed

- 회사 주소 상수 수정 (부안읍 → 행안면)
- Chakra UI 등 의존성 패키지 업데이트

### Fixed

- 이미지 업로드 경로 인자 필수화

## [1.0.0] - 2026-04-10

### Added

- 하나솔루션 홈페이지 초기 공개 릴리스 (Vite + React + TypeScript + Supabase)
- 메인·회사소개·사업소개(RE100, RPS, PPA, 가정용·주차장 태양광, 리파워링, 청소모듈 등)·시공사례·고객센터
- SMP/REC 시세 인사이트, 예상 수익계산기, 견적문의(메일 전송·봇 방지)
- 공지사항·게시판 및 Tiptap 기반 에디터(이미지 업로드 포함)
- 로그인, 네이버 지도, SEO(메타·사이트맵)·이미지 최적화, README

### Fixed

- 링크·버튼 스타일, 견적문의 노출 조건, SEO 및 요청사항 반영

[unreleased]: https://github.com/jae-yon/hana-home/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/jae-yon/hana-home/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/jae-yon/hana-home/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/jae-yon/hana-home/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/jae-yon/hana-home/releases/tag/v1.0.0
