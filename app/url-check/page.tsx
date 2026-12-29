import type { Metadata } from 'next';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import UrlSafetyChecker from '@/components/UrlSafetyChecker';

export const metadata: Metadata = {
  title: 'Local .gov.in URL Safety Checker — Spot Fake Telangana Links',
  description:
    'Free, 100% browser-local URL checker for Telangana employees and citizens. Spot look-alike domains, shorteners, HTTP links, and suspicious APKs without sending any pasted URL over the internet.',
  alternates: { canonical: '/url-check' },
};

export default function UrlCheckPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-4 sm:space-y-5">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <UrlSafetyChecker />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
