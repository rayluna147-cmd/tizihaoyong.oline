import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getAllBrands } from '@/lib/brands';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { CouponButton } from '@/components/CouponButton';
import { AffiliateNotice } from '@/components/AffiliateNotice';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '套餐价格中心：六大收录品牌月付原价、月流量与每 GB 成本对比',
  description:
    'TIZI HAOYONG 套餐研究与价格中心：透明对比光年梯、极连云、快狸、速界、边缘节点与可信云的月付价格、月流量额度、每 GB 单价与专属优惠码。',
  alternates: { canonical: `${SITE_CONFIG.domain}/pricing/` },
};

export default function PricingPage() {
  const brands = getAllBrands();

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '套餐研究', url: '/pricing/' },
        ])}
      />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">PRICING RESEARCH // MATRIX</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">套餐价格与每 GB 流量成本中心</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#C7CCD2]">
          横向对比六大收录品牌的公开月付套餐。我们直接列出原价、每月流量额度与折合每 GB 单价，所有优惠码均支持一键复制。
        </p>
      </div>

      <AffiliateNotice />

      <div className="overflow-x-auto border border-[#C7CCD2]/15 bg-[#0D0F12]">
        <table className="w-full min-w-[820px] text-left text-xs">
          <thead className="border-b border-[#C7CCD2]/15 bg-[#17191D] font-mono text-[#C7CCD2]">
            <tr>
              <th className="px-4 py-3.5">推荐排名</th>
              <th className="px-4 py-3.5">品牌名称</th>
              <th className="px-4 py-3.5">月付原价</th>
              <th className="px-4 py-3.5">每月流量</th>
              <th className="px-4 py-3.5">折合每 GB</th>
              <th className="px-4 py-3.5">专属优惠码</th>
              <th className="px-4 py-3.5">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#C7CCD2]/10">
            {brands.map((b) => (
              <tr key={b.id} className="hover:bg-[#17191D]/60">
                <td className="px-4 py-4 font-mono text-[#858B93]">NO.0{b.rank} ({b.tier})</td>
                <td className="px-4 py-4">
                  <Link href={`/brands/${b.slug}/`} className="font-semibold text-[#F0F2F4] hover:underline">
                    {b.name}
                  </Link>
                  <div className="text-[11px] text-[#858B93]">{b.positioning}</div>
                </td>
                <td className="px-4 py-4 font-mono text-sm font-bold text-[#F0F2F4]">¥{b.priceCny}/月</td>
                <td className="px-4 py-4 font-mono text-sm text-[#F0F2F4]">{b.monthlyTrafficGb} GB</td>
                <td className="px-4 py-4 font-mono text-sm text-[#C7CCD2]">¥{b.pricePerGb.toFixed(2)}/GB</td>
                <td className="px-4 py-4">
                  <CouponButton code={b.couponCode} brandName={b.name} compact />
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Link href={b.reviewUrl} className="border border-[#C7CCD2]/25 px-2.5 py-1.5 text-[#C7CCD2] hover:text-[#F0F2F4]">
                      评测
                    </Link>
                    <a
                      href={b.affiliateUrl}
                      target="_blank"
                      rel={SITE_CONFIG.affiliateLinkRel}
                      className="inline-flex items-center gap-1 border border-[#F0F2F4] bg-[#F0F2F4] px-3 py-1.5 font-semibold text-[#08090B]"
                    >
                      <span>官网</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5 space-y-2">
          <div className="font-mono text-xs text-[#858B93]">01 // 计费周期建议</div>
          <h2 className="text-base font-semibold text-[#F0F2F4]">月付优先，谨慎年付</h2>
          <p className="text-xs leading-relaxed text-[#858B93]">
            新用户切忌贪图年付折扣。建议先买一个月付套餐验证本地宽带与晚高峰体验，详情参考{' '}
            <Link href="/articles/monthly-vs-annual-plan/" className="text-[#F0F2F4] underline">月付/季付/年付怎么选</Link>。
          </p>
        </div>
        <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5 space-y-2">
          <div className="font-mono text-xs text-[#858B93]">02 // 流量倍率陷阱</div>
          <h2 className="text-base font-semibold text-[#F0F2F4]">留意高倍率节点扣费</h2>
          <p className="text-xs leading-relaxed text-[#858B93]">
            如果某节点标注 2x 倍率，消耗 1GB 实际会扣除 2GB 套餐流量。了解计算方式请看{' '}
            <Link href="/articles/node-multiplier-explained/" className="text-[#F0F2F4] underline">节点倍率怎么算</Link>。
          </p>
        </div>
        <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5 space-y-2">
          <div className="font-mono text-xs text-[#858B93]">03 // 流量规划</div>
          <h2 className="text-base font-semibold text-[#F0F2F4]">50GB vs 100GB vs 120GB</h2>
          <p className="text-xs leading-relaxed text-[#858B93]">
            纯文字办公与 AI 对话每月约 20–40GB；叠加 1080p/4K 视频建议选择 100GB–120GB 档位。
          </p>
        </div>
      </div>
    </div>
  );
}
