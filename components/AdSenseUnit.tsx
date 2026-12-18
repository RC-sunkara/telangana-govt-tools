'use client';

import { useEffect } from 'react';

interface Props {
  adSlot: string;
  adFormat?: 'auto' | 'horizontal' | 'rectangle';
  className?: string;
}

export default function AdSenseUnit({ adSlot, adFormat = 'auto', className = '' }: Props) {
  useEffect(() => {
    try {
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense load delay in local dev
    }
  }, []);

  return (
    <div className={`my-4 overflow-hidden text-center ${className}`}>
      <span className="block text-[10px] uppercase tracking-wider text-slate-400 mb-1">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive="true"
      />
    </div>
  );
}
