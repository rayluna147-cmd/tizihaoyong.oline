import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllBrands } from '@/lib/brands';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd, buildBrandItemListJsonLd } from '@/lib/jsonld';
import { InteractiveRanking } from '@/components/InteractiveRanking';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '梯子排行榜（2026）：手机与电脑好用梯子价格流量动态对比',
  description:
    'TIZI HAOYONG 梯子排行榜：面向日常上网、AI 工具与多设备用户，提供六大收录品牌的月付原价、月流量、每 GB 成本与专属优惠码动态筛选排行。',
  alternates: { canonical: `${SITE_CONFIG.domain}/ladder-ranking/` },
};

export default function LadderRankingPage() {
  const brands = getAllBrands();
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '梯子推荐', url: '/ladder-recommend/' },
          { name: '梯子排行榜', url: '/ladder-ranking/' },
        ])}
      />
      <JsonLd data={buildBrandItemListJsonLd('2026 梯子综合排行榜', brands)} />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.2em] text-[#858B93]">RANKING // LADDER</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">2026 梯子综合排行榜</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#C7CCD2]">
          从新手友好度与月付性价比出发，支持按预算和流量快速筛选适合手机与电脑的月付梯子方案。
        </p>
      </div>

      <InteractiveRanking brands={brands} heading="六大收录梯子动态对比榜" mode="ladder" />

      <div className="flex flex-wrap gap-3 pt-4 text-xs">
        <Link href="/ladder-recommend/" className="border border-[#C7CCD2]/25 px-4 py-2 text-[#C7CCD2] hover:text-[#F0F2F4]">
          ← 返回梯子推荐专题
        </Link>
        <Link href="/beginner-guide/" className="border border-[#C7CCD2]/25 px-4 py-2 text-[#C7CCD2] hover:text-[#F0F2F4]">
          进入新手入门指南 →
        </Link>
      </div>
    </div>
  );
}
