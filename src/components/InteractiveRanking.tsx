'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Brand } from '@/lib/schemas';
import { SITE_CONFIG } from '@/lib/site';
import { CouponButton } from './CouponButton';

type SortKey = 'rank' | 'priceAsc' | 'trafficDesc' | 'unitCostAsc';
type FilterKey = 'ALL' | 'UNDER_18' | 'HIGH_TRAFFIC' | 'PRIMARY_FEATURED';

interface InteractiveRankingProps {
  brands: Brand[];
  heading?: string;
  mode?: 'airport' | 'ladder';
}

export function InteractiveRanking({
  brands,
  heading = '综合排行榜',
  mode = 'airport',
}: InteractiveRankingProps) {
  const [sortBy, setSortBy] = useState<SortKey>('rank');
  const [filterBy, setFilterBy] = useState<FilterKey>('ALL');

  const filteredBrands = useMemo(() => {
    let list = [...brands];
    if (filterBy === 'UNDER_18') {
      list = list.filter((b) => b.priceCny <= 18);
    } else if (filterBy === 'HIGH_TRAFFIC') {
      list = list.filter((b) => b.monthlyTrafficGb >= 100);
    } else if (filterBy === 'PRIMARY_FEATURED') {
      list = list.filter((b) => b.tier === 'PRIMARY' || b.tier === 'FEATURED');
    }

    list.sort((a, b) => {
      if (sortBy === 'priceAsc') return a.priceCny - b.priceCny || a.rank - b.rank;
      if (sortBy === 'trafficDesc') return b.monthlyTrafficGb - a.monthlyTrafficGb || a.rank - b.rank;
      if (sortBy === 'unitCostAsc') return a.pricePerGb - b.pricePerGb || a.rank - b.rank;
      return a.rank - b.rank;
    });
    return list;
  }, [brands, sortBy, filterBy]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-[#C7CCD2]/15 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#858B93]">
            {mode === 'airport' ? 'AIRPORT INDEX // INTERACTIVE' : 'LADDER INDEX // INTERACTIVE'}
          </div>
          <h3 className="mt-1 text-xl font-semibold text-[#F0F2F4]">{heading}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ['ALL', `全部收录品牌（${brands.length}）`],
              ['UNDER_18', '18元以内月付'],
              ['HIGH_TRAFFIC', '100GB及以上'],
              ['PRIMARY_FEATURED', '核心与精选'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilterBy(key)}
              className={`px-3 py-1.5 text-xs transition-colors cursor-pointer border ${
                filterBy === key
                  ? 'border-[#F0F2F4] bg-[#F0F2F4] text-[#08090B] font-semibold'
                  : 'border-[#C7CCD2]/20 bg-[#17191D] text-[#C7CCD2] hover:border-[#C7CCD2]/50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-mono text-[#858B93]">排序方式：</span>
        {(
          [
            ['rank', '固定编辑推荐'],
            ['unitCostAsc', '每GB单价最低'],
            ['trafficDesc', '月流量最高'],
            ['priceAsc', '月付门槛最低'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSortBy(key)}
            className={`px-2.5 py-1 transition-colors cursor-pointer border ${
              sortBy === key
                ? 'border-[#C7CCD2] bg-[#25282E] text-[#F0F2F4]'
                : 'border-transparent text-[#858B93] hover:text-[#F0F2F4]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="divide-y divide-[#C7CCD2]/12 border border-[#C7CCD2]/15 bg-[#0D0F12]">
        {filteredBrands.map((brand) => (
          <div
            key={brand.id}
            onMouseMove={handleMouseMove}
            className="chrome-plate grid gap-4 p-5 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-4 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center border border-[#C7CCD2]/30 bg-[#17191D] font-mono">
                <span className="text-[10px] text-[#858B93]">NO.</span>
                <span className="text-sm font-bold text-[#F0F2F4]">0{brand.rank}</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/brands/${brand.slug}/`}
                    className="text-base font-semibold text-[#F0F2F4] hover:underline"
                  >
                    {brand.name}
                  </Link>
                  <span className="border border-[#C7CCD2]/25 px-1.5 py-0.5 font-mono text-[10px] text-[#C7CCD2]">
                    {brand.tier}
                  </span>
                </div>
                <div className="mt-1 text-xs text-[#858B93]">{brand.positioning}</div>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-3 border-y border-[#C7CCD2]/10 py-3 lg:border-y-0 lg:py-0">
              <div>
                <div className="font-mono text-[10px] text-[#858B93]">月付原价</div>
                <div className="mt-0.5 text-sm font-semibold text-[#F0F2F4]">
                  ¥{brand.priceCny}/{brand.billingCycle}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] text-[#858B93]">每月流量</div>
                <div className="mt-0.5 text-sm font-semibold text-[#F0F2F4]">
                  {brand.monthlyTrafficGb} GB
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] text-[#858B93]">折合单价</div>
                <div className="mt-0.5 font-mono text-sm font-semibold text-[#C7CCD2]">
                  ¥{brand.pricePerGb.toFixed(2)}/GB
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-wrap items-center justify-start gap-2 lg:justify-end">
              <CouponButton code={brand.couponCode} brandName={brand.name} compact />
              <Link
                href={brand.reviewUrl}
                className="border border-[#C7CCD2]/20 px-3 py-1.5 text-xs text-[#C7CCD2] transition-colors hover:border-[#C7CCD2]/50 hover:text-[#F0F2F4]"
              >
                深度评测
              </Link>
              <a
                href={brand.affiliateUrl}
                target="_blank"
                rel={SITE_CONFIG.affiliateLinkRel}
                className="metallic-sweep inline-flex items-center gap-1 border border-[#F0F2F4] bg-[#F0F2F4] px-3.5 py-1.5 text-xs font-semibold text-[#08090B] transition-colors hover:bg-[#C7CCD2]"
              >
                <span>前往官网</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[11px] leading-relaxed text-[#858B93]">
        说明：{SITE_CONFIG.affiliateDisclosure} 当前排序默认采用固定编辑推荐顺序，所有未实测线路与速度参数均标注为待实测。
      </p>
    </div>
  );
}
