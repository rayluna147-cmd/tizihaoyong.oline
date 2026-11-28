import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticlesByCategory } from '@/lib/content';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'AI 教程中心：ChatGPT、Claude、Gemini 使用指南与效率实践',
  description:
    'TIZI HAOYONG AI 教程中心：以真实生产力需求为核心，提供 ChatGPT 入门、Claude 与 Gemini 对比、提示词写作与 AI 工具使用指南。',
  alternates: { canonical: `${SITE_CONFIG.domain}/ai-tutorials/` },
};

export default async function AiTutorialsPage() {
  const articles = await getArticlesByCategory('ai-tutorials');

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: 'AI教程中心', url: '/ai-tutorials/' },
        ])}
      />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">AI KNOWLEDGE CLUSTER</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">AI 教程中心</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#C7CCD2]">
          围绕 ChatGPT、Claude、Gemini 等主流生成式 AI 工具的实际使用场景，整理注册流程、提示词方法、编程办公技巧与常见网络环境排查。
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {articles.map((art) => (
          <Link
            key={art.frontmatter.slug}
            href={art.url}
            className="chrome-plate block p-6 hover:border-[#C7CCD2]/50"
          >
            <div className="font-mono text-[11px] text-[#858B93]">AI GUIDE · {art.frontmatter.updatedDate}</div>
            <h2 className="mt-2 text-xl font-bold text-[#F0F2F4]">{art.frontmatter.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#858B93]">{art.frontmatter.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
