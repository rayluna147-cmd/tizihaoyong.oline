import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllArticles, getArticleBySlug } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/site';
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/jsonld';
import { ArticleToc } from '@/components/ArticleToc';
import { JsonLd } from '@/components/JsonLd';

const CATEGORY_MAP: Record<string, { label: string; href: string }> = {
  'airport-guides': { label: '机场推荐', href: '/airport-recommend/' },
  'ladder-guides': { label: '梯子推荐', href: '/ladder-recommend/' },
  clients: { label: '客户端知识库', href: '/clients/' },
  'ai-tutorials': { label: 'AI教程中心', href: '/ai-tutorials/' },
  troubleshooting: { label: '故障排查中心', href: '/troubleshooting/' },
  knowledge: { label: '网络百科', href: '/knowledge/' },
};

export async function generateStaticParams() {
  const all = await getAllArticles();
  return all
    .filter((a) => a.frontmatter.category !== 'reviews')
    .map((a) => ({ slug: a.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: '文章未找到' };
  return {
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    alternates: { canonical: `${SITE_CONFIG.domain}/articles/${article.frontmatter.slug}/` },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || article.frontmatter.category === 'reviews') notFound();

  const cat = CATEGORY_MAP[article.frontmatter.category] || { label: '网络百科', href: '/knowledge/' };

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 lg:px-8">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: cat.label, url: cat.href },
          { name: article.frontmatter.title, url: article.url },
        ])}
      />
      <JsonLd
        data={buildArticleJsonLd({
          title: article.frontmatter.title,
          description: article.frontmatter.description,
          url: article.url,
          pubDate: article.frontmatter.pubDate,
          updatedDate: article.frontmatter.updatedDate,
          author: article.frontmatter.author,
        })}
      />
      <JsonLd data={buildFaqJsonLd(article.frontmatter.faq)} />

      <div className="border-b border-[#C7CCD2]/15 pb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#858B93]">
          <Link href={cat.href} className="hover:text-[#F0F2F4]">← {cat.label}</Link>
          <span>|</span>
          <span>更新于 {article.frontmatter.updatedDate}</span>
          <span>|</span>
          <span>约 {article.chineseCharCount} 字 · 阅读约 {article.readingMinutes} 分钟</span>
        </div>
        <h1 className="text-chrome text-3xl font-bold sm:text-4xl leading-tight">
          {article.frontmatter.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#C7CCD2]">
          {article.frontmatter.description}
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <article
          className="lg:col-span-8 noir-prose"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />
        <div className="lg:col-span-4 space-y-6">
          <ArticleToc items={article.toc} />
          <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5 space-y-3 text-xs">
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">CORE HUBS // 核心入口</div>
            <div className="flex flex-col gap-2">
              <Link href="/airport-recommend/" className="text-[#C7CCD2] hover:text-[#F0F2F4]">→ 机场推荐核心专题</Link>
              <Link href="/ladder-recommend/" className="text-[#C7CCD2] hover:text-[#F0F2F4]">→ 梯子推荐核心专题</Link>
              <Link href="/pricing/" className="text-[#C7CCD2] hover:text-[#F0F2F4]">→ 套餐价格比较中心</Link>
            </div>
          </div>
        </div>
      </div>

      {article.frontmatter.faq.length > 0 && (
        <section className="mt-14 border-t border-[#C7CCD2]/15 pt-10">
          <h2 className="text-xl font-bold text-[#F0F2F4]">常见问题 FAQ</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {article.frontmatter.faq.map((f) => (
              <div key={f.question} className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5">
                <h3 className="text-sm font-semibold text-[#F0F2F4]">{f.question}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#858B93]">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
