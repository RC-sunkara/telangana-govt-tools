import type { Metadata } from 'next';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import SourcesLedgerView from '@/components/SourcesLedgerView';

export const metadata: Metadata = {
  title: 'Sources Ledger, Verification Status & Editorial Disclosure — tgdesk.in',
  description:
    'Complete auto-rendered ledger of every official Telangana and Central portal linked by tgdesk.in with last-verified dates, badge type, reachability status, and honest AdSense cookie disclosure.',
  alternates: { canonical: '/sources' },
};

export default function SourcesPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-4 sm:space-y-5">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <SourcesLedgerView />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
