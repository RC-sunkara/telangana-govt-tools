import type { Metadata } from 'next';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import OfficialPortalsHub from '@/components/OfficialPortalsHub';

export const metadata: Metadata = {
  title: 'Official Telangana & Central Portals Launchpad — Verified Directory',
  description:
    'Independent anonymous launchpad linking to official Telangana .gov.in portals (IFMIS, GOIR, Finance, Treasury, NEHS, AG, TGPSC, BhúBharati, MeeSeva) and verified partner services with literal hostnames and safety tips.',
  alternates: { canonical: '/portals' },
};

export default function PortalsPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Official Telangana &amp; Central Portals Launchpad
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Independent, anonymous directory linking directly to official government and authorised partner websites — zero iframes, zero login proxies, zero stored details.
        </p>
      </div>
      <OfficialPortalsHub />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
