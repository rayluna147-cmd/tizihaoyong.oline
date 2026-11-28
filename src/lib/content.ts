import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import { ArticleFrontmatterSchema, type ArticleFrontmatter } from './schemas';

const CONTENT_ROOT = path.join(process.cwd(), 'content');

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export interface Article {
  frontmatter: ArticleFrontmatter;
  content: string;
  html: string;
  toc: TocItem[];
  chineseCharCount: number;
  readingMinutes: number;
  url: string;
  filePath: string;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function extractTocAndInjectIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const usedIds = new Set<string>();

  const updatedHtml = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, levelStr, inner) => {
    const level = Number(levelStr);
    const plainText = inner.replace(/<[^>]+>/g, '').trim();
    let id = slugifyHeading(plainText) || `section-${toc.length + 1}`;
    let counter = 2;
    while (usedIds.has(id)) {
      id = `${id}-${counter++}`;
    }
    usedIds.add(id);
    toc.push({ id, text: plainText, level });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });

  return { html: updatedHtml, toc };
}

export function countChineseChars(text: string): number {
  const matches = text.match(/[\u4e00-\u9fa5]/g);
  return matches ? matches.length : 0;
}

function getArticleUrl(frontmatter: ArticleFrontmatter): string {
  if (frontmatter.category === 'reviews') {
    return `/reviews/${frontmatter.slug}/`;
  }
  return `/articles/${frontmatter.slug}/`;
}

function walkContentFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkContentFiles(full));
    } else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) {
      files.push(full);
    }
  }
  return files;
}

export async function parseArticleFile(filePath: string): Promise<Article> {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);
  const frontmatter = ArticleFrontmatterSchema.parse(data);

  const processed = await remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).process(content);
  const { html, toc } = extractTocAndInjectIds(processed.toString());
  const chineseCharCount = countChineseChars(content);
  const readingMinutes = Math.max(2, Math.ceil(chineseCharCount / 420));

  return {
    frontmatter,
    content,
    html,
    toc,
    chineseCharCount,
    readingMinutes,
    url: getArticleUrl(frontmatter),
    filePath,
  };
}

let cachedArticles: Article[] | null = null;

export async function getAllArticles(): Promise<Article[]> {
  if (cachedArticles) return cachedArticles;
  const files = walkContentFiles(CONTENT_ROOT);
  const articles = await Promise.all(files.map(parseArticleFile));
  cachedArticles = articles
    .filter((a) => !a.frontmatter.draft)
    .sort((a, b) => b.frontmatter.updatedDate.localeCompare(a.frontmatter.updatedDate));
  return cachedArticles;
}

export async function getArticlesByCategory(category: ArticleFrontmatter['category']): Promise<Article[]> {
  const all = await getAllArticles();
  return all.filter((a) => a.frontmatter.category === category);
}

export async function getArticleBySlug(
  slug: string,
  category?: ArticleFrontmatter['category']
): Promise<Article | undefined> {
  const all = await getAllArticles();
  return all.find(
    (a) => a.frontmatter.slug === slug && (!category || a.frontmatter.category === category)
  );
}
