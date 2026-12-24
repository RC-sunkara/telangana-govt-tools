'use client';

/**
 * Quiet, slim, policy-compliant AdSense placeholder strip.
 * Keeps visual noise low so employee tools always come first.
 */
interface AdSenseUnitProps {
  slotId: string;
  format?: 'leaderboard' | 'in-feed' | 'rectangle';
}

export default function AdSenseUnit({ slotId, format = 'leaderboard' }: AdSenseUnitProps) {
  const heightClass = format === 'rectangle' ? 'min-h-[84px]' : 'min-h-[60px]';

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
