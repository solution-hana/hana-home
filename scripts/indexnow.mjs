import fs from 'node:fs';
import path from 'node:path';

/**
 * 새로 생기거나 고친 쪽의 주소를 IndexNow로 검색엔진(빙·네이버 등)에 알린다. 빌드 마지막에 실행한다.
 * - 운영 배포(VERCEL_ENV=production)일 때만 보낸다. 미리보기·로컬 빌드에서는 아무것도 보내지 않는다.
 * - 지금 운영 중인 sitemap.xml 과 이번에 만든 dist/sitemap.xml 을 견주어, 새 주소와 수정일(lastmod)이 바뀐 주소만 보낸다.
 * - 보내는 것은 공개 주소 목록과 사이트에 공개된 확인 파일 이름뿐이다. 로그인·결제 없음.
 * - 실패해도 빌드는 멈추지 않는다(경고만 남긴다).
 * 형식: https://www.indexnow.org/documentation (POST JSON host·key·keyLocation·urlList, 한 번에 1만 개까지)
 */
const HOSTNAME = 'https://www.solutionhana.co.kr';
const KEY = 'fcc57b44a4a18289d7d9768306472d13'; // public/<KEY>.txt 로 공개된 확인 파일
const ENDPOINTS = ['https://api.indexnow.org/indexnow', 'https://searchadvisor.naver.com/indexnow'];
const MAX_URLS = 200; // 한 번 배포에 이보다 많이 바뀌면 사이트맵 전체가 흔들린 것으로 보고 보내지 않는다
const TIMEOUT_MS = 10000;

/** sitemap.xml 글자에서 { 주소: 수정일 } 을 뽑는다 */
export function parseSitemap(xml) {
  const map = new Map();

  for (const block of xml.match(/<url>[\s\S]*?<\/url>/g) ?? []) {
    const loc = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1];
    const lastmod = block.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? '';

    if (loc) {
      map.set(loc, lastmod.slice(0, 10));
    }
  }

  return map;
}

/** 운영 중인 것과 견주어 새 주소·수정일이 바뀐 주소만 고른다 */
export function changedUrls(liveXml, nextXml) {
  const live = parseSitemap(liveXml);
  const next = parseSitemap(nextXml);

  return [...next].filter(([loc, lastmod]) => !live.has(loc) || live.get(loc) !== lastmod).map(([loc]) => loc);
}

async function fetchWithTimeout(url, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function submitIndexNow() {
  if (process.env.VERCEL_ENV !== 'production') {
    console.log('indexnow: 운영 배포가 아니어서 보내지 않습니다');
    return;
  }

  const nextXml = fs.readFileSync(path.resolve('dist/sitemap.xml'), 'utf8');
  const liveResponse = await fetchWithTimeout(`${HOSTNAME}/sitemap.xml`);

  if (!liveResponse.ok) {
    console.warn(`indexnow: 운영 sitemap 을 받지 못해 보내지 않습니다 (${liveResponse.status})`);
    return;
  }

  const urlList = changedUrls(await liveResponse.text(), nextXml).filter((url) => url.startsWith(`${HOSTNAME}/`));

  if (urlList.length === 0) {
    console.log('indexnow: 바뀐 주소가 없습니다');
    return;
  }

  if (urlList.length > MAX_URLS) {
    console.warn(`indexnow: 바뀐 주소가 ${urlList.length}개로 너무 많아 보내지 않습니다`);
    return;
  }

  const body = JSON.stringify({
    host: new URL(HOSTNAME).host,
    key: KEY,
    keyLocation: `${HOSTNAME}/${KEY}.txt`,
    urlList,
  });

  for (const endpoint of ENDPOINTS) {
    try {
      const response = await fetchWithTimeout(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body,
      });

      console.log(`indexnow: ${new URL(endpoint).host} 에 ${urlList.length}개 보냄 → ${response.status}`);
    } catch (error) {
      console.warn(`indexnow: ${new URL(endpoint).host} 전송 실패 (${error.message})`);
    }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  submitIndexNow().catch((error) => {
    console.warn(`indexnow: 건너뜀 (${error.message})`);
  });
}
