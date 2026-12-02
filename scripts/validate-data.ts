import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { BrandSchema, ArticleFrontmatterSchema } from '../src/lib/schemas';

const ROOT = process.cwd();
const brandsPath = path.join(ROOT, 'data', 'brands.json');
const brandsRaw = JSON.parse(fs.readFileSync(brandsPath, 'utf-8'));

if (!Array.isArray(brandsRaw) || brandsRaw.length === 0) {
  throw new Error('data/brands.json must contain at least 1 brand.');
}

const brands = brandsRaw.map((b: unknown) => BrandSchema.parse(b));
const ids = new Set<string>();
const slugs = new Set<string>();
const ranks = new Set<number>();

for (const b of brands) {
  if (ids.has(b.id)) throw new Error(`Duplicate brand id: ${b.id}`);
  if (slugs.has(b.slug)) throw new Error(`Duplicate brand slug: ${b.slug}`);
  if (ranks.has(b.rank)) throw new Error(`Duplicate brand rank: ${b.rank}`);
  ids.add(b.id);
  slugs.add(b.slug);
  ranks.add(b.rank);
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
const articleSlugs = new Set<string>();
for (const file of files) {
  const { data } = matter(fs.readFileSync(file, 'utf-8'));
  const fm = ArticleFrontmatterSchema.parse(data);
  if (articleSlugs.has(fm.slug)) {
    throw new Error(`Duplicate article slug detected: ${fm.slug}`);
  }
  articleSlugs.add(fm.slug);
}

console.log(`✅ Zod validation passed: ${brands.length} brands (dynamic), ${files.length} articles.`);
