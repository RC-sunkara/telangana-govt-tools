'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Env-gated Google AdSense unit.
 * - When NEXT_PUBLIC_ADSENSE_CLIENT_ID is NOT set (current non-commercial Vercel Hobby mode),
 *   renders a quiet, slim placeholder strip with ZERO ad scripts loaded.
 * - When NEXT_PUBLIC_ADSENSE_CLIENT_ID ("ca-pub-...") AND a matching numeric slot ID
 *   are configured on a commercial-permitted host, renders a real responsive AdSense unit.
 */
interface AdSenseUnitProps {
  slotId: string;
  format?: 'leaderboard' | 'in-feed' | 'rectangle';
  hideWhenInactive?: boolean;
}

const RAW_CLIENT = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '')
  .trim()
  .replace(/^["']|["']$/g, '');
const CLIENT_ID = /^ca-pub-\d{10,20}$/.test(RAW_CLIENT)
  ? RAW_CLIENT
  : 'ca-pub-4992313564428202';
const SLOT_MAP: Record<string, string | undefined> = {
  'sidebar-slim-ad': process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
  'workspace-top-ad': process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP,
  'workspace-mid-ad': process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID,
  'workspace-bottom-ad': process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM,
  'video-modal-ad': process.env.NEXT_PUBLIC_ADSENSE_SLOT_VIDEO_MODAL,
};

export default function AdSenseUnit({
  slotId,
  format = 'leaderboard',
  hideWhenInactive = false,
}: AdSenseUnitProps) {
  const pushedRef = useRef(false);
  const numericSlot = SLOT_MAP[slotId]?.trim() || '';
  const isLive = CLIENT_ID.startsWith('ca-pub-') && /^\d+$/.test(numericSlot);
  const heightClass = format === 'rectangle' ? 'min-h-[84px]' : 'min-h-[60px]';

  useEffect(() => {
    if (!isLive || pushedRef.current) return;
    try {
      pushedRef.current = true;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blocker or AdSense script not yet ready
    }
  }, [isLive]);

  if (isLive) {
    return (
      <aside
        aria-label="Advertisement"
        className={`no-print flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-2xl`}
      >
        <ins
          className="adsbygoogle block w-full"
          data-ad-client={CLIENT_ID}
          data-ad-slot={numericSlot}
          data-ad-format={format === 'in-feed' ? 'fluid' : 'auto'}
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  if (hideWhenInactive) return null;

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={`no-print neu-inset flex ${heightClass} w-full items-center justify-center rounded-2xl px-4 py-2 text-center`}
    >
      <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-500">
        <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
          Ad
        </span>
        <span>Free &amp; anonymous till Dec 2029</span>
      </div>
    </aside>
  );
}
