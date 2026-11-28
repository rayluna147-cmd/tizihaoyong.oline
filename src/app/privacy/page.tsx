import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site';

export const metadata: Metadata = {
  title: '隐私政策',
  description: 'TIZI HAOYONG（梯子好用）隐私政策：说明本站作为静态内容平台的数据收集最小化原则与外部链接说明。',
  alternates: { canonical: `${SITE_CONFIG.domain}/privacy/` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-14 lg:px-8 space-y-8">
      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">LEGAL // PRIVACY POLICY</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">隐私政策</h1>
      </div>
      <article className="noir-prose">
        <p>最后更新日期：{SITE_CONFIG.updatedAt}</p>
        <h2>一、静态网站与数据最小化</h2>
        <p>
          TIZI HAOYONG（tizihaoyong.online）是一个纯静态部署的内容与资料查询网站。本站不提供用户注册登录功能，不主动收集您的姓名、手机号、支付信息或任何个人身份敏感数据。
        </p>
        <h2>二、站内搜索与本地交互</h2>
        <p>
          本站的全文搜索基于 Pagefind 静态索引在您的浏览器本地执行，搜索关键词不会上传至本站自有后端数据库。复制优惠码等操作仅在您的浏览器剪贴板本地完成。
        </p>
        <h2>三、第三方外部链接</h2>
        <p>
          本站包含指向第三方服务商官网及开源软件仓库（如 GitHub、App Store）的外部链接。当您离开本站访问第三方网站时，您的数据处理将受该第三方网站的隐私政策约束，本站对此不承担控制权或责任。
        </p>
      </article>
    </div>
  );
}
