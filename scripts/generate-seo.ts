import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { SITE_CONFIG } from '../src/lib/site';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const DOMAIN = SITE_CONFIG.domain;

const brands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'brands.json'), 'utf-8')) as Array<{
  id: string;
  name: string;
  slug: string;
  reviewUrl: string;
  updatedAt: string;
}>;

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

const articles = walk(path.join(ROOT, 'content')).map((file) => {
  const raw = fs.readFileSync(file, 'utf-8');
  const { data, content } = matter(raw);
  const url = data.category === 'reviews' ? `/reviews/${data.slug}/` : `/articles/${data.slug}/`;
  const chineseChars = (content.match(/[\u4e00-\u9fa5]/g) || []).length;
  return {
    title: String(data.title),
    description: String(data.description),
    slug: String(data.slug),
    category: String(data.category),
    tags: (data.tags as string[]) || [],
    pubDate: String(data.pubDate),
    updatedDate: String(data.updatedDate),
    url,
    chineseChars,
  };
});

const staticRoutes = [
  '/',
  '/airport-recommend/',
  '/ladder-recommend/',
  '/airport-ranking/',
  '/ladder-ranking/',
  '/brands/',
  '/reviews/',
  '/pricing/',
  '/airport-vs-vpn/',
  '/clients/',
  '/ai-tutorials/',
  '/knowledge/',
  '/troubleshooting/',
  '/beginner-guide/',
  '/methodology/',
  '/about/',
  '/disclosure/',
  '/privacy/',
  '/terms/',
];

const brandRoutes = brands.map((b) => `/brands/${b.slug}/`);
const articleRoutes = articles.map((a) => a.url);
const allRoutes = Array.from(new Set([...staticRoutes, ...brandRoutes, ...articleRoutes]));

// 1. sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) => `  <url>
    <loc>${DOMAIN}${route}</loc>
    <lastmod>${SITE_CONFIG.updatedAt}</lastmod>
    <changefreq>${route === '/' || route.includes('recommend') ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.includes('recommend') ? '0.95' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

// 2. robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf-8');

// 3. rss.xml
const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(SITE_CONFIG.name)}（${escapeXml(SITE_CONFIG.chineseName)}）</title>
    <link>${DOMAIN}/</link>
    <description>${escapeXml(SITE_CONFIG.defaultDescription)}</description>
    <language>zh-cn</language>
${articles
  .slice(0, 30)
  .map(
    (a) => `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${DOMAIN}${a.url}</link>
      <guid>${DOMAIN}${a.url}</guid>
      <pubDate>${new Date(a.pubDate).toUTCString()}</pubDate>
      <description>${escapeXml(a.description)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'rss.xml'), rssXml, 'utf-8');

// 4. Registries: CONTENT_REGISTRY.json, KEYWORD_REGISTRY.json, INTERNAL_LINK_MAP.json
fs.writeFileSync(
  path.join(ROOT, 'CONTENT_REGISTRY.json'),
  JSON.stringify({ updatedAt: SITE_CONFIG.updatedAt, totalRoutes: allRoutes.length, articles }, null, 2),
  'utf-8'
);

const internalLinkMap = {
  updatedAt: SITE_CONFIG.updatedAt,
  coreHubs: {
    airport: {
      url: '/airport-recommend/',
      linksTo: ['/airport-ranking/', '/pricing/', '/airport-vs-vpn/', ...brands.map((b) => `/brands/${b.slug}/`)],
    },
    ladder: {
      url: '/ladder-recommend/',
      linksTo: ['/ladder-ranking/', '/beginner-guide/', '/clients/', '/ai-tutorials/', ...brands.map((b) => `/brands/${b.slug}/`)],
    },
  },
  brands: brands.map((b) => ({
    brand: b.name,
    archiveUrl: `/brands/${b.slug}/`,
    reviewUrl: b.reviewUrl,
  })),
};
fs.writeFileSync(
  path.join(ROOT, 'INTERNAL_LINK_MAP.json'),
  JSON.stringify(internalLinkMap, null, 2),
  'utf-8'
);

console.log(`✅ SEO assets generated: sitemap.xml (${allRoutes.length} URLs), robots.txt, rss.xml, registries.`);
