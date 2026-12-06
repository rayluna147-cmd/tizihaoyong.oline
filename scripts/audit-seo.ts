import fs from 'fs';
import path from 'path';
import { SITE_CONFIG } from '../src/lib/site';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'out');
const AUDIT_DIR = path.join(ROOT, 'docs', 'seo');
const AUDIT_CSV = path.join(AUDIT_DIR, 'title-audit.csv');

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '_next' || entry.name === 'pagefind') continue;
      out.push(...walkHtml(full));
    } else if (entry.name === 'index.html') {
      out.push(full);
    }
  }
  return out;
}

function extractTag(html: string, regex: RegExp): string {
  const m = html.match(regex);
  return m ? m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
}

function escapeCsv(val: string): string {
  const s = val.replace(/"/g, '""');
  return `"${s}"`;
}

function inferPrimaryKeyword(urlPath: string, h1: string): string {
  if (urlPath === '/') return '机场推荐';
  if (urlPath.includes('airport-recommend')) return '机场推荐专题';
  if (urlPath.includes('ladder-recommend')) return '梯子推荐';
  if (urlPath.includes('airport-ranking')) return '机场排行榜';
  if (urlPath.includes('ladder-ranking')) return '梯子排行榜';
  if (urlPath.includes('pricing')) return '机场套餐价格';
  if (urlPath.includes('clients')) return '代理客户端';
  if (urlPath.includes('brands')) return '机场品牌档案';
  if (urlPath.includes('reviews')) return '机场品牌评测';
  return h1.slice(0, 18) || '长尾专题';
}

const htmlFiles = walkHtml(OUT_DIR);
const rows: string[] = ['URL,HTML Title,H1,Meta Description,Canonical,Primary Keyword,Status'];
const seenTitles = new Map<string, string>();
let errors = 0;

for (const file of htmlFiles) {
  const rel = path.relative(OUT_DIR, path.dirname(file)).replace(/\\/g, '/');
  const urlPath = rel ? `/${rel}/` : '/';
  const fullUrl = `${SITE_CONFIG.domain}${urlPath}`;
  const html = fs.readFileSync(file, 'utf-8');

  const title = extractTag(html, /<title>([\s\S]*?)<\/title>/i);
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  const h1 = h1Matches[0] ? h1Matches[0][1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
  const desc = extractTag(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonical = extractTag(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);

  const issues: string[] = [];
  if (!title) issues.push('MISSING_TITLE');
  if (h1Matches.length !== 1) issues.push(`H1_COUNT_${h1Matches.length}`);
  if (!desc) issues.push('MISSING_DESC');
  if (!canonical) issues.push('MISSING_CANONICAL');

  if (urlPath === '/') {
    if (title !== SITE_CONFIG.defaultTitle) issues.push('HOME_TITLE_MISMATCH');
    if (h1 !== '机场推荐：2026稳定机场、性价比机场与选择指南') issues.push('HOME_H1_MISMATCH');
  }

  if (seenTitles.has(title)) {
    issues.push(`DUPLICATE_TITLE_WITH_${seenTitles.get(title)}`);
  } else {
    seenTitles.set(title, urlPath);
  }

  const status = issues.length === 0 ? 'PASS' : `FAIL:${issues.join('|')}`;
  if (issues.length > 0) errors++;

  rows.push(
    [
      escapeCsv(fullUrl),
      escapeCsv(title),
      escapeCsv(h1),
      escapeCsv(desc),
      escapeCsv(canonical),
      escapeCsv(inferPrimaryKeyword(urlPath, h1)),
      escapeCsv(status),
    ].join(',')
  );
}

fs.mkdirSync(AUDIT_DIR, { recursive: true });
fs.writeFileSync(AUDIT_CSV, '\uFEFF' + rows.join('\n'), 'utf-8');

console.log(`📊 SEO Title Audit written to docs/seo/title-audit.csv (${htmlFiles.length} pages audited, ${errors} errors).`);
if (errors > 0) {
  process.exit(1);
}
