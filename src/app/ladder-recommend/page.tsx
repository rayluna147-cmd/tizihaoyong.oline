import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllBrands } from '@/lib/brands';
import { getAllArticles } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd, buildBrandItemListJsonLd, buildFaqJsonLd } from '@/lib/jsonld';
import rankingsData from '@data/rankings.json';
import { InteractiveRanking } from '@/components/InteractiveRanking';
import { AffiliateNotice } from '@/components/AffiliateNotice';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '梯子推荐（2026）：手机电脑好用的梯子排行榜与新手选择指南',
  description:
    'TIZI HAOYONG 梯子推荐核心专题：专为 Windows、Mac、Android、iPhone 多设备日常用户、AI 工具使用者与新手打造，提供透明月付梯子对比、优惠码与客户端上手路径。',
  alternates: { canonical: `${SITE_CONFIG.domain}/ladder-recommend/` },
};

const LADDER_FAQS = [
  {
    question: '新手第一次买梯子，手机和电脑能共用同一个账号吗？',
    answer:
      '大多数机场订阅服务都支持在多台设备上导入同一条订阅链接，但不同品牌对“同时在线设备数”或 IP 数量有不同限制。购买前建议在品牌官网核验具体设备限制说明。',
  },
  {
    question: '苹果 iPhone 用梯子需要准备什么？',
    answer:
      'iOS 系统通常需要借助非中国区 Apple ID 在 App Store 下载 Shadowrocket（小火箭）、Stash 或 Quantumult X 等客户端，再将服务商提供的订阅链接导入即可使用。',
  },
  {
    question: '为什么不建议新手直接用免费梯子？',
    answer:
      '免费梯子普遍存在带宽极低、频繁断连、隐私日志不透明甚至植入广告或劫持流量等风险。相比之下，15–18 元/月的正规月付订阅在可控预算内能提供更清晰的服务边界。',
  },
  {
    question: '用梯子访问 ChatGPT、Claude 或 Gemini 需要注意什么？',
    answer:
      '尽量使用相对固定的地区节点（如日本、新加坡、美国），避免在短时间内频繁跨国切换 IP，同时在浏览器中保持干净的 Cookie 环境。',
  },
];

export default async function LadderRecommendPage() {
  const brands = getAllBrands();
  const articles = await getAllArticles();
  const relatedGuides = articles.filter(
    (a) =>
      a.frontmatter.category === 'ladder-guides' ||
      a.frontmatter.category === 'clients' ||
      a.frontmatter.category === 'ai-tutorials'
  );

  return (
    <div className="bg-[#08090B]">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '梯子推荐', url: '/ladder-recommend/' },
        ])}
      />
      <JsonLd data={buildBrandItemListJsonLd('梯子推荐综合排行榜', brands)} />
      <JsonLd data={buildFaqJsonLd(LADDER_FAQS)} />

      {/* Split Editorial Banner (Distinct layout from airport-recommend) */}
      <section className="border-b border-[#C7CCD2]/15 bg-[#0C0E11]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">
              CORE TOPIC 02 // LADDER RECOMMENDATION
            </div>
            <h1 className="text-chrome text-3xl font-bold sm:text-5xl">
              梯子推荐：手机与电脑好用的梯子排行榜与新手上手指南
            </h1>
            <p className="text-sm leading-relaxed text-[#C7CCD2] sm:text-base">
              相比偏重线路术语的“机场推荐”，本专题从<strong>实际使用设备（Windows / Mac / Android / iPhone）与日常场景（AI 对话、网页查阅、视频浏览、跨境办公）</strong>出发，帮你用最短时间选出价格透明、上手简单的月付梯子方案。
            </p>
          </div>
          <div className="lg:col-span-4 border border-[#C7CCD2]/18 bg-[#08090B] p-5 space-y-3">
            <div className="font-mono text-[11px] text-[#858B93]">QUICK DECISION // 一句话建议</div>
            <p className="text-xs leading-relaxed text-[#C7CCD2]">
              主力高频用选 <strong>光年梯（18元/120GB）</strong> 或 <strong>极连云（18元/100GB）</strong>；轻度体验或手机备用选 <strong>快狸 / 速界 / 可信云（15元档）</strong>。
            </p>
            <Link href="/airport-recommend/" className="inline-block font-mono text-xs text-[#F0F2F4] underline">
              查看偏技术向的：机场推荐专题 →
            </Link>
          </div>
        </div>
      </section>

      {/* Device Matrix */}
      <section className="border-b border-[#C7CCD2]/15">
        <div className="mx-auto max-w-[1400px] px-4 py-12 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { os: 'WINDOWS', tool: 'Clash Verge Rev / v2rayN', href: '/articles/windows-clients-guide/', note: '桌面主力，支持规则分流与 TUN 模式' },
              { os: 'MACOS', tool: 'Clash Verge Rev / Stash / Surge', href: '/clients/', note: '原生适配 Apple Silicon，系统代理稳定' },
              { os: 'ANDROID', tool: 'v2rayNG / FlClash / Hiddify', href: '/articles/android-clients-guide/', note: '开源免费客户端丰富，导入订阅快捷' },
              { os: 'IPHONE / IPAD', tool: 'Shadowrocket / Stash', href: '/articles/shadowrocket-guide/', note: '需外区 Apple ID，长期省电稳定' },
            ].map((item) => (
              <Link
                key={item.os}
                href={item.href}
                className="chrome-plate p-5 block hover:border-[#C7CCD2]/50"
              >
                <div className="font-mono text-[11px] text-[#858B93]">{item.os}</div>
                <div className="mt-2 text-sm font-semibold text-[#F0F2F4]">{item.tool}</div>
                <p className="mt-1.5 text-xs text-[#858B93]">{item.note}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Ranking */}
      <section className="border-b border-[#C7CCD2]/15 bg-[#0C0E11]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
          <InteractiveRanking brands={brands} heading="梯子推荐综合排行榜（手机/电脑通用）" mode="ladder" />
        </div>
      </section>

      {/* Main Content */}
      <section className="border-b border-[#C7CCD2]/15">
        <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8 noir-prose">
            <h2>一、为什么“好用的梯子”没有唯一答案？</h2>
            <p>
              很多新手在搜索“好用的梯子推荐”时，希望得到一个“全网第一、永远不掉线”的标准答案。但现实情况是，网络连通性取决于你的本地宽带运营商（电信、联通、移动或校园网）、使用时段（白天还是晚高峰）以及你访问的目标服务（普通网页、YouTube 4K 还是 ChatGPT/Claude）。
            </p>
            <p>
              因此，判断一家梯子是否适合自己，最靠谱的方式不是看夸张的广告语，而是先核对<strong>透明的月付价格与流量额度</strong>，再花 15–18 元买一个月付套餐亲自测试一周。
            </p>

            <h2>二、六大收录品牌梯子档位拆解</h2>
            <p>
              如果你每月主要在手机和电脑上查资料、刷社交平台、用 AI 助手和看适度高清视频，通常每月消耗在 40GB–100GB 之间：
            </p>
            <ul>
              <li><strong>18 元大流量主力档</strong>：光年梯（120GB，0.15元/GB，优惠码 <code>GNT80</code>）和极连云（100GB，0.18元/GB，优惠码 <code>JLY888</code>），适合不想时刻盯着剩余流量的日常主力用户。</li>
              <li><strong>15 元轻度入门档</strong>：快狸（50GB，优惠码 <code>kl888</code>）、速界（50GB，优惠码 <code>sujie888</code>）和可信云（60GB，优惠码 <code>kxy80</code>），适合预算敏感的新手或备用订阅。</li>
              <li><strong>25 元 100GB 档</strong>：边缘节点（100GB，优惠码 <code>xk808</code>），适合希望对比不同价位服务体验的进阶用户。</li>
            </ul>

            <h2>三、新手四步上手流程（手机与电脑通用）</h2>
            <ol>
              <li><strong>选择月付套餐</strong>：通过上方排行榜进入对应品牌官网，注册账号并在结算时输入专属优惠码。</li>
              <li><strong>安装对应系统客户端</strong>：Windows/Mac 优先安装 Clash Verge Rev，Android 优先 v2rayNG 或 FlClash，iOS 优先 Shadowrocket。</li>
              <li><strong>复制订阅链接并导入</strong>：在服务商用户中心找到“一键导入”或“复制订阅地址”，粘贴到客户端的订阅管理中并更新。</li>
              <li><strong>开启规则模式（Rule）</strong>：切记日常使用选择“规则分流”而非“全局代理”，这样国内网站直连不耗流量，海外网站自动走代理。</li>
            </ol>

            <h2>四、AI 工具与跨境办公用户特别提醒</h2>
            <p>
              如果你购买梯子的核心目的是使用 ChatGPT、Claude 或 Gemini，建议在客户端中固定选择一个延迟适中且地区支持的节点，并参考本站的 <Link href="/ai-tutorials/">AI 教程中心</Link> 了解账号注册与防风控细节。
            </p>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <AffiliateNotice />
            <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">
                LADDER SUB-TOPICS // 二级专题矩阵
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {rankingsData.ladderTopics.map((topic) => (
                  <span
                    key={topic}
                    className="border border-[#C7CCD2]/15 bg-[#17191D] px-2.5 py-1 text-xs text-[#C7CCD2]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
            <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">
                RELATED TUTORIALS // 相关教程
              </div>
              <ul className="mt-4 space-y-2.5 text-xs">
                {relatedGuides.slice(0, 8).map((art) => (
                  <li key={art.frontmatter.slug}>
                    <Link href={art.url} className="text-[#C7CCD2] hover:text-[#F0F2F4] hover:underline">
                      {art.frontmatter.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#0C0E11]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
          <h2 className="text-2xl font-bold text-[#F0F2F4]">梯子推荐常见问题 FAQ</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {LADDER_FAQS.map((faq) => (
              <div key={faq.question} className="border border-[#C7CCD2]/15 bg-[#08090B] p-5">
                <h3 className="text-sm font-semibold text-[#F0F2F4]">{faq.question}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#858B93]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
