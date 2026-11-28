import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site';

export const metadata: Metadata = {
  title: '关于我们：TIZI HAOYONG（梯子好用）平台定位与运营说明',
  description: '了解 TIZI HAOYONG（梯子好用）的创立初衷、编辑原则、独立第三方信息平台定位及商业模式说明。',
  alternates: { canonical: `${SITE_CONFIG.domain}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-14 lg:px-8 space-y-8">
      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">ABOUT // TIZI HAOYONG</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">关于我们</h1>
      </div>
      <article className="noir-prose">
        <p>
          <strong>TIZI HAOYONG（梯子好用，tizihaoyong.online）</strong> 是一个面向中文用户的独立第三方网络服务信息整理、品牌档案比较、客户端教程、AI 工具指南与网络故障排查平台。
        </p>
        <h2>独立第三方声明</h2>
        <p>
          本站<strong>不是</strong>任何被收录机场或代理服务品牌的官方网站，不直接运营代理服务器，不销售网络套餐，也不处理任何品牌的订单、售后或退款事宜。所有套餐价格、服务条款与优惠政策均以各品牌官方页面为准。
        </p>
        <h2>我们的内容原则</h2>
        <ul>
          <li>坚持透明公开的数据呈现，明确区分公开套餐信息与待实测指标。</li>
          <li>坚持月付优先的风险提示，不鼓吹“永久稳定”或“绝对安全”。</li>
          <li>长期维护客户端教程、网络百科与故障排查知识库，帮助用户真正解决使用问题。</li>
        </ul>
      </article>
    </div>
  );
}
