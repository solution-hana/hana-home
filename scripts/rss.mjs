import fs from 'node:fs';
import path from 'node:path';

import { transform } from 'esbuild';

import { CONTENT_ROUTES } from './routes.mjs';

/**
 * 태양광 정보(칼럼)·뉴스 글의 RSS 피드(dist/rss.xml)를 만든다. 빌드 마지막에 실행한다.
 * - 글 목록은 src/shared/config/columns.ts · news.ts 를 그대로 읽는다(타입만 걷어 내고 불러온다).
 * - CONTENT_ROUTES 에 있는 글만 싣는다(공개 경로와 피드가 어긋나지 않게).
 * - 네이버 서치어드바이저 'RSS 제출'과 검색엔진 수집용. 네이버 안내대로 본문 전체를 content:encoded 에 담는다.
 * - 본문은 화면(ColumnDetail·NewsDetail)과 같은 순서로 만든다. 화면 구성을 바꾸면 여기도 같이 고친다.
 * - 피드 안의 링크는 우리 사이트 주소만 둔다. 출처처럼 바깥으로 가는 링크는 글자만 싣는다(화면의 링크는 그대로).
 * - 태양광 정보(칼럼)는 모두 싣고, 뉴스는 최근 30개까지 싣는다.
 */
const HOSTNAME = 'https://www.solutionhana.co.kr';
const SITE_NAME = '하나솔루션';
const MAX_NEWS_ITEMS = 30;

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

// 화면의 formatDateToKorean 과 같은 모양(YYYY.MM.DD)
function toDotDate(date) {
  return String(date ?? '').replace(/-/g, '.');
}

// 사이트 안 경로(/로 시작)는 https 전체 주소로 바꾼다
function toAbsoluteUrl(to) {
  return /^https?:\/\//.test(to) ? to : `${HOSTNAME}${to.startsWith('/') ? '' : '/'}${to}`;
}

function isOwnUrl(url) {
  return url === HOSTNAME || url.startsWith(`${HOSTNAME}/`);
}

function inlineHtml(parts) {
  if (typeof parts === 'string') {
    return escapeXml(parts);
  }

  return parts
    .map((part) => {
      if (typeof part === 'string') {
        return escapeXml(part);
      }

      if ('link' in part) {
        const url = toAbsoluteUrl(part.to);

        // 서치어드바이저 안내: 피드 안의 주소는 모두 우리 사이트 주소여야 한다 → 바깥 주소는 글자만 싣는다
        return isOwnUrl(url) ? `<a href="${escapeXml(url)}">${escapeXml(part.link)}</a>` : escapeXml(part.link);
      }

      return `<strong>${escapeXml(part.strong)}</strong>`;
    })
    .join('');
}

function blockHtml(block) {
  switch (block.type) {
    case 'paragraph':
      return `<p>${inlineHtml(block.parts)}</p>`;

    case 'heading':
      return `<h2>${escapeXml(block.text)}</h2>`;

    case 'list': {
      const tag = block.ordered ? 'ol' : 'ul';

      return `<${tag}>${block.items.map((item) => `<li>${inlineHtml(item)}</li>`).join('')}</${tag}>`;
    }

    case 'table':
      return [
        '<table><thead><tr>',
        block.headers.map((header) => `<th>${escapeXml(header)}</th>`).join(''),
        '</tr></thead><tbody>',
        block.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeXml(cell)}</td>`).join('')}</tr>`).join(''),
        '</tbody></table>',
      ].join('');

    case 'quote':
      return `<blockquote><p>“${escapeXml(block.text)}”</p><cite>— ${escapeXml(block.source)}</cite></blockquote>`;

    case 'note':
      return `<p>※ ${escapeXml(block.text)}</p>`;

    case 'faq':
      return [
        '<h2>자주 묻는 질문</h2>',
        ...block.items.map(
          (item) => `<h3>Q. ${escapeXml(item.question)}</h3><p>A. ${inlineHtml(item.answer)}</p>`,
        ),
      ].join('');

    default:
      throw new Error(`rss: 모르는 본문 블록입니다: ${block.type}`);
  }
}

function sourcesHtml(sources) {
  if (!sources || sources.length === 0) {
    return '';
  }

  const items = sources
    .map((source) => {
      const name = isOwnUrl(source.url) ? `<a href="${escapeXml(source.url)}">${escapeXml(source.name)}</a>` : escapeXml(source.name);

      return `<li>${name} (${toDotDate(source.publishedAt)})</li>`;
    })
    .join('');

  return `<h2>출처</h2><ul>${items}</ul>`;
}

// 태양광 정보 글 본문 — ColumnDetail 과 같은 순서: 짧은 답 → 본문 블록 → 맺음 문장 → 출처
function columnHtml(post) {
  return [
    `<p><strong>짧은 답</strong></p><p>${inlineHtml(post.answer ?? [])}</p>`,
    ...(post.blocks ?? []).map(blockHtml),
    post.closing ? `<p>${escapeXml(post.closing)}</p>` : '',
    sourcesHtml(post.sources),
  ].join('\n');
}

// 뉴스 본문 — NewsDetail 과 같은 순서: 부제 → 핵심 요약 → 본문 블록 → 출처
function newsHtml(post) {
  return [
    post.subtitle ? `<p>${escapeXml(post.subtitle)}</p>` : '',
    post.lead ? `<p><strong>${escapeXml(post.lead)}</strong></p>` : '',
    ...(post.blocks ?? []).map(blockHtml),
    sourcesHtml(post.sources),
  ].join('\n');
}

// CDATA 안에 닫는 표시(]]>)가 있으면 둘로 나눠 싣는다
function toCdata(html) {
  return `<![CDATA[${html.replace(/\]\]>/g, ']]]]><![CDATA[>')}]]>`;
}

// 게시일(YYYY-MM-DD)을 한국 시각 오전 9시로 본다
function toRfc822(date) {
  const parsed = new Date(`${date}T09:00:00+09:00`);

  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`rss: 게시일 형식이 잘못됐습니다: ${date}`);
  }

  return parsed.toUTCString();
}

function byNewest(a, b) {
  return a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0;
}

export async function buildRss() {
  const sections = [
    ['/promotion/column', '../src/shared/config/columns.ts', 'COLUMNS', '태양광 정보', columnHtml, Infinity],
    ['/promotion/news', '../src/shared/config/news.ts', 'NEWS', '태양광 뉴스', newsHtml, MAX_NEWS_ITEMS],
  ];
  const routes = new Set(CONTENT_ROUTES);
  const items = [];

  for (const [base, file, name, category, toHtml, limit] of sections) {
    const posts = [];

    for (const post of await loadExport(file, name)) {
      const route = `${base}/${post.slug}`;

      if (!routes.has(route) || !post.title || !post.publishedAt) {
        continue;
      }

      posts.push({
        title: post.title,
        link: `${HOSTNAME}${route}`,
        description: post.description ?? '',
        content: toHtml(post),
        publishedAt: post.publishedAt,
        category,
      });
    }

    posts.sort(byNewest);
    items.push(...posts.slice(0, limit));
  }

  if (items.length === 0) {
    throw new Error('rss: 실을 글이 없습니다');
  }

  const latest = items.sort(byNewest);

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
        `      <content:encoded>${toCdata(item.content)}</content:encoded>`,
        '    </item>',
      ].join('\n'),
    )
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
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
