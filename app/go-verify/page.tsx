import type { Metadata } from 'next';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import GoVerifyHelper from '@/components/GoVerifyHelper';

export const metadata: Metadata = {
  title: 'G.O. Verify Helper & Fake-Forward Red Flags — Telangana',
  description:
    'Build exact Telangana G.O.Ms.No. / G.O.Rt.No. citations, match orders locally against verified summaries, follow GOIR verification steps, and spot fake WhatsApp forwards.',
  alternates: { canonical: '/go-verify' },
};

export default function GoVerifyPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          G.O. Verify Helper &amp; Fake-Forward Check
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Check whether a forwarded Telangana G.O. matches our local verified summaries, build a clean citation for GOIR lookup, and spot common WhatsApp hoax signs.
        </p>
      </div>
      <GoVerifyHelper />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
