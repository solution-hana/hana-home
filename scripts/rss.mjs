import fs from 'node:fs';
import path from 'node:path';

import { transform } from 'esbuild';

import { CONTENT_ROUTES } from './routes.mjs';

/**
 * 태양광 정보(칼럼)·뉴스 글의 RSS 피드(dist/rss.xml)를 만든다. 빌드 마지막에 실행한다.
 * - 글 목록은 src/shared/config/columns.ts · news.ts 를 그대로 읽는다(타입만 걷어 내고 불러온다).
 * - CONTENT_ROUTES 에 있는 글만 싣는다(공개 경로와 피드가 어긋나지 않게).
 * - 네이버 서치어드바이저 'RSS 제출'과 검색엔진 수집용. 최근 글 50개까지.
 */
const HOSTNAME = 'https://www.solutionhana.co.kr';
const SITE_NAME = '하나솔루션';
const MAX_ITEMS = 50;

async function loadExport(file, name) {
  const source = fs.readFileSync(new URL(file, import.meta.url), 'utf8');
  const { code } = await transform(source, { loader: 'ts', format: 'esm' });
  const mod = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

  if (!Array.isArray(mod[name])) {
    throw new Error(`rss: ${file} 에서 ${name} 배열을 찾지 못했습니다`);
  }

  return mod[name];
}

function escapeXml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// 게시일(YYYY-MM-DD)을 한국 시각 오전 9시로 본다
function toRfc822(date) {
  const parsed = new Date(`${date}T09:00:00+09:00`);

  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`rss: 게시일 형식이 잘못됐습니다: ${date}`);
  }

  return parsed.toUTCString();
}

export async function buildRss() {
  const sections = [
    ['/promotion/column', '../src/shared/config/columns.ts', 'COLUMNS', '태양광 정보'],
    ['/promotion/news', '../src/shared/config/news.ts', 'NEWS', '태양광 뉴스'],
  ];
  const routes = new Set(CONTENT_ROUTES);
  const items = [];

  for (const [base, file, name, category] of sections) {
    for (const post of await loadExport(file, name)) {
      const route = `${base}/${post.slug}`;

      if (!routes.has(route) || !post.title || !post.publishedAt) {
        continue;
      }

      items.push({
        title: post.title,
        link: `${HOSTNAME}${route}`,
        description: post.description ?? '',
        publishedAt: post.publishedAt,
        category,
      });
    }
  }

  if (items.length === 0) {
    throw new Error('rss: 실을 글이 없습니다');
  }

  items.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0));
  const latest = items.slice(0, MAX_ITEMS);

  const body = latest
    .map((item) =>
      [
        '    <item>',
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${escapeXml(item.link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(item.link)}</guid>`,
        `      <category>${escapeXml(item.category)}</category>`,
        `      <pubDate>${toRfc822(item.publishedAt)}</pubDate>`,
        `      <description>${escapeXml(item.description)}</description>`,
        '    </item>',
      ].join('\n'),
    )
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(`${SITE_NAME} 태양광 정보·뉴스`)}</title>`,
    `    <link>${HOSTNAME}/</link>`,
    `    <description>${escapeXml('(주)하나솔루션이 정리한 태양광 정보와 뉴스')}</description>`,
    '    <language>ko</language>',
    `    <lastBuildDate>${toRfc822(latest[0].publishedAt)}</lastBuildDate>`,
    `    <atom:link href="${HOSTNAME}/rss.xml" rel="self" type="application/rss+xml" />`,
    body,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

// 직접 실행했을 때만 파일을 쓴다: node scripts/rss.mjs [출력 폴더=dist]
if (import.meta.url === `file://${process.argv[1]}`) {
  const outDir = path.resolve(process.argv[2] ?? 'dist');

  if (!fs.existsSync(outDir)) {
    throw new Error(`rss: 출력 폴더가 없습니다: ${outDir}`);
  }

  const xml = await buildRss();
  fs.writeFileSync(path.join(outDir, 'rss.xml'), xml);
  console.log(`rss: ${path.join(outDir, 'rss.xml')} (${(xml.match(/<item>/g) ?? []).length}개)`);
}
