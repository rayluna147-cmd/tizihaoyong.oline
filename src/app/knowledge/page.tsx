import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticlesByCategory } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '网络百科：机场订阅、IPLC 专线、节点倍率、协议与网络基础概念',
  description:
    'TIZI HAOYONG 网络百科：系统科普机场与 VPN/VPS 区别、订阅链接原理、IPLC 与中转线路、节点倍率计算、TUN 模式、Fake-IP 与晚高峰波动等核心知识。',
  alternates: { canonical: `${SITE_CONFIG.domain}/knowledge/` },
};

export default async function KnowledgePage() {
  const articles = await getArticlesByCategory('knowledge');

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '网络百科', url: '/knowledge/' },
        ])}
      />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">NETWORK ENCYCLOPEDIA</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">网络知识百科</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#C7CCD2]">
          从零理清跨境网络代理的核心术语与计费机制，帮助你读懂套餐参数，不再被营销术语误导。
        </p>
      </div>

      <div className="divide-y divide-[#C7CCD2]/12 border border-[#C7CCD2]/15 bg-[#0D0F12]">
        {articles.map((art) => (
          <Link
            key={art.frontmatter.slug}
            href={art.url}
            className="flex flex-col gap-2 p-5 transition-colors hover:bg-[#17191D] sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 className="text-base font-semibold text-[#F0F2F4]">{art.frontmatter.title}</h2>
              <p className="mt-1 text-xs text-[#858B93]">{art.frontmatter.description}</p>
            </div>
            <span className="shrink-0 font-mono text-xs text-[#858B93]">{art.chineseCharCount} 字 →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
