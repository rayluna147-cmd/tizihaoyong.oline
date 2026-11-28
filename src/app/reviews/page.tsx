import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticlesByCategory } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '深度评测中心：六大收录品牌独立分析与套餐性价比研究',
  description:
    'TIZI HAOYONG 深度评测中心：收录光年梯、极连云、快狸、速界、边缘节点、可信云的独立深度评测文章，基于公开套餐与流量成本进行透明客观分析。',
  alternates: { canonical: `${SITE_CONFIG.domain}/reviews/` },
};

export default async function ReviewsPage() {
  const reviews = await getArticlesByCategory('reviews');

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '深度评测', url: '/reviews/' },
        ])}
      />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">DEEP REVIEWS // EDITORIAL</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">品牌深度评测中心</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#C7CCD2]">
          每一篇评测均独立撰写，围绕套餐成本、流量结构、适用场景、客户端兼容性与风险提示展开，严格区分公开核验数据与待实测指标。
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {reviews.map((rev) => (
          <Link
            key={rev.frontmatter.slug}
            href={rev.url}
            className="chrome-plate block p-6 transition-colors hover:border-[#C7CCD2]/50"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-[#858B93]">
              <span>REVIEW // {rev.frontmatter.updatedDate}</span>
              <span>{rev.chineseCharCount} 字 · 约 {rev.readingMinutes} 分钟</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-[#F0F2F4]">{rev.frontmatter.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#858B93]">{rev.frontmatter.description}</p>
            <div className="mt-4 font-mono text-xs text-[#C7CCD2]">阅读完整评测 →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
