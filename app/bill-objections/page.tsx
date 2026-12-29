import type { Metadata } from 'next';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import BillObjectionDoctor from '@/components/BillObjectionDoctor';

export const metadata: Metadata = {
  title: 'IFMIS / STO Bill Objection Doctor & 10 Treasury Checklists',
  description:
    'Free, anonymous troubleshooter for 14 common Telangana Treasury/STO bill objections (HoA mismatch, LPC, SR fixation, GPF/CPS, Non-Drawal cert) with blank compliance reply drafts & 10 bill checklists.',
  alternates: { canonical: '/bill-objections' },
};

export default function BillObjectionsPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
        Telangana IFMIS / STO Bill Objection Doctor &amp; 10 Treasury Checklists
      </h1>
      <BillObjectionDoctor />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
