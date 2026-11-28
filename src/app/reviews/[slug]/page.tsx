import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { getArticleBySlug, getArticlesByCategory } from '@/lib/content';
import { getBrandBySlug } from '@/lib/brands';
import { SITE_CONFIG } from '@/lib/site';
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/jsonld';
import { ArticleToc } from '@/components/ArticleToc';
import { CouponButton } from '@/components/CouponButton';
import { AffiliateNotice } from '@/components/AffiliateNotice';
import { JsonLd } from '@/components/JsonLd';

export async function generateStaticParams() {
  const reviews = await getArticlesByCategory('reviews');
  return reviews.map((r) => ({ slug: r.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, 'reviews');
  if (!article) return { title: '评测未找到' };
  return {
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    alternates: { canonical: `${SITE_CONFIG.domain}/reviews/${article.frontmatter.slug}/` },
  };
}

export default async function ReviewDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug, 'reviews');
  if (!article) notFound();

  const brand = article.frontmatter.brandSlug
    ? getBrandBySlug(article.frontmatter.brandSlug)
    : undefined;

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 lg:px-8">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '深度评测', url: '/reviews/' },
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

      {/* Header */}
      <div className="border-b border-[#C7CCD2]/15 pb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#858B93]">
          <Link href="/reviews/" className="hover:text-[#F0F2F4]">← 返回深度评测</Link>
          <span>|</span>
          <span>更新于 {article.frontmatter.updatedDate}</span>
          <span>|</span>
          <span>约 {article.chineseCharCount} 字</span>
        </div>
        <h1 className="text-chrome text-3xl font-bold sm:text-4xl leading-tight">
          {article.frontmatter.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#C7CCD2]">
          {article.frontmatter.description}
        </p>

        {brand && (
          <div className="chrome-surface mt-4 flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <span className="font-mono font-bold text-[#F0F2F4]">RANK 0{brand.rank} · {brand.name}</span>
              <span className="font-mono text-[#C7CCD2]">¥{brand.priceCny}/月 · {brand.monthlyTrafficGb}GB（¥{brand.pricePerGb.toFixed(2)}/GB）</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CouponButton code={brand.couponCode} brandName={brand.name} compact />
              <a
                href={brand.affiliateUrl}
                target="_blank"
                rel={SITE_CONFIG.affiliateLinkRel}
                className="inline-flex items-center gap-1 border border-[#F0F2F4] bg-[#F0F2F4] px-3.5 py-1.5 text-xs font-semibold text-[#08090B]"
              >
                <span>前往官网</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>

      <AffiliateNotice className="mt-6" />

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <article
          className="lg:col-span-8 noir-prose"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />

        <div className="lg:col-span-4 space-y-6">
          <ArticleToc items={article.toc} />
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
