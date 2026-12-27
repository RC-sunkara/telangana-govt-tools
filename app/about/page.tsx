import type { Metadata } from 'next';
import AboutClient from '@/components/legal/AboutClient';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'About TG Employee Services Hub (tgdesk.in) — independent free tools for Telangana govt employees & pensioners.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
