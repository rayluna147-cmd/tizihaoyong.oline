import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '评测与排名方法论：TIZI HAOYONG 数据透明与真实性准则',
  description:
    '了解 TIZI HAOYONG（梯子好用）如何计算每 GB 流量成本、区分公开事实与待实测指标，以及为何坚持不伪造测速图与虚假评分。',
  alternates: { canonical: `${SITE_CONFIG.domain}/methodology/` },
};

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-14 lg:px-8 space-y-8">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '评测与排名方法论', url: '/methodology/' },
        ])}
      />
      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">METHODOLOGY // TRANSPARENCY</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">评测与排名方法论</h1>
      </div>

      <article className="noir-prose">
        <h2>一、严格区分“可核验事实”与“待实测动态指标”</h2>
        <p>
          在中文机场评测领域，大量站点充斥着无法复现的“满速测速截图”和“9.9 分满分评价”。TIZI HAOYONG 坚持一条底线：<strong>只将公开可核验的数据作为确定事实呈现</strong>，包括月付原价、月流量额度、折合每 GB 单价以及官方优惠码。
        </p>
        <p>
          对于线路架构、节点数量、晚高峰延迟、丢包率、AI 与流媒体解锁等动态指标，在尚未完成独立环境采集前，本站一律明确标注为“待实测”或“待补充”，绝不为了页面美观而虚构数据。
        </p>

        <h2>二、关于当前固定编辑推荐顺序</h2>
        <p>
          本站目前收录六个合作推广品牌，采用统一的编辑推荐顺序（1. 光年梯、2. 极连云、3. 快狸、4. 速界、5. 边缘节点、6. 可信云）。其中光年梯（18元/120GB，0.15元/GB）与极连云（18元/100GB，0.18元/GB）在公开单位流量成本上处于领先位置。同时，我们在所有排行榜组件中开放了按价格、流量和每 GB 单价的自由排序功能，方便用户按自身需求决策。
        </p>

        <h2>三、绝不伪造用户评分（AggregateRating）</h2>
        <p>
          在技术与 SEO 层面，本站严格遵守搜索引擎结构化数据规范：在没有真实用户评价系统之前，绝不向页面注入虚假的 <code>AggregateRating</code> 或虚构的 <code>Review</code> 评分数据。
        </p>
      </article>
    </div>
  );
}
