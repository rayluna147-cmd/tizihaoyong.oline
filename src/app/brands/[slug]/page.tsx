import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { getAllBrands, getBrandBySlug } from '@/lib/brands';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { CouponButton } from '@/components/CouponButton';
import { AffiliateNotice } from '@/components/AffiliateNotice';
import { JsonLd } from '@/components/JsonLd';

export function generateStaticParams() {
  return getAllBrands().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return { title: '品牌未找到' };
  return {
    title: `${brand.name}品牌档案：${brand.priceCny}元/${brand.monthlyTrafficGb}GB 套餐资料与优惠码 ${brand.couponCode}`,
    description: `${brand.name}（${brand.englishName}）完整品牌档案：月付原价 ${brand.priceCny} 元、月流量 ${brand.monthlyTrafficGb}GB（¥${brand.pricePerGb.toFixed(2)}/GB）、优惠码 ${brand.couponCode}、适用人群、优缺点与风险提示。`,
    alternates: { canonical: `${SITE_CONFIG.domain}/brands/${brand.slug}/` },
  };
}

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const otherBrands = getAllBrands().filter((b) => b.slug !== brand.slug);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '品牌档案', url: '/brands/' },
          { name: brand.name, url: `/brands/${brand.slug}/` },
        ])}
      />

      {/* Spec Sheet Header */}
      <div className="chrome-surface p-6 lg:p-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="border border-[#F0F2F4] bg-[#F0F2F4] px-2 py-0.5 font-bold text-[#08090B]">
              RANK 0{brand.rank} · {brand.tier}
            </span>
            <span className="text-[#858B93]">更新时间：{brand.updatedAt}</span>
            <span className="text-[#858B93]">资料完整度：{brand.completeness}%</span>
          </div>
          <h1 className="text-chrome text-3xl font-bold sm:text-4xl">
            {brand.name} <span className="font-mono text-lg font-normal text-[#858B93]">/ {brand.englishName}</span>
          </h1>
          <p className="text-sm leading-relaxed text-[#C7CCD2]">{brand.summary}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <CouponButton code={brand.couponCode} brandName={brand.name} />
            <a
              href={brand.affiliateUrl}
              target="_blank"
              rel={SITE_CONFIG.affiliateLinkRel}
              className="metallic-sweep inline-flex items-center gap-1.5 border border-[#F0F2F4] bg-[#F0F2F4] px-5 py-2 text-xs font-semibold text-[#08090B]"
            >
              <span>前往 {brand.name} 官网</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href={brand.reviewUrl}
              className="border border-[#C7CCD2]/30 px-4 py-2 text-xs text-[#F0F2F4] hover:bg-[#17191D]"
            >
              阅读完整深度评测 →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 gap-3 border-t border-[#C7CCD2]/15 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <div className="border border-[#C7CCD2]/12 bg-[#14161A] p-4">
            <div className="font-mono text-[10px] text-[#858B93]">月付原价</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#F0F2F4]">¥{brand.priceCny}</div>
          </div>
          <div className="border border-[#C7CCD2]/12 bg-[#14161A] p-4">
            <div className="font-mono text-[10px] text-[#858B93]">月流量额度</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#F0F2F4]">{brand.monthlyTrafficGb}GB</div>
          </div>
          <div className="border border-[#C7CCD2]/12 bg-[#14161A] p-4">
            <div className="font-mono text-[10px] text-[#858B93]">每 GB 成本</div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#C7CCD2]">¥{brand.pricePerGb.toFixed(2)}</div>
          </div>
          <div className="border border-[#C7CCD2]/12 bg-[#14161A] p-4">
            <div className="font-mono text-[10px] text-[#858B93]">优惠码</div>
            <div className="mt-1 font-mono text-xl font-bold text-[#F0F2F4]">{brand.couponCode}</div>
          </div>
        </div>
      </div>

      <AffiliateNotice />

      {/* Detailed Spec Table */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <div className="border border-[#C7CCD2]/15 bg-[#0D0F12]">
            <div className="border-b border-[#C7CCD2]/15 bg-[#17191D] px-5 py-3 font-mono text-xs text-[#F0F2F4]">
              SPECIFICATION // 核验资料明细
            </div>
            <dl className="divide-y divide-[#C7CCD2]/10 text-xs">
              {[
                ['编辑排序理由', brand.editorialRankReason],
                ['线路资料', brand.routeInfo],
                ['节点信息', brand.nodeInfo],
                ['支持协议', brand.protocols.join(' / ')],
                ['客户端兼容', brand.clientCompatibility.join('、')],
                ['AI 解锁状态', brand.aiUnlock],
                ['流媒体解锁', brand.streamingUnlock],
                ['晚高峰表现', brand.peakHourPerformance],
                ['资料来源', brand.dataSource],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-2 px-5 py-3.5 sm:grid-cols-12">
                  <dt className="sm:col-span-3 font-mono text-[#858B93]">{k}</dt>
                  <dd className="sm:col-span-9 text-[#C7CCD2] leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5">
              <h2 className="font-mono text-xs font-semibold text-[#F0F2F4]">主要优势</h2>
              <ul className="mt-3 space-y-2 text-xs text-[#C7CCD2] list-square pl-4">
                {brand.pros.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5">
              <h2 className="font-mono text-xs font-semibold text-[#F0F2F4]">需要注意的不足</h2>
              <ul className="mt-3 space-y-2 text-xs text-[#858B93] list-square pl-4">
                {brand.cons.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border border-[#C7CCD2]/20 bg-[#17191D]/60 p-5 text-xs leading-relaxed text-[#C7CCD2]">
            <strong className="text-[#F0F2F4]">风险提示：</strong>
            {brand.riskNotice}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5">
            <h2 className="font-mono text-xs font-semibold text-[#F0F2F4]">适合人群</h2>
            <ul className="mt-3 space-y-2 text-xs text-[#C7CCD2] list-square pl-4">
              {brand.suitableFor.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5">
            <h2 className="font-mono text-xs font-semibold text-[#F0F2F4]">对比其他收录品牌</h2>
            <ul className="mt-3 divide-y divide-[#C7CCD2]/10 text-xs">
              {otherBrands.map((ob) => (
                <li key={ob.id} className="py-2.5 flex items-center justify-between">
                  <Link href={`/brands/${ob.slug}/`} className="text-[#F0F2F4] hover:underline">
                    0{ob.rank}. {ob.name}
                  </Link>
                  <span className="font-mono text-[#858B93]">
                    ¥{ob.priceCny}/{ob.monthlyTrafficGb}GB
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
