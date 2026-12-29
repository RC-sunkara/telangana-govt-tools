import type { Metadata } from 'next';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import HelplinesTriageHub from '@/components/HelplinesTriageHub';

export const metadata: Metadata = {
  title: 'Before You Call Any Helpline — Telangana Escalation Triage Guide',
  description:
    'Role-based anonymous triage guide for Telangana employees, pensioners, DDOs, and citizens: documents to keep ready, L1→L2→L3 escalation ladder, verified public helplines only, and official portal links.',
  alternates: { canonical: '/helplines' },
};

export default function HelplinesPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-4 sm:space-y-5">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <HelplinesTriageHub />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
