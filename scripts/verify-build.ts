import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'out');

if (!fs.existsSync(OUT_DIR)) {
  throw new Error('Build output directory out/ does not exist.');
}

const requiredFiles = [
  'index.html',
  'airport-recommend/index.html',
  'ladder-recommend/index.html',
  'airport-ranking/index.html',
  'ladder-ranking/index.html',
  'brands/index.html',
  'brands/guangnianti/index.html',
  'brands/jilianyun/index.html',
  'brands/kuaili/index.html',
  'brands/sujie/index.html',
  'brands/bianyuanjiedian/index.html',
  'brands/kexinyun/index.html',
  'reviews/index.html',
  'reviews/guangnianti-review/index.html',
  'reviews/jilianyun-review/index.html',
  'reviews/kuaili-review/index.html',
  'reviews/sujie-review/index.html',
  'reviews/bianyuanjiedian-review/index.html',
  'reviews/kexinyun-review/index.html',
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

// Check all 6 affiliate URLs & coupons exist in rendered HTML
const homeHtml = fs.readFileSync(path.join(OUT_DIR, 'index.html'), 'utf-8');
const expectedTokens = [
  'GNT80',
  'JLY888',
  'kl888',
  'sujie888',
  'xk808',
  'kxy80',
  'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
  'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
  'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
  'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
  'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
  'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
];

const missingTokens = expectedTokens.filter((t) => !homeHtml.includes(t));
if (missingTokens.length > 0) {
  throw new Error(`Missing expected brand coupons/links in home HTML:\n${missingTokens.join('\n')}`);
}

console.log(`✅ Build verification passed: all ${requiredFiles.length} core files & all 6 brand links/coupons verified.`);
