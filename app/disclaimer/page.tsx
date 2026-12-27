import DisclaimerClient from '@/components/legal/DisclaimerClient';

export const metadata = {
  title: 'Disclaimer',
  description: 'Independent educational utility disclaimer — not affiliated with Government of Telangana.',
  alternates: {
    canonical: '/disclaimer',
  },
};

export default function DisclaimerPage() {
  return <DisclaimerClient />;
}
