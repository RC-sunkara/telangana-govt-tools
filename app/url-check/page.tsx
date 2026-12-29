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
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Local .gov.in URL Safety Checker
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Paste a forwarded link to check its domain purely inside your browser memory — zero network requests, zero tracking, zero saved history.
        </p>
      </div>
      <UrlSafetyChecker />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
