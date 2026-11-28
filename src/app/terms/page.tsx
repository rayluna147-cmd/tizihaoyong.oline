import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site';

export const metadata: Metadata = {
  title: '服务条款',
  description: 'TIZI HAOYONG（梯子好用）服务条款：关于信息参考性质、合规使用提醒与免责声明。',
  alternates: { canonical: `${SITE_CONFIG.domain}/terms/` },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-14 lg:px-8 space-y-8">
      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">LEGAL // TERMS OF SERVICE</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">服务条款</h1>
      </div>
      <article className="noir-prose">
        <p>最后更新日期：{SITE_CONFIG.updatedAt}</p>
        <h2>一、信息参考性质</h2>
        <p>
          本站所载的品牌资料、套餐价格、优惠码、客户端教程与网络百科内容仅供信息参考。由于第三方服务商可能随时调整价格、流量规则或服务状态，本站不保证所有第三方信息始终实时同步，请以目标品牌官方页面为准。
        </p>
        <h2>二、合规使用提醒</h2>
        <p>
          用户在使用任何网络工具或第三方服务时，应自行了解并严格遵守所在国家或地区的相关法律法规。本站仅提供技术科普与客观资料整理，不对任何用户的个人网络行为承担法律责任。
        </p>
        <h2>三、知识产权</h2>
        <p>
          本站原创文章、页面设计与数据结构归 TIZI HAOYONG 所有；文中提及的第三方品牌名称与开源软件商标归其各自权利人所有。
        </p>
      </article>
    </div>
  );
}
