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
  title: '机场推荐（2026）：高性价比月付机场排行榜与专业选择指南',
  description:
    'TIZI HAOYONG 机场推荐核心专题：围绕节点线路架构、月付价格与每 GB 流量成本、IPLC/中转区别、Clash 与 v2ray 客户端兼容性，提供透明可核验的六大品牌对比与选择指南。',
  alternates: { canonical: `${SITE_CONFIG.domain}/airport-recommend/` },
};

const AIRPORT_FAQS = [
  {
    question: '2026 年选择机场最应该先看什么指标？',
    answer:
      '建议先看“月付门槛、每月流量额度与每 GB 折合成本”，再核验是否支持你常用的客户端订阅格式（如 Clash Meta / sing-box / v2ray），最后在自己的本地宽带晚高峰（20:00-23:00）实测连通性。切忌在未实测前直接购买年付套餐。',
  },
  {
    question: '六大收录品牌中，哪家单位流量成本最低？',
    answer:
      '根据公开月付套餐计算，光年梯（18元/月 120GB）折合 0.15 元/GB，在当前六个收录品牌中单位流量成本最低；其次是极连云（18元/月 100GB，折合 0.18 元/GB）。',
  },
  {
    question: 'IPLC 专线机场和普通中转机场有什么实际区别？',
    answer:
      'IPLC 专线不经过公网国际出口，理论上抗干扰能力更强、晚高峰波动更小，但成本较高；普通中转通过国内服务器转发流量，性价比更高。无论宣传何种线路，都应以实际晚高峰丢包与延迟表现为准。',
  },
  {
    question: '为什么很多资料栏写着“待实测”？',
    answer:
      '因为网络线路质量会随运营商策略和节点负载动态变化。TIZI HAOYONG 坚持只展示可核验的公开套餐数据，不伪造测速图和虚假延迟数据，所有动态性能指标将在独立实测后如实更新。',
  },
];

export default async function AirportRecommendPage() {
  const brands = getAllBrands();
  const articles = await getAllArticles();
  const relatedGuides = articles.filter(
    (a) => a.frontmatter.category === 'airport-guides' || a.frontmatter.category === 'knowledge'
  );

  return (
    <div className="bg-[#08090B]">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '机场推荐', url: '/airport-recommend/' },
        ])}
      />
      <JsonLd data={buildBrandItemListJsonLd('机场推荐综合排行榜', brands)} />
      <JsonLd data={buildFaqJsonLd(AIRPORT_FAQS)} />

      {/* Top Specification Header */}
      <section className="border-b border-[#C7CCD2]/15 industrial-grid">
        <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
          <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">
            CORE TOPIC 01 // AIRPORT RECOMMENDATION
          </div>
          <h1 className="mt-3 text-chrome text-3xl font-bold sm:text-5xl">
            机场推荐：高性价比月付机场排行榜与技术选择指南
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#C7CCD2] sm:text-base">
            本专题面向关注订阅协议、节点倍率、线路架构（IPLC / 中转 / BGP）与单位流量成本的中文用户。结论先行：如果你每月流量消耗在 80GB–120GB，优先参考光年梯（18元/120GB，0.15元/GB）与极连云（18元/100GB，0.18元/GB）；如果你只需要 15 元低门槛轻度使用或备用订阅，可对比快狸、速界（50GB）与可信云（60GB）。
          </p>
          <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs text-[#858B93]">
            <span className="border border-[#C7CCD2]/20 bg-[#17191D] px-3 py-1">更新时间：{SITE_CONFIG.updatedAt}</span>
            <span className="border border-[#C7CCD2]/20 bg-[#17191D] px-3 py-1">收录品牌：{brands.length} 家（持续更新）</span>
            <Link href="/ladder-recommend/" className="border border-[#C7CCD2]/35 px-3 py-1 text-[#F0F2F4] hover:bg-[#17191D]">
              切换至：梯子推荐专题 →
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Ranking */}
      <section className="border-b border-[#C7CCD2]/15 bg-[#0C0E11]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
          <InteractiveRanking brands={brands} heading="机场推荐综合排行榜（支持筛选与排序）" mode="airport" />
        </div>
      </section>

      {/* Deep Editorial Guide */}
      <section className="border-b border-[#C7CCD2]/15">
        <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8 noir-prose">
            <h2>一、结论先行：不同预算与流量需求如何快速选机场</h2>
            <p>
              在挑选代理机场时，绝大多数新手容易陷入两个误区：一是盲目相信“不限速、永久稳定、全解锁”等无法核验的宣传词；二是直接购买年付套餐导致后期线路波动时无法止损。更稳妥的做法是先锚定自己的月度流量消耗与预算区间，再以月付方式在本地网络实测。
            </p>
            <p>
              以当前本站收录的六个品牌为例，我们可以基于公开的月付价格与月流量额度，直观计算出每 GB 的流量成本：
            </p>
            <ul>
              <li><strong>光年梯（编辑推荐第 1 位）</strong>：18 元/月提供 120GB 流量，折合 <strong>0.15 元/GB</strong>，配合优惠码 <code>GNT80</code>，在六大品牌中单位流量成本最低，适合高频办公、开发文档查阅与中度影音用户。</li>
              <li><strong>极连云（编辑推荐第 2 位）</strong>：18 元/月提供 100GB 流量，折合 <strong>0.18 元/GB</strong>，优惠码 <code>JLY888</code>，100GB 标准档位均衡实用，适合作为日常主力或第二主力。</li>
              <li><strong>快狸与速界（第 3、4 位）</strong>：均为 15 元/月提供 50GB 流量（0.30 元/GB），分别对应优惠码 <code>kl888</code> 与 <code>sujie888</code>，胜在 15 元低月付门槛，适合轻度使用或备用。</li>
              <li><strong>边缘节点（第 5 位）</strong>：25 元/月提供 100GB 流量（0.25 元/GB），优惠码 <code>xk808</code>，属于中高月付档位，适合愿意在 100GB 档位做横向体验对比的用户。</li>
              <li><strong>可信云（第 6 位）</strong>：15 元/月提供 60GB 流量（0.25 元/GB），优惠码 <code>kxy80</code>，在同为 15 元档位中比 50GB 方案多出 10GB 额度。</li>
            </ul>

            <h2>二、机场线路、协议与客户端兼容性核心判断标准</h2>
            <p>
              很多用户在搜索“稳定机场推荐”或“晚高峰稳定机场”时，会频繁看到 IPLC 专线、IEPL、BGP 中转、直连等术语。需要明确的是：<strong>线路名称只是架构说明，不等于实际体验保证</strong>。同一条专线在不同运营团队的带宽冗余和超售控制下，晚高峰的表现可能天差地别。
            </p>
            <p>
              在协议与客户端层面，目前桌面端（Windows / macOS）主流推荐使用 <strong>Clash Verge Rev</strong> 或 <strong>v2rayN</strong>，Android 端推荐 <strong>v2rayNG</strong>、<strong>FlClash</strong> 或 <strong>Hiddify</strong>，iOS 端则以 <strong>Shadowrocket（小火箭）</strong>、<strong>Stash</strong> 和 <strong>Quantumult X</strong> 为主。购买前务必在机场官网用户面板确认其订阅链接支持的协议格式，不要假设所有客户端天然兼容所有订阅。
            </p>

            <h2>三、按细分场景选择机场的实用建议</h2>
            <h3>1. 晚高峰办公、学术与开发场景</h3>
            <p>
              开发与学术用户通常对“单线程延迟稳定性”和“GitHub / 文档站 / AI 编程工具连通性”要求高于单纯的峰值下载带宽。建议优先准备“一家主力（如 18 元 100–120GB 档）+ 一家低价备用（如 15 元档）”的双订阅组合，避免单一线路维护时中断工作。
            </p>
            <h3>2. ChatGPT / Claude / Gemini 等 AI 工具场景</h3>
            <p>
              AI 平台对出口 IP 的风控策略较严，频繁切换地区节点或使用高污染共享 IP 容易触发验证或降智。使用时建议在客户端中为 AI 域名配置固定地区的分流规则（如日本、新加坡或美国节点），并注意不要在未核验解锁前轻信口头承诺。
            </p>
            <h3>3. 流量倍率与重置周期核验</h3>
            <p>
              部分机场会对专线节点设置 1.5x、2x 甚至更高的流量倍率。购买后应第一时间在客户端查看节点名称后的倍率标识，避免误用高倍率节点看视频导致 100GB 流量在几天内耗尽。
            </p>

            <h2>四、风险提醒与避坑原则</h2>
            <blockquote>
              所有跨境网络代理服务均存在不可控的线路波动与运营风险。请始终坚持：优先月付、小额试错、不绑定敏感支付方式、不在代理环境下明文传输核心密码，并以品牌官网实时条款为准。
            </blockquote>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <AffiliateNotice />

            <div className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-5">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">
                AIRPORT SUB-TOPICS // 二级专题矩阵
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {rankingsData.airportTopics.map((topic) => (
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
                RELATED GUIDES // 相关深度文章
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
          <h2 className="text-2xl font-bold text-[#F0F2F4]">机场推荐常见问题 FAQ</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {AIRPORT_FAQS.map((faq) => (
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
