'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';

interface SearchResultItem {
  url: string;
  title: string;
  excerpt: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_LINKS: SearchResultItem[] = [
  { url: '/airport-recommend/', title: '机场推荐核心专题', excerpt: '双核心专题之一：场景化机场选择指南与排行榜' },
  { url: '/ladder-recommend/', title: '梯子推荐核心专题', excerpt: '双核心专题之一：多设备与新手梯子选择指南' },
  { url: '/brands/', title: '六大品牌档案总览', excerpt: '光年梯、极连云、快狸、速界、边缘节点、可信云' },
  { url: '/pricing/', title: '套餐价格比较中心', excerpt: '月付价格、月流量额度与每 GB 成本透明对照' },
  { url: '/clients/', title: '客户端知识库', excerpt: 'Clash Verge Rev、v2rayN、Shadowrocket、v2rayNG 等教程' },
  { url: '/troubleshooting/', title: '网络故障排查中心', excerpt: '连接后打不开网页、订阅失败、晚高峰慢排查步骤' },
];

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const pagefindRef = useRef<{
    search: (q: string) => Promise<{
      results: Array<{ data: () => Promise<{ url: string; meta?: { title?: string }; excerpt?: string }> }>;
    }>;
  } | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !query.trim()) {
      setResults([]);
      return;
    }

    let cancelled = false;
    const runSearch = async () => {
      setLoading(true);
      try {
        if (!pagefindRef.current) {
          const pfPath = '/pagefind/pagefind.js';
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const pf = await (Function('p', 'return import(p)') as (p: string) => Promise<any>)(pfPath);
          if (pf?.init) await pf.init();
          pagefindRef.current = pf;
        }
        if (pagefindRef.current) {
          const res = await pagefindRef.current.search(query.trim());
          const top = await Promise.all(
            res.results.slice(0, 8).map(async (item) => {
              const data = await item.data();
              return {
                url: data.url,
                title: data.meta?.title || data.url,
                excerpt: data.excerpt || '',
              };
            })
          );
          if (!cancelled) setResults(top);
        }
      } catch {
        const q = query.trim().toLowerCase();
        const fallback = QUICK_LINKS.filter(
          (item) =>
            item.title.toLowerCase().includes(q) || item.excerpt.toLowerCase().includes(q)
        );
        if (!cancelled) setResults(fallback);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    const timer = setTimeout(runSearch, 180);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="站内全文搜索"
      onClick={onClose}
    >
      <div
        className="chrome-surface w-full max-w-2xl border border-[#C7CCD2]/25 bg-[#0E1013]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#C7CCD2]/15 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#858B93]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索机场推荐、梯子推荐、品牌名称、优惠码、客户端或故障..."
            className="w-full bg-transparent text-sm text-[#F0F2F4] placeholder-[#858B93] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭搜索"
            className="p-1 text-[#858B93] hover:text-[#F0F2F4] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {!query.trim() ? (
            <div>
              <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-[#858B93]">
                快捷入口 · QUICK INDEX
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {QUICK_LINKS.map((item) => (
                  <Link
                    key={item.url}
                    href={item.url}
                    onClick={onClose}
                    className="block border border-[#C7CCD2]/12 bg-[#17191D]/70 p-3 transition-colors hover:border-[#C7CCD2]/40 hover:bg-[#1E2127]"
                  >
                    <div className="text-sm font-medium text-[#F0F2F4]">{item.title}</div>
                    <div className="mt-1 text-xs text-[#858B93]">{item.excerpt}</div>
                  </Link>
                ))}
              </div>
            </div>
          ) : loading ? (
            <div className="py-10 text-center text-sm text-[#858B93]">正在检索全站内容...</div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#858B93]">
              未找到与「{query}」直接匹配的结果，请尝试更换关键词（如：光年梯、Clash、IPLC、ChatGPT）。
            </div>
          ) : (
            <div className="space-y-2">
              {results.map((item) => (
                <Link
                  key={item.url}
                  href={item.url}
                  onClick={onClose}
                  className="block border border-[#C7CCD2]/12 bg-[#17191D]/60 p-3.5 transition-colors hover:border-[#C7CCD2]/45 hover:bg-[#1E2127]"
                >
                  <div className="text-sm font-semibold text-[#F0F2F4]">{item.title}</div>
                  <div
                    className="mt-1 text-xs leading-relaxed text-[#858B93] [&_mark]:bg-[#C7CCD2]/25 [&_mark]:text-[#F0F2F4] [&_mark]:px-0.5"
                    dangerouslySetInnerHTML={{ __html: item.excerpt }}
                  />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#C7CCD2]/12 px-4 py-2.5 font-mono text-[11px] text-[#858B93]">
          <span>PAGEFIND STATIC SEARCH ENGINE</span>
          <span>ESC 关闭</span>
        </div>
      </div>
    </div>
  );
}
