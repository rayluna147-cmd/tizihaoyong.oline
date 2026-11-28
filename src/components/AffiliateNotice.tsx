import { SITE_CONFIG } from '@/lib/site';

export function AffiliateNotice({ className = '' }: { className?: string }) {
  return (
    <div
      className={`border border-[#C7CCD2]/18 bg-[#17191D]/70 px-4 py-3 text-xs leading-relaxed text-[#858B93] ${className}`}
    >
      <span className="font-mono text-[#C7CCD2]">DISCLOSURE // 推广披露：</span>
      {SITE_CONFIG.affiliateDisclosure}
    </div>
  );
}
