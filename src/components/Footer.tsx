import Link from 'next/link';
import navigationData from '@data/navigation.json';
import { SITE_CONFIG } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-[#C7CCD2]/15 bg-[#08090B] text-[#C7CCD2]">
      <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center border border-[#C7CCD2]/40 bg-[#17191D] font-mono text-xs font-bold text-[#F0F2F4]">
                TZ
              </div>
              <div>
                <div className="font-mono text-sm font-semibold tracking-[0.2em] text-[#F0F2F4]">
                  {SITE_CONFIG.name}
                </div>
                <div className="text-xs text-[#858B93]">{SITE_CONFIG.chineseName} · tizihaoyong.online</div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#858B93]">
              {SITE_CONFIG.defaultDescription}
            </p>
            <div className="border border-[#C7CCD2]/15 bg-[#17191D]/60 p-3.5 text-[11px] leading-relaxed text-[#858B93]">
              <strong className="text-[#C7CCD2]">推广披露声明：</strong>
              {SITE_CONFIG.affiliateDisclosure} 本站并非所收录品牌的官方网站，亦不代表任何品牌作出服务或退款承诺。
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {navigationData.footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#F0F2F4]">
                  {group.title}
                </h3>
                <ul className="space-y-2 text-xs">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[#858B93] transition-colors hover:text-[#F0F2F4]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#C7CCD2]/12 pt-6 text-xs text-[#858B93] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.name}（{SITE_CONFIG.chineseName}）. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <Link href="/sitemap.xml" className="hover:text-[#F0F2F4]">SITEMAP</Link>
            <Link href="/rss.xml" className="hover:text-[#F0F2F4]">RSS</Link>
            <Link href="/robots.txt" className="hover:text-[#F0F2F4]">ROBOTS</Link>
            <span>LAST UPDATED: {SITE_CONFIG.updatedAt}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
