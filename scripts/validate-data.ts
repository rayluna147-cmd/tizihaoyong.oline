import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { BrandSchema, ArticleFrontmatterSchema } from '../src/lib/schemas';

const ROOT = process.cwd();
const brandsPath = path.join(ROOT, 'data', 'brands.json');
const brandsRaw = JSON.parse(fs.readFileSync(brandsPath, 'utf-8'));

if (!Array.isArray(brandsRaw) || brandsRaw.length !== 6) {
  throw new Error(`Expected exactly 6 brands in data/brands.json, found ${brandsRaw.length}`);
}

const brands = brandsRaw.map((b: unknown) => BrandSchema.parse(b));
const expectedOrder = ['guangnianti', 'jilianyun', 'kuaili', 'sujie', 'bianyuanjiedian', 'kexinyun'];
const actualOrder = brands.sort((a, b) => a.rank - b.rank).map((b) => b.id);

if (JSON.stringify(actualOrder) !== JSON.stringify(expectedOrder)) {
  throw new Error(`Brand rank order mismatch: ${actualOrder.join(', ')}`);
}

const contentDir = path.join(ROOT, 'content');
function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

const files = walk(contentDir);
const slugs = new Set<string>();
for (const file of files) {
  const { data } = matter(fs.readFileSync(file, 'utf-8'));
  const fm = ArticleFrontmatterSchema.parse(data);
  if (slugs.has(fm.slug)) {
    throw new Error(`Duplicate article slug detected: ${fm.slug}`);
  }
  slugs.add(fm.slug);
}

console.log(`✅ Zod validation passed: ${brands.length} brands, ${files.length} articles.`);
