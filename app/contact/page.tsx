import type { Metadata } from 'next';
import ContactClient from '@/components/legal/ContactClient';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact TG Employee Services Hub (tgdesk.in) for feedback, corrections, and G.O. updates.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
