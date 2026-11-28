import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticlesByCategory } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '客户端知识库：Windows / macOS / Android / iOS 代理客户端教程与下载指南',
  description:
    'TIZI HAOYONG 客户端知识库：覆盖 Clash Verge Rev、v2rayN、Hiddify、Stash、Surge、v2rayNG、FlClash、Shadowrocket、Quantumult X 的安装、订阅导入与协议兼容说明。',
  alternates: { canonical: `${SITE_CONFIG.domain}/clients/` },
};

const CLIENT_GROUPS = [
  {
    os: 'WINDOWS',
    items: [
      { name: 'Clash Verge Rev', desc: '基于 Mihomo 内核的现代跨平台桌面客户端，规则分流与 TUN 模式完善。', repo: 'https://github.com/clash-verge-rev/clash-verge-rev' },
      { name: 'v2rayN', desc: '老牌 Windows 代理客户端，支持 Xray / sing-box / Mihomo 多核心切换。', repo: 'https://github.com/2dust/v2rayN' },
      { name: 'Hiddify', desc: '基于 sing-box 的开源跨平台客户端，界面简洁，适合新手。', repo: 'https://github.com/hiddify/hiddify-app' },
    ],
  },
  {
    os: 'MACOS',
    items: [
      { name: 'Clash Verge Rev', desc: '原生支持 Apple Silicon 与 Intel Mac，免费开源。', repo: 'https://github.com/clash-verge-rev/clash-verge-rev' },
      { name: 'Stash', desc: 'iOS 与 macOS 生态原生 Clash 规则客户端，付费买断。', repo: 'https://stash.ws/' },
      { name: 'Surge', desc: '专业级网络调试与代理工具，适合重度开发者与进阶用户。', repo: 'https://nssurge.com/' },
    ],
  },
  {
    os: 'ANDROID',
    items: [
      { name: 'v2rayNG', desc: 'Android 端最常用的轻量开源客户端，支持 Xray 协议族。', repo: 'https://github.com/2dust/v2rayNG' },
      { name: 'FlClash', desc: '基于 Flutter 与 ClashMeta 内核的多平台开源客户端，界面现代。', repo: 'https://github.com/chen08209/FlClash' },
      { name: 'Hiddify', desc: '支持 sing-box 协议，适合需要单一 App 跨设备体验的用户。', repo: 'https://github.com/hiddify/hiddify-app' },
    ],
  },
  {
    os: 'IOS / IPADOS',
    items: [
      { name: 'Shadowrocket（小火箭）', desc: 'iOS 最普及的轻量代理工具，需非中国区 Apple ID 在 App Store 购买。', repo: 'https://apps.apple.com/app/shadowrocket/id932747118' },
      { name: 'Quantumult X', desc: '支持强大脚本重写与策略组配置的高阶 iOS 工具。', repo: 'https://apps.apple.com/app/quantumult-x/id1443988620' },
      { name: 'Stash', desc: '原生兼容 Clash YAML 配置文件的 iOS 客户端。', repo: 'https://apps.apple.com/app/stash/id1596063349' },
    ],
  },
];

export default async function ClientsPage() {
  const articles = await getArticlesByCategory('clients');

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-12">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '客户端知识库', url: '/clients/' },
        ])}
      />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">CLIENTS DIRECTORY // MULTI-OS</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">代理客户端知识库</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#C7CCD2]">
          注意：不同客户端支持的底层内核与协议格式存在差异，请务必根据服务商提供的订阅类型选择对应客户端，切勿假设所有订阅在所有软件中均可直接导入。
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {CLIENT_GROUPS.map((group) => (
          <div key={group.os} className="border border-[#C7CCD2]/15 bg-[#0D0F12] p-6 space-y-4">
            <div className="font-mono text-xs font-bold tracking-[0.2em] text-[#F0F2F4] border-b border-[#C7CCD2]/12 pb-3">
              {group.os}
            </div>
            <div className="space-y-4">
              {group.items.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#F0F2F4]">{item.name}</span>
                    <a
                      href={item.repo}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="font-mono text-[11px] text-[#858B93] hover:text-[#F0F2F4] underline"
                    >
                      官方地址 ↗
                    </a>
                  </div>
                  <p className="text-xs text-[#858B93]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#F0F2F4]">客户端实操教程</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {articles.map((art) => (
            <Link
              key={art.frontmatter.slug}
              href={art.url}
              className="chrome-plate block p-5 hover:border-[#C7CCD2]/50"
            >
              <div className="font-mono text-[11px] text-[#858B93]">{art.frontmatter.updatedDate} · {art.chineseCharCount} 字</div>
              <div className="mt-2 text-base font-semibold text-[#F0F2F4]">{art.frontmatter.title}</div>
              <p className="mt-1.5 text-xs text-[#858B93]">{art.frontmatter.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
