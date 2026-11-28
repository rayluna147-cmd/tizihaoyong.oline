'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CouponButtonProps {
  code: string;
  brandName: string;
  compact?: boolean;
}

export function CouponButton({ code, brandName, compact = false }: CouponButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = code;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`复制${brandName}优惠码 ${code}`}
      className={`group inline-flex items-center gap-2 border border-[#C7CCD2]/25 bg-[#17191D] text-[#F0F2F4] transition-all hover:border-[#F0F2F4]/60 hover:bg-[#23262C] active:scale-[0.98] cursor-pointer ${
        compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
      }`}
    >
      <span className="text-[#858B93] uppercase tracking-wider">优惠码</span>
      <span className="font-mono font-semibold tracking-wider text-[#F0F2F4]">{code}</span>
      {copied ? (
        <span className="inline-flex items-center gap-1 text-[#F0F2F4]">
          <Check className="h-3.5 w-3.5" />
          <span>已复制</span>
        </span>
      ) : (
        <Copy className="h-3.5 w-3.5 text-[#858B93] group-hover:text-[#F0F2F4] transition-colors" />
      )}
    </button>
  );
}
