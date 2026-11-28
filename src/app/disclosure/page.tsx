import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site';

export const metadata: Metadata = {
  title: '推广披露声明：联盟链接与商业合作透明度说明',
  description: 'TIZI HAOYONG（梯子好用）推广披露声明：说明本站如何通过推广链接维持运营，以及这如何不影响用户支付价格。',
  alternates: { canonical: `${SITE_CONFIG.domain}/disclosure/` },
};

export default function DisclosurePage() {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-14 lg:px-8 space-y-8">
      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">COMPLIANCE // AFFILIATE DISCLOSURE</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">推广披露声明</h1>
      </div>
      <article className="noir-prose">
        <blockquote>{SITE_CONFIG.affiliateDisclosure}</blockquote>
        <h2>一、推广链接标识</h2>
        <p>
          本站在全站所有指向第三方服务商的推广链接中，均统一添加 <code>rel=&quot;nofollow sponsored noopener&quot;</code> 与 <code>target=&quot;_blank&quot;</code> 属性，并在显著位置提醒用户。
        </p>
        <h2>二、对用户价格的影响</h2>
        <p>
          通过本站链接前往对应品牌注册或购买，不会增加您支付的任何费用；使用本站整理的专属优惠码，通常还可在官方结算页享受对应折扣（具体以品牌官网实时规则为准）。
        </p>
        <h2>三、免责说明</h2>
        <p>
          本站不代替任何推广品牌作出服务可用性、隐私保护、退款保证或长期运营承诺。请用户在购买前仔细阅读对应品牌官网的服务条款，并优先选择月付周期进行验证。
        </p>
      </article>
    </div>
  );
}
