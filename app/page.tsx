import type { Metadata } from 'next';
import PortalShell from '@/components/PortalShell';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return <PortalShell />;
}
