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
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Before You Call Any Helpline — Triage &amp; Escalation Guide
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Prepare the exact documents and follow the L1 → L2 → L3 escalation path before contacting an official desk. Zero personal phone numbers listed.
        </p>
      </div>
      <HelplinesTriageHub />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
