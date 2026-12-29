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
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-4 sm:space-y-5">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <GoVerifyHelper />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
