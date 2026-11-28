import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticlesByCategory } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '网络故障排查中心：连上打不开网页、订阅失败、晚高峰慢解决方案',
  description:
    'TIZI HAOYONG 故障排查中心：按“问题表现 → 常见原因 → 检查步骤 → 解决方案”结构，系统解决机场连接后打不开网页、订阅更新失败、晚高峰卡顿与 DNS/TUN 异常。',
  alternates: { canonical: `${SITE_CONFIG.domain}/troubleshooting/` },
};

export default async function TroubleshootingPage() {
  const articles = await getArticlesByCategory('troubleshooting');

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '故障排查中心', url: '/troubleshooting/' },
        ])}
      />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">DIAGNOSTICS // TROUBLESHOOTING</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">网络故障排查中心</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#C7CCD2]">
          每篇排查文档均采用标准化工程诊断流程：问题表现 → 常见原因 → 检查步骤 → 解决方案 → 仍无法解决怎么办。
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {articles.map((art) => (
          <Link
            key={art.frontmatter.slug}
            href={art.url}
            className="chrome-plate block p-6 hover:border-[#C7CCD2]/50"
          >
            <div className="font-mono text-[11px] text-[#858B93]">DIAGNOSTIC · {art.frontmatter.updatedDate}</div>
            <h2 className="mt-2 text-lg font-bold text-[#F0F2F4]">{art.frontmatter.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#858B93]">{art.frontmatter.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
