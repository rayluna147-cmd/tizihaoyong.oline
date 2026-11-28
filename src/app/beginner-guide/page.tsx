import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '新手指南：从零开始选机场、装客户端与稳定上网完整路径',
  description:
    'TIZI HAOYONG 新手入门指南：4 步带你看懂订阅链接、选择低风险月付套餐、安装 Clash/v2ray/Shadowrocket 并完成分流配置。',
  alternates: { canonical: `${SITE_CONFIG.domain}/beginner-guide/` },
};

export default function BeginnerGuidePage() {
  const steps = [
    {
      step: 'STEP 01',
      title: '理清基础概念，避免踩坑',
      desc: '先花 3 分钟了解“机场与 VPN 的区别”以及“订阅链接是什么”，明白自己买的是按月计费的节点订阅服务。',
      links: [
        { label: '机场和 VPN 有什么区别', href: '/airport-vs-vpn/' },
        { label: '机场订阅链接是什么', href: '/articles/what-is-subscription-link/' },
      ],
    },
    {
      step: 'STEP 02',
      title: '按月付原则挑选第一家服务',
      desc: '优先从 15–18 元/月的月付套餐起步，利用每 GB 成本对比与专属优惠码降低试错成本，切勿首次直接买年付。',
      links: [
        { label: '进入机场推荐专题', href: '/airport-recommend/' },
        { label: '进入梯子推荐专题', href: '/ladder-recommend/' },
      ],
    },
    {
      step: 'STEP 03',
      title: '安装对应操作系统的客户端',
      desc: 'Windows/Mac 推荐 Clash Verge Rev 或 v2rayN；Android 推荐 v2rayNG/FlClash；iPhone 推荐 Shadowrocket。',
      links: [
        { label: '客户端知识库总览', href: '/clients/' },
        { label: 'Clash Verge Rev 使用教程', href: '/articles/clash-verge-rev-guide/' },
      ],
    },
    {
      step: 'STEP 04',
      title: '导入订阅并学会基础故障排查',
      desc: '日常开启“规则模式（Rule）”，遇到打不开网页或晚高峰卡顿时，按排查清单定位系统代理或 DNS 问题。',
      links: [
        { label: '连接成功但打不开网页怎么办', href: '/articles/connected-but-no-internet/' },
        { label: '进入故障排查中心', href: '/troubleshooting/' },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '新手指南', url: '/beginner-guide/' },
        ])}
      />
      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">ONBOARDING // 4 STEPS</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">新手入门完整指南</h1>
        <p className="mt-3 text-sm text-[#C7CCD2]">
          按顺序完成以下四个阶段，即可在 Windows、Mac、Android 或 iPhone 上建立稳定、可控的跨境网络环境。
        </p>
      </div>

      <div className="space-y-4">
        {steps.map((s) => (
          <div key={s.step} className="chrome-surface p-6 space-y-3">
            <div className="font-mono text-xs text-[#858B93]">{s.step}</div>
            <h2 className="text-xl font-bold text-[#F0F2F4]">{s.title}</h2>
            <p className="text-sm text-[#C7CCD2]">{s.desc}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              {s.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="border border-[#C7CCD2]/30 px-3.5 py-1.5 text-xs text-[#F0F2F4] hover:bg-[#17191D]"
                >
                  {l.label} →
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
