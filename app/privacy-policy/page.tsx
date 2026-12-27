import PrivacyPolicyClient from '@/components/legal/PrivacyPolicyClient';

export const metadata = {
  title: 'Privacy Policy',
  description: '100% anonymous learning portal. Zero logins, zero Employee IDs, zero personal data collected.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
