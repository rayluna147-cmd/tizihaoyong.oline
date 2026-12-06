import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 页面未找到',
  description: '您访问的页面不存在或已移动，请返回 TIZI HAOYONG（梯子好用）首页或机场推荐专题。',
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-[800px] flex-col items-center justify-center px-4 text-center space-y-6">
      <div className="font-mono text-xs tracking-[0.28em] text-[#858B93]">ERROR // 404 NOT FOUND</div>
      <h1 className="text-chrome text-5xl font-bold sm:text-6xl">页面未找到</h1>
      <p className="max-w-md text-sm text-[#858B93]">
        您访问的链接可能已移动或不存在。您可以返回首页，或直接进入机场推荐、梯子推荐与品牌档案库。
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="border border-[#F0F2F4] bg-[#F0F2F4] px-5 py-2 text-xs font-semibold text-[#08090B]">
          返回首页
        </Link>
        <Link href="/airport-recommend/" className="border border-[#C7CCD2]/30 px-5 py-2 text-xs text-[#F0F2F4]">
          机场推荐
        </Link>
        <Link href="/ladder-recommend/" className="border border-[#C7CCD2]/30 px-5 py-2 text-xs text-[#F0F2F4]">
          梯子推荐
        </Link>
      </div>
    </div>
  );
}
