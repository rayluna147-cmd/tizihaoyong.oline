import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllBrands } from '@/lib/brands';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd, buildBrandItemListJsonLd } from '@/lib/jsonld';
import { InteractiveRanking } from '@/components/InteractiveRanking';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '机场排行榜（2026）：六大收录机场价格、流量与性价比动态排名',
  description:
    'TIZI HAOYONG 机场排行榜：支持按固定编辑推荐、每 GB 流量成本、月流量额度与月付价格动态排序，公开展示光年梯、极连云、快狸、速界、边缘节点与可信云的真实套餐数据。',
  alternates: { canonical: `${SITE_CONFIG.domain}/airport-ranking/` },
};

export default function AirportRankingPage() {
  const brands = getAllBrands();
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '机场推荐', url: '/airport-recommend/' },
          { name: '机场排行榜', url: '/airport-ranking/' },
        ])}
      />
      <JsonLd data={buildBrandItemListJsonLd('2026 机场综合排行榜', brands)} />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.2em] text-[#858B93]">RANKING // AIRPORT</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">2026 机场综合排行榜</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#C7CCD2]">
          本榜单默认按固定编辑推荐顺序排列，您可以通过下方控件自由切换按“每 GB 成本最低”、“月流量最高”或“月付门槛最低”进行排序。
        </p>
      </div>

      <InteractiveRanking brands={brands} heading="六大收录机场动态对比榜" mode="airport" />

      <div className="flex flex-wrap gap-3 pt-4 text-xs">
        <Link href="/airport-recommend/" className="border border-[#C7CCD2]/25 px-4 py-2 text-[#C7CCD2] hover:text-[#F0F2F4]">
          ← 返回机场推荐专题
        </Link>
        <Link href="/pricing/" className="border border-[#C7CCD2]/25 px-4 py-2 text-[#C7CCD2] hover:text-[#F0F2F4]">
          查看套餐价格研究矩阵 →
        </Link>
      </div>
    </div>
  );
}
