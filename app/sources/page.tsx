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
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Sources Ledger &amp; Editorial Disclosure
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Transparent index of official links referenced across tgdesk.in, verification timestamps, manual-check flags, and privacy/advertising disclosures.
        </p>
      </div>
      <SourcesLedgerView />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
