import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getAllBrands } from '@/lib/brands';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd, buildBrandItemListJsonLd } from '@/lib/jsonld';
import { CouponButton } from '@/components/CouponButton';
import { AffiliateNotice } from '@/components/AffiliateNotice';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '品牌档案总览：持续更新的机场与梯子品牌透明资料库',
  description:
    'TIZI HAOYONG 品牌档案库：集中管理所有收录机场与梯子品牌的公开月付原价、月流量、每 GB 成本、优惠码、资料完整度与深度评测入口，长期持续更新。',
  alternates: { canonical: `${SITE_CONFIG.domain}/brands/` },
};

export default function BrandsPage() {
  const brands = getAllBrands();

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '品牌档案', url: '/brands/' },
        ])}
      />
      <JsonLd data={buildBrandItemListJsonLd('TIZI HAOYONG 品牌档案库', brands)} />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">
          BRAND REGISTRY // {String(brands.length).padStart(2, '0')} ACTIVE
        </div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">品牌档案总览</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#C7CCD2]">
          所有品牌数据统一由 <code>brands.json</code> 维护并通过 Zod Schema 校验，确保价格、流量、优惠码与推广链接全站一致。缺失实测指标明确标记为待实测。
        </p>
      </div>

      <AffiliateNotice />

      <div className="grid gap-5 md:grid-cols-2">
        {brands.map((brand) => (
          <div key={brand.id} className="chrome-surface p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="border border-[#F0F2F4]/40 bg-[#17191D] px-2 py-0.5 text-[#F0F2F4]">
                    RANK 0{brand.rank}
                  </span>
                  <span className="text-[#858B93]">{brand.tier}</span>
                </div>
                <span className="font-mono text-xs text-[#858B93]">资料完整度 {brand.completeness}%</span>
              </div>

              <div className="flex items-baseline justify-between">
                <Link href={`/brands/${brand.slug}/`} className="text-2xl font-bold text-[#F0F2F4] hover:underline">
                  {brand.name}
                </Link>
                <span className="font-mono text-xs text-[#858B93]">{brand.englishName}</span>
              </div>

              <p className="text-xs leading-relaxed text-[#C7CCD2]">{brand.summary}</p>

              <div className="grid grid-cols-3 gap-2 border-y border-[#C7CCD2]/12 py-3 font-mono text-xs">
                <div>
                  <div className="text-[10px] text-[#858B93]">月付原价</div>
                  <div className="mt-0.5 font-bold text-[#F0F2F4]">¥{brand.priceCny}/月</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#858B93]">月流量</div>
                  <div className="mt-0.5 font-bold text-[#F0F2F4]">{brand.monthlyTrafficGb}GB</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#858B93]">每GB成本</div>
                  <div className="mt-0.5 font-bold text-[#C7CCD2]">¥{brand.pricePerGb.toFixed(2)}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <CouponButton code={brand.couponCode} brandName={brand.name} compact />
              <div className="flex items-center gap-2">
                <Link
                  href={`/brands/${brand.slug}/`}
                  className="border border-[#C7CCD2]/25 px-3 py-1.5 text-xs text-[#C7CCD2] hover:text-[#F0F2F4]"
                >
                  品牌档案
                </Link>
                <Link
                  href={brand.reviewUrl}
                  className="border border-[#C7CCD2]/25 px-3 py-1.5 text-xs text-[#C7CCD2] hover:text-[#F0F2F4]"
                >
                  深度评测
                </Link>
                <a
                  href={brand.affiliateUrl}
                  target="_blank"
                  rel={SITE_CONFIG.affiliateLinkRel}
                  className="inline-flex items-center gap-1 border border-[#F0F2F4] bg-[#F0F2F4] px-3 py-1.5 text-xs font-semibold text-[#08090B]"
                >
                  <span>官网</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
