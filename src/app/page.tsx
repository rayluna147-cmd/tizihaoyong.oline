import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldAlert, Terminal, Cpu, Wrench, Compass } from 'lucide-react';
import { getAllBrands } from '@/lib/brands';
import { getAllArticles } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/site';
import { buildBrandItemListJsonLd, buildFaqJsonLd } from '@/lib/jsonld';
import { ChromeHeroSculpture } from '@/components/ChromeHeroSculpture';
import { InteractiveRanking } from '@/components/InteractiveRanking';
import { CouponButton } from '@/components/CouponButton';
import { AffiliateNotice } from '@/components/AffiliateNotice';
import { ScrollReveal } from '@/components/ScrollReveal';
import { JsonLd } from '@/components/JsonLd';

const HOME_FAQS = [
  {
    question: '机场推荐和梯子推荐有什么区别？',
    answer:
      '两者在中文搜索语境中常指同一类跨境网络代理服务，但用户意图略有差异：“机场推荐”更偏向关注节点线路（IPLC、中转）、订阅链接、Clash/v2ray 客户端和流量套餐的用户；“梯子推荐”则更偏向日常翻墙、手机电脑一键上手、AI 工具与流媒体使用的通用人群。本站为两个方向建立了同等权重的独立专题。',
  },
  {
    question: 'TIZI HAOYONG 的六大品牌排名依据是什么？',
    answer:
      '当前排名采用固定编辑推荐顺序，并公开展示了各品牌的月付原价、月流量额度与每 GB 折合成本（例如光年梯 18 元/120GB 折合 0.15 元/GB）。对于尚未完成独立实测的线路延迟、晚高峰丢包与解锁数据，本站均明确标注“待实测”，绝不虚构测速结果。',
  },
  {
    question: '新手第一次选择机场或梯子，应该买月付还是年付？',
    answer:
      '强烈建议优先选择月付套餐。不同地区的宽带运营商（电信、联通、移动）对同一家服务的连接体验可能存在明显差异，先通过月付（配合本站整理的专属优惠码）在自己常用设备和晚高峰时段实测，再决定是否长期续费。',
  },
  {
    question: '使用本站的优惠码和推广链接会让我多花钱吗？',
    answer:
      '不会。通过本站链接注册可能为本站带来推广佣金，但不会增加您的支付价格；使用对应品牌的专属优惠码（如 GNT80、JLY888 等）通常可享受官方折扣，具体结算金额以品牌官网为准。',
  },
];

const SCENARIOS = [
  { code: 'SC-01', title: '追求每 GB 最低成本', desc: '每月流量 80GB–120GB，优先看 18 元档大流量方案', target: '/brands/guangnianti/', label: '查看光年梯（0.15元/GB）' },
  { code: 'SC-02', title: '均衡 100GB 日常主力', desc: '办公、网页、常规影音兼顾，月付 18 元标准档位', target: '/brands/jilianyun/', label: '查看极连云（0.18元/GB）' },
  { code: 'SC-03', title: '15元低门槛新手/备用', desc: '轻度查资料、收发邮件或作为第二备用订阅', target: '/pricing/', label: '对比 15 元入门档' },
  { code: 'SC-04', title: 'AI 工具与开发办公', desc: 'ChatGPT、Claude、Gemini 使用指南与客户端配置', target: '/ai-tutorials/', label: '进入 AI 教程中心' },
];

export default async function HomePage() {
  const brands = getAllBrands();
  const articles = await getAllArticles();
  const primaryBrand = brands[0];

  const reviews = articles.filter((a) => a.frontmatter.category === 'reviews').slice(0, 6);
  const knowledgeArticles = articles.filter((a) => a.frontmatter.category === 'knowledge').slice(0, 4);
  const aiArticles = articles.filter((a) => a.frontmatter.category === 'ai-tutorials').slice(0, 4);
  const clientArticles = articles.filter((a) => a.frontmatter.category === 'clients').slice(0, 4);
  const troubleArticles = articles.filter((a) => a.frontmatter.category === 'troubleshooting').slice(0, 4);
  const latestUpdates = articles.slice(0, 6);

  return (
    <div className="bg-[#08090B]">
      <JsonLd data={buildBrandItemListJsonLd('TIZI HAOYONG 收录品牌推荐榜', brands)} />
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />

      {/* 01. CHROME NOIR HERO */}
      <section className="relative border-b border-[#C7CCD2]/15 industrial-grid">
        <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3 border border-[#C7CCD2]/20 bg-[#17191D]/90 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-[#C7CCD2]">
                <span>NO.00 // PREMIUM CHROME NOIR</span>
                <span className="text-[#858B93]">|</span>
                <span>TIZIHAOYONG.ONLINE</span>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-sm tracking-[0.3em] text-[#858B93] uppercase">
                  TIZI HAOYONG · 梯子好用
                </p>
                <h1 className="text-chrome text-3xl font-bold tracking-tight sm:text-5xl lg:text-[52px] leading-[1.15]">
                  机场推荐：2026稳定机场、性价比机场与选择指南
                </h1>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-[#C7CCD2] sm:text-lg">
                本站是一份面向中文用户的2026机场推荐指南，系统整理稳定机场选择标准、性价比机场对比、机场品牌评测、机场套餐对比、线路类型分析与 Clash/小火箭客户端兼容知识，拒绝虚构测速与营销话术。
              </p>

              {/* 02. DUAL CORE ENTRY POINTS (Equal Strategic Weight) */}
              <div className="grid gap-4 pt-3 sm:grid-cols-2">
                <Link
                  href="/airport-recommend/"
                  className="metallic-sweep chrome-plate group flex flex-col justify-between p-5 transition-colors hover:border-[#F0F2F4]/60"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#858B93]">
                    <span>01 / AIRPORT RECOMMENDATION</span>
                    <ArrowRight className="h-4 w-4 text-[#C7CCD2] transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="mt-4">
                    <div className="text-xl font-semibold text-[#F0F2F4]">机场推荐核心专题</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#858B93]">
                      面向关注订阅节点、IPLC/中转架构、Clash 客户端与大流量性价比的用户
                    </p>
                  </div>
                </Link>

                <Link
                  href="/ladder-recommend/"
                  className="metallic-sweep chrome-plate group flex flex-col justify-between p-5 transition-colors hover:border-[#F0F2F4]/60"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#858B93]">
                    <span>02 / LADDER RECOMMENDATION</span>
                    <ArrowRight className="h-4 w-4 text-[#C7CCD2] transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="mt-4">
                    <div className="text-xl font-semibold text-[#F0F2F4]">梯子推荐核心专题</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#858B93]">
                      面向手机/电脑多设备日常使用、AI 工具访问与新手低门槛上手的用户
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ChromeHeroSculpture />
            </div>
          </div>
        </div>
      </section>

      {/* 03. EDITORIAL PRIMARY BRAND SPOTLIGHT */}
      <section className="border-b border-[#C7CCD2]/15 bg-[#0C0E11]">
        <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
          <ScrollReveal>
            <div className="chrome-surface grid gap-8 p-6 lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="border border-[#F0F2F4] bg-[#F0F2F4] px-2 py-0.5 font-bold text-[#08090B]">
                    RANK 01 · PRIMARY
                  </span>
                  <span className="text-[#858B93]">编辑部核心主推品牌</span>
                </div>
                <h2 className="text-3xl font-bold text-[#F0F2F4]">
                  {primaryBrand.name} <span className="font-mono text-lg font-normal text-[#858B93]">/ {primaryBrand.englishName}</span>
                </h2>
                <p className="text-sm leading-relaxed text-[#C7CCD2]">{primaryBrand.summary}</p>
                <p className="text-xs leading-relaxed text-[#858B93]">
                  推荐依据：{primaryBrand.editorialRankReason}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <CouponButton code={primaryBrand.couponCode} brandName={primaryBrand.name} />
                  <a
                    href={primaryBrand.affiliateUrl}
                    target="_blank"
                    rel={SITE_CONFIG.affiliateLinkRel}
                    className="metallic-sweep inline-flex items-center gap-1.5 border border-[#F0F2F4] bg-[#F0F2F4] px-5 py-2 text-xs font-semibold text-[#08090B] hover:bg-[#C7CCD2]"
                  >
                    <span>前往光年梯官网</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href={primaryBrand.reviewUrl}
                    className="border border-[#C7CCD2]/25 px-4 py-2 text-xs text-[#C7CCD2] hover:border-[#F0F2F4] hover:text-[#F0F2F4]"
                  >
                    阅读完整深度评测
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3 border-t border-[#C7CCD2]/12 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <div className="border border-[#C7CCD2]/12 bg-[#14161A] p-4">
                  <div className="font-mono text-[10px] text-[#858B93]">月付原价</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-[#F0F2F4]">¥{primaryBrand.priceCny}</div>
                  <div className="mt-1 text-[11px] text-[#858B93]">低门槛月付周期</div>
                </div>
                <div className="border border-[#C7CCD2]/12 bg-[#14161A] p-4">
                  <div className="font-mono text-[10px] text-[#858B93]">每月流量</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-[#F0F2F4]">{primaryBrand.monthlyTrafficGb}GB</div>
                  <div className="mt-1 text-[11px] text-[#858B93]">六大品牌最高额度</div>
                </div>
                <div className="border border-[#C7CCD2]/12 bg-[#14161A] p-4">
                  <div className="font-mono text-[10px] text-[#858B93]">单位流量成本</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-[#C7CCD2]">¥{primaryBrand.pricePerGb.toFixed(2)}</div>
                  <div className="mt-1 text-[11px] text-[#858B93]">每 GB 公开基准价</div>
                </div>
                <div className="border border-[#C7CCD2]/12 bg-[#14161A] p-4">
                  <div className="font-mono text-[10px] text-[#858B93]">资料完整度</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-[#C7CCD2]">{primaryBrand.completeness}%</div>
                  <div className="mt-1 text-[11px] text-[#858B93]">实测曲线持续更新</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 04. SIX BRANDS INTERACTIVE SHOWCASE */}
      <section className="border-b border-[#C7CCD2]/15">
        <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">04 // BRAND ARCHIVE</div>
              <h2 className="mt-1 text-2xl font-bold text-[#F0F2F4]">2026机场推荐与品牌选择指南（共 {brands.length} 家 · 持续更新）</h2>
            </div>
            <Link href="/brands/" className="inline-flex items-center gap-1 text-xs text-[#C7CCD2] hover:text-[#F0F2F4]">
              <span>进入完整品牌档案库</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {brands.map((brand) => (
              <div key={brand.id} className="chrome-plate flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#858B93]">NO.0{brand.rank} · {brand.tier}</span>
                    <span className="font-mono text-xs text-[#C7CCD2]">¥{brand.pricePerGb.toFixed(2)}/GB</span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between">
                    <Link href={`/brands/${brand.slug}/`} className="text-xl font-bold text-[#F0F2F4] hover:underline">
                      {brand.name}
                    </Link>
                    <span className="font-mono text-sm text-[#F0F2F4]">
                      ¥{brand.priceCny}/月 · {brand.monthlyTrafficGb}GB
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#858B93]">{brand.summary}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#C7CCD2]/12 pt-4">
                  <CouponButton code={brand.couponCode} brandName={brand.name} compact />
                  <div className="flex items-center gap-2">
                    <Link href={brand.reviewUrl} className="text-xs text-[#C7CCD2] hover:text-[#F0F2F4]">
                      评测
                    </Link>
                    <a
                      href={brand.affiliateUrl}
                      target="_blank"
                      rel={SITE_CONFIG.affiliateLinkRel}
                      className="inline-flex items-center gap-1 border border-[#C7CCD2]/35 px-2.5 py-1 text-xs text-[#F0F2F4] hover:bg-[#F0F2F4] hover:text-[#08090B]"
                    >
                      <span>官网</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 & 06. AIRPORT & LADDER RANKINGS */}
      <section className="border-b border-[#C7CCD2]/15 bg-[#0C0E11]">
        <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8 space-y-16">
          <ScrollReveal>
            <InteractiveRanking brands={brands} heading="05. 机场推荐综合排行榜" mode="airport" />
          </ScrollReveal>
          <div className="precision-rule" />
          <ScrollReveal>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-3">
                <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">06 // LADDER RANKING</div>
                <h2 className="text-2xl font-bold text-[#F0F2F4]">梯子推荐综合排行榜</h2>
                <p className="text-sm leading-relaxed text-[#C7CCD2]">
                  针对手机（iOS / Android）与电脑（Windows / Mac）日常用户，梯子排行榜以“低试错月付门槛 + 清晰流量额度 + 通用客户端支持”为核心维度，与机场排行榜保持统一客观基准。
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/ladder-ranking/"
                    className="border border-[#F0F2F4] bg-[#F0F2F4] px-4 py-2 text-xs font-semibold text-[#08090B] hover:bg-[#C7CCD2]"
                  >
                    查看完整梯子排行榜
                  </Link>
                  <Link
                    href="/ladder-recommend/"
                    className="border border-[#C7CCD2]/25 px-4 py-2 text-xs text-[#C7CCD2] hover:text-[#F0F2F4]"
                  >
                    进入梯子推荐专题
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 overflow-x-auto border border-[#C7CCD2]/15 bg-[#08090B]">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#C7CCD2]/15 bg-[#17191D] font-mono text-[#C7CCD2]">
                    <tr>
                      <th className="px-4 py-3">排名</th>
                      <th className="px-4 py-3">品牌</th>
                      <th className="px-4 py-3">月付原价</th>
                      <th className="px-4 py-3">月流量</th>
                      <th className="px-4 py-3">每GB单价</th>
                      <th className="px-4 py-3">优惠码</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C7CCD2]/10">
                    {brands.map((b) => (
                      <tr key={b.id} className="hover:bg-[#17191D]/60">
                        <td className="px-4 py-3 font-mono text-[#858B93]">0{b.rank}</td>
                        <td className="px-4 py-3 font-semibold text-[#F0F2F4]">
                          <Link href={`/brands/${b.slug}/`} className="hover:underline">{b.name}</Link>
                        </td>
                        <td className="px-4 py-3 font-mono">¥{b.priceCny}/月</td>
                        <td className="px-4 py-3 font-mono">{b.monthlyTrafficGb}GB</td>
                        <td className="px-4 py-3 font-mono text-[#C7CCD2]">¥{b.pricePerGb.toFixed(2)}</td>
                        <td className="px-4 py-3 font-mono text-[#F0F2F4]">{b.couponCode}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 07. PRICING COMPARISON MATRIX (Horizontal Interactive) */}
      <section className="border-b border-[#C7CCD2]/15">
        <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">07 // PRICING MATRIX</div>
              <h2 className="mt-1 text-2xl font-bold text-[#F0F2F4]">机场套餐价格与流量怎么比较？</h2>
            </div>
            <Link href="/pricing/" className="inline-flex items-center gap-1 text-xs text-[#C7CCD2] hover:text-[#F0F2F4]">
              <span>进入套餐研究与价格中心</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="flex gap-3">
              {brands.map((b) => {
                const maxTraffic = Math.max(...brands.map((x) => x.monthlyTrafficGb), 120);
                const barWidth = Math.min(100, Math.round((b.monthlyTrafficGb / maxTraffic) * 100));
                return (
                  <div key={b.id} className="w-[220px] shrink-0 border border-[#C7CCD2]/15 bg-[#111317] p-4 flex flex-col justify-between">
                    <div>
                      <div className="font-mono text-[10px] text-[#858B93]">0{b.rank} // {b.tier}</div>
                      <div className="mt-1 text-base font-bold text-[#F0F2F4]">{b.name}</div>
                      <div className="mt-3 font-mono text-2xl font-bold text-[#F0F2F4]">
                        ¥{b.priceCny}<span className="text-xs font-normal text-[#858B93]">/月</span>
                      </div>
                      <div className="mt-3">
                        <div className="flex justify-between font-mono text-[11px] text-[#C7CCD2]">
                          <span>{b.monthlyTrafficGb}GB</span>
                          <span>¥{b.pricePerGb.toFixed(2)}/GB</span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full bg-[#24272D]">
                          <div className="h-full bg-[#C7CCD2]" style={{ width: `${barWidth}%` }} />
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#C7CCD2]/10 flex flex-col gap-2">
                      <CouponButton code={b.couponCode} brandName={b.name} compact />
                      <a
                        href={b.affiliateUrl}
                        target="_blank"
                        rel={SITE_CONFIG.affiliateLinkRel}
                        className="text-center border border-[#C7CCD2]/30 py-1.5 text-xs text-[#F0F2F4] hover:bg-[#F0F2F4] hover:text-[#08090B]"
                      >
                        前往核验套餐
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 08. QUICK SELECTION BY SCENARIO */}
      <section className="border-b border-[#C7CCD2]/15 bg-[#0C0E11]">
        <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
          <div className="mb-8">
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">08 // SCENARIO ROUTING</div>
            <h2 className="mt-1 text-2xl font-bold text-[#F0F2F4]">按使用需求快速选择</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCENARIOS.map((sc) => (
              <Link
                key={sc.code}
                href={sc.target}
                className="group border border-[#C7CCD2]/15 bg-[#121418] p-5 transition-colors hover:border-[#C7CCD2]/50"
              >
                <div className="font-mono text-[11px] text-[#858B93]">{sc.code}</div>
                <div className="mt-2 text-base font-semibold text-[#F0F2F4]">{sc.title}</div>
                <p className="mt-2 text-xs leading-relaxed text-[#858B93]">{sc.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs text-[#C7CCD2] group-hover:text-[#F0F2F4]">
                  <span>{sc.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 09 & 10. LATEST DEEP REVIEWS & BRAND COMPARISONS */}
      <section className="border-b border-[#C7CCD2]/15">
        <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-6 flex items-end justify-between">
                <div>
                  <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">09 // DEEP REVIEWS</div>
                  <h2 className="mt-1 text-2xl font-bold text-[#F0F2F4]">品牌深度评测</h2>
                </div>
                <Link href="/reviews/" className="text-xs text-[#C7CCD2] hover:text-[#F0F2F4]">
                  全部评测 →
                </Link>
              </div>
              <div className="divide-y divide-[#C7CCD2]/12 border border-[#C7CCD2]/15 bg-[#0D0F12]">
                {reviews.map((rev) => (
                  <Link
                    key={rev.frontmatter.slug}
                    href={rev.url}
                    className="flex flex-col gap-2 p-5 transition-colors hover:bg-[#17191D] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="text-base font-semibold text-[#F0F2F4]">{rev.frontmatter.title}</div>
                      <p className="mt-1 text-xs text-[#858B93] line-clamp-2">{rev.frontmatter.description}</p>
                    </div>
                    <div className="shrink-0 font-mono text-[11px] text-[#858B93]">
                      {rev.chineseCharCount} 字 · {rev.frontmatter.updatedDate}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">10 // COMPARISONS</div>
                <h2 className="mt-1 text-2xl font-bold text-[#F0F2F4]">热门横向对比</h2>
              </div>
              <div className="space-y-3">
                {[
                  { title: '光年梯 vs 极连云：18元档 120GB 与 100GB 怎么选？', href: '/pricing/' },
                  { title: '快狸 vs 速界 vs 可信云：15元入门档流量与单价对比', href: '/pricing/' },
                  { title: '机场和 VPN 有什么区别？协议、路由与适用场景对比', href: '/airport-vs-vpn/' },
                  { title: '机场和 VPS 自建有什么区别？长期成本与维护难度分析', href: '/articles/airport-vs-vps/' },
                  { title: 'IPLC 专线与普通中转线路的核心差异', href: '/articles/iplc-vs-relay/' },
                ].map((cmp) => (
                  <Link
                    key={cmp.title}
                    href={cmp.href}
                    className="block border border-[#C7CCD2]/15 bg-[#121418] p-4 text-xs font-medium text-[#C7CCD2] transition-colors hover:border-[#C7CCD2]/45 hover:text-[#F0F2F4]"
                  >
                    {cmp.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11, 12, 13, 14. KNOWLEDGE / AI / CLIENTS / TROUBLESHOOTING HUB */}
      <section className="border-b border-[#C7CCD2]/15 bg-[#0C0E11]">
        <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {/* 11. Network Knowledge */}
            <div className="border border-[#C7CCD2]/15 bg-[#08090B] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-[#C7CCD2]">
                  <Compass className="h-4 w-4" />
                  <span>11 // 网络百科</span>
                </div>
                <Link href="/knowledge/" className="text-xs text-[#858B93] hover:text-[#F0F2F4]">全部 →</Link>
              </div>
              <ul className="mt-4 divide-y divide-[#C7CCD2]/10">
                {knowledgeArticles.map((art) => (
                  <li key={art.frontmatter.slug} className="py-3">
                    <Link href={art.url} className="text-sm font-medium text-[#F0F2F4] hover:underline">
                      {art.frontmatter.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 12. AI Tutorials */}
            <div className="border border-[#C7CCD2]/15 bg-[#08090B] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-[#C7CCD2]">
                  <Cpu className="h-4 w-4" />
                  <span>12 // AI 教程中心</span>
                </div>
                <Link href="/ai-tutorials/" className="text-xs text-[#858B93] hover:text-[#F0F2F4]">全部 →</Link>
              </div>
              <ul className="mt-4 divide-y divide-[#C7CCD2]/10">
                {aiArticles.map((art) => (
                  <li key={art.frontmatter.slug} className="py-3">
                    <Link href={art.url} className="text-sm font-medium text-[#F0F2F4] hover:underline">
                      {art.frontmatter.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 13. Clients */}
            <div className="border border-[#C7CCD2]/15 bg-[#08090B] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-[#C7CCD2]">
                  <Terminal className="h-4 w-4" />
                  <span>13 // 客户端知识库</span>
                </div>
                <Link href="/clients/" className="text-xs text-[#858B93] hover:text-[#F0F2F4]">全部 →</Link>
              </div>
              <ul className="mt-4 divide-y divide-[#C7CCD2]/10">
                {clientArticles.map((art) => (
                  <li key={art.frontmatter.slug} className="py-3">
                    <Link href={art.url} className="text-sm font-medium text-[#F0F2F4] hover:underline">
                      {art.frontmatter.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 14. Troubleshooting */}
            <div className="border border-[#C7CCD2]/15 bg-[#08090B] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-[#C7CCD2]">
                  <Wrench className="h-4 w-4" />
                  <span>14 // 网络故障排查</span>
                </div>
                <Link href="/troubleshooting/" className="text-xs text-[#858B93] hover:text-[#F0F2F4]">全部 →</Link>
              </div>
              <ul className="mt-4 divide-y divide-[#C7CCD2]/10">
                {troubleArticles.map((art) => (
                  <li key={art.frontmatter.slug} className="py-3">
                    <Link href={art.url} className="text-sm font-medium text-[#F0F2F4] hover:underline">
                      {art.frontmatter.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 15 & 16. BEGINNER GUIDE & METHODOLOGY */}
      <section className="border-b border-[#C7CCD2]/15">
        <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="chrome-surface p-7 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">15 // BEGINNER ONBOARDING</div>
              <h2 className="text-2xl font-bold text-[#F0F2F4]">新手入门完整路径</h2>
              <p className="text-sm leading-relaxed text-[#C7CCD2]">
                第一次接触订阅链接与代理客户端？按照“理解概念 → 选定月付套餐 → 安装对应系统客户端 → 导入订阅与规则分流”四个步骤，10 分钟内完成稳定配置。
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/beginner-guide/" className="border border-[#F0F2F4] bg-[#F0F2F4] px-4 py-2 text-xs font-semibold text-[#08090B]">
                  进入新手指南
                </Link>
                <Link href="/articles/airport-beginner-guide/" className="border border-[#C7CCD2]/25 px-4 py-2 text-xs text-[#C7CCD2] hover:text-[#F0F2F4]">
                  机场新手选择指南
                </Link>
              </div>
            </div>

            <div className="chrome-surface p-7 space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#858B93]">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>16 // EDITORIAL METHODOLOGY</span>
              </div>
              <h2 className="text-2xl font-bold text-[#F0F2F4]">透明评测与排名方法论</h2>
              <p className="text-sm leading-relaxed text-[#C7CCD2]">
                我们严格区分“可核验公开事实（价格、流量、优惠码）”与“待实测动态指标（晚高峰速度、延迟、解锁）”。绝不伪造测速截图、绝不生成虚假用户评分。
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/methodology/" className="border border-[#C7CCD2]/35 px-4 py-2 text-xs text-[#F0F2F4] hover:bg-[#17191D]">
                  阅读完整方法论
                </Link>
                <Link href="/disclosure/" className="border border-[#C7CCD2]/20 px-4 py-2 text-xs text-[#858B93] hover:text-[#F0F2F4]">
                  推广披露声明
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 17 & 18. FAQ & LATEST UPDATES */}
      <section className="border-b border-[#C7CCD2]/15 bg-[#0C0E11]">
        <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">17 // FAQ</div>
              <h2 className="text-2xl font-bold text-[#F0F2F4]">机场推荐常见问题</h2>
              <div className="divide-y divide-[#C7CCD2]/12 border border-[#C7CCD2]/15 bg-[#08090B]">
                {HOME_FAQS.map((faq) => (
                  <div key={faq.question} className="p-5">
                    <h3 className="text-sm font-semibold text-[#F0F2F4]">{faq.question}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#858B93]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#858B93]">18 // CHANGELOG & UPDATES</div>
              <h2 className="text-2xl font-bold text-[#F0F2F4]">最新更新内容</h2>
              <div className="divide-y divide-[#C7CCD2]/12 border border-[#C7CCD2]/15 bg-[#08090B]">
                {latestUpdates.map((item) => (
                  <Link
                    key={item.frontmatter.slug}
                    href={item.url}
                    className="flex items-center justify-between gap-4 p-4 text-xs hover:bg-[#17191D]"
                  >
                    <span className="font-medium text-[#F0F2F4] line-clamp-1">{item.frontmatter.title}</span>
                    <span className="shrink-0 font-mono text-[11px] text-[#858B93]">{item.frontmatter.updatedDate}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 19. BOTTOM COMMERCIAL CONVERSION */}
      <section className="bg-[#08090B]">
        <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
          <div className="chrome-surface p-8 lg:p-12 text-center space-y-5">
            <div className="font-mono text-[11px] tracking-[0.25em] text-[#858B93]">
              19 // READY TO CHOOSE · TIZI HAOYONG
            </div>
            <h2 className="text-chrome text-2xl font-bold sm:text-3xl">
              从透明数据出发，选择更稳妥的月付网络方案
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-[#C7CCD2]">
              无论你正在寻找大流量主力机场，还是低门槛入门梯子，建议先对比六大品牌公开价格与流量额度，配合专属优惠码按月实测。
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/airport-recommend/"
                className="metallic-sweep border border-[#F0F2F4] bg-[#F0F2F4] px-6 py-2.5 text-xs font-semibold text-[#08090B]"
              >
                进入机场推荐专题
              </Link>
              <Link
                href="/ladder-recommend/"
                className="border border-[#C7CCD2]/40 bg-[#17191D] px-6 py-2.5 text-xs font-semibold text-[#F0F2F4] hover:border-[#F0F2F4]"
              >
                进入梯子推荐专题
              </Link>
              <Link
                href="/pricing/"
                className="border border-[#C7CCD2]/20 px-6 py-2.5 text-xs text-[#C7CCD2] hover:text-[#F0F2F4]"
              >
                对比全部套餐价格
              </Link>
            </div>
            <AffiliateNotice className="mx-auto max-w-3xl text-left mt-6" />
          </div>
        </div>
      </section>
    </div>
  );
}
