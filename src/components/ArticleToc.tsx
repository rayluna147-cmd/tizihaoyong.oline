'use client';

import { useEffect, useState } from 'react';
import type { TocItem } from '@/lib/content';

export function ArticleToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '');

  useEffect(() => {
    if (!items.length) return;
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0.1 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <aside className="sticky top-24 border border-[#C7CCD2]/15 bg-[#0D0F12] p-5">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#858B93]">
        INDEX // 文章目录
      </div>
      <nav aria-label="文章目录" className="space-y-1.5">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`block border-l-2 py-1 text-xs transition-colors ${
                item.level === 3 ? 'pl-5' : 'pl-3'
              } ${
                isActive
                  ? 'border-[#F0F2F4] text-[#F0F2F4] font-medium'
                  : 'border-[#34383E] text-[#858B93] hover:text-[#C7CCD2]'
              }`}
            >
              {item.text}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
