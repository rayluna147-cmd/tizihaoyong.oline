'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import navigationData from '@data/navigation.json';
import { SearchModal } from './SearchModal';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#C7CCD2]/15 bg-[#08090B]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 lg:px-8">
          {/* Brand Mark */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="flex h-8 w-8 items-center justify-center border border-[#C7CCD2]/40 bg-[#17191D] font-mono text-xs font-bold text-[#F0F2F4] transition-colors group-hover:border-[#F0F2F4]">
              TZ
            </div>
            <div className="leading-tight">
              <div className="font-mono text-xs font-semibold tracking-[0.22em] text-[#F0F2F4]">
                TIZI HAOYONG
              </div>
              <div className="text-[11px] text-[#858B93]">梯子好用 · 银黑工业版</div>
            </div>
          </Link>

          {/* Desktop 10-item Primary Nav */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="主导航">
            {navigationData.primaryNav.map((item) => {
              const hasChildren = 'children' in item && Array.isArray(item.children);
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => hasChildren && setActiveDropdown(item.href)}
                  onMouseLeave={() => hasChildren && setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-[#C7CCD2] transition-colors hover:text-[#F0F2F4]"
                  >
                    <span>{item.label}</span>
                    {hasChildren && <ChevronDown className="h-3 w-3 text-[#858B93]" />}
                  </Link>

                  {hasChildren && activeDropdown === item.href && (
                    <div className="absolute left-0 top-full w-72 border border-[#C7CCD2]/20 bg-[#0E1013] p-2 shadow-2xl">
                      {item.children!.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block px-3 py-2.5 transition-colors hover:bg-[#17191D]"
                        >
                          <div className="text-xs font-semibold text-[#F0F2F4]">{sub.label}</div>
                          <div className="mt-0.5 text-[11px] text-[#858B93]">{sub.desc}</div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="打开全站搜索"
              className="inline-flex items-center gap-2 border border-[#C7CCD2]/20 bg-[#17191D] px-3 py-1.5 text-xs text-[#C7CCD2] transition-colors hover:border-[#C7CCD2]/50 hover:text-[#F0F2F4] cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">搜索</span>
              <kbd className="hidden md:inline border border-[#C7CCD2]/20 px-1 py-0.5 font-mono text-[10px] text-[#858B93]">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="切换移动端菜单"
              className="xl:hidden inline-flex h-9 w-9 items-center justify-center border border-[#C7CCD2]/20 bg-[#17191D] text-[#F0F2F4] cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#C7CCD2]/15 bg-[#08090B] px-4 py-4">
            <nav className="grid grid-cols-2 gap-2" aria-label="移动端导航">
              {navigationData.primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border border-[#C7CCD2]/12 bg-[#17191D]/70 px-3 py-2.5 text-sm text-[#F0F2F4]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-[#858B93]">{item.code}</span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
