import type { Metadata } from 'next';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import GoIntelligenceHub from '@/components/GoIntelligenceHub';

export const metadata: Metadata = {
  title: 'Telangana G.O. Intelligence Hub — Plain-Language EN & తెలుగు Summaries',
  description:
    'Free, anonymous index of key Telangana Finance & Service G.O.s (DA 40.04%, RPS 2020, HRA, CCA, DCRG, Age 61, NEHS 1.5%, FR 22-B, EL) with Active/Amended status and official .gov.in links.',
  alternates: { canonical: '/go-hub' },
};

export default function GoHubPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <GoIntelligenceHub />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
