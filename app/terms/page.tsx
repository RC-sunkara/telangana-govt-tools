import TermsClient from '@/components/legal/TermsClient';

export const metadata = {
  title: 'Terms of Use',
  description: 'Free educational usage terms for TG Employee Services Hub (tgdesk.in).',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return <TermsClient />;
}
