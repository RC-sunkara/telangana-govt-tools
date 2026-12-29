import type { Metadata } from 'next';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import PayFixationAndArrearsStudio from '@/components/PayFixationAndArrearsStudio';

export const metadata: Metadata = {
  title: 'FR 22-B Promotion Fixation, DA Arrear Ledger & CSV Slip Diff',
  description:
    'Anonymous browser-local Telangana RPS 2020 FR 22-B promotion fixation comparator (Fix Now vs DNI), month-by-month DA arrear ledger with installment splits & CSV payslip diff viewer.',
  alternates: { canonical: '/pay-fixation' },
};

export default function PayFixationPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
        FR 22-B Promotion Fixation, DA Arrear Ledger &amp; CSV Slip Diff
      </h1>
      <PayFixationAndArrearsStudio />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
