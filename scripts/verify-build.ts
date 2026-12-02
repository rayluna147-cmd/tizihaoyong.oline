import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'out');

if (!fs.existsSync(OUT_DIR)) {
  throw new Error('Build output directory out/ does not exist.');
}

const brands = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'data', 'brands.json'), 'utf-8')
) as Array<{
  slug: string;
  couponCode: string;
  affiliateUrl: string;
}>;

const requiredFiles = [
  'index.html',
  'airport-recommend/index.html',
  'ladder-recommend/index.html',
  'airport-ranking/index.html',
  'ladder-ranking/index.html',
  'brands/index.html',
  ...brands.map((b) => `brands/${b.slug}/index.html`),
  'reviews/index.html',
  'pricing/index.html',
  'airport-vs-vpn/index.html',
  'clients/index.html',
  'ai-tutorials/index.html',
  'knowledge/index.html',
  'troubleshooting/index.html',
  'beginner-guide/index.html',
  'methodology/index.html',
  'about/index.html',
  'disclosure/index.html',
  'privacy/index.html',
  'terms/index.html',
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'rss.xml',
  'pagefind/pagefind.js',
];

const missing = requiredFiles.filter((f) => !fs.existsSync(path.join(OUT_DIR, f)));
if (missing.length > 0) {
  throw new Error(`Missing required build outputs:\n${missing.join('\n')}`);
}

// Dynamically verify all brands' coupons & affiliate URLs exist in rendered HTML
const homeHtml = fs.readFileSync(path.join(OUT_DIR, 'index.html'), 'utf-8');
const expectedTokens = brands.flatMap((b) => [b.couponCode, b.affiliateUrl]);
const missingTokens = expectedTokens.filter((t) => !homeHtml.includes(t));

if (missingTokens.length > 0) {
  throw new Error(`Missing expected brand coupons/links in home HTML:\n${missingTokens.join('\n')}`);
}

console.log(
  `✅ Build verification passed: ${requiredFiles.length} core files & all ${brands.length} dynamic brand links/coupons verified.`
);
